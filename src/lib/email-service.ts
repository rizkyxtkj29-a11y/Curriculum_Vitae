import type { ContactFormValues } from "@/lib/utils";

export interface EmailSendResult {
  configured: boolean;
  sent: boolean;
  provider: "resend" | "webhook" | "none";
  error?: string;
}

/**
 * Modular email delivery adapter.
 *
 * To enable live message delivery in production, configure one of:
 * 1) Resend API:
 *    - RESEND_API_KEY
 *    - CONTACT_TO_EMAIL
 *    - CONTACT_FROM_EMAIL (optional, defaults to onboarding@resend.dev)
 * 2) Webhook Relay (e.g. Formspree, Make, n8n, custom SMTP worker):
 *    - CONTACT_WEBHOOK_URL
 */
export async function sendPortfolioEmail(payload: ContactFormValues): Promise<EmailSendResult> {
  const resendKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (resendKey && toEmail) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [toEmail],
          reply_to: payload.email,
          subject: `[Portfolio] ${payload.subject}`,
          text: `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`,
        }),
      });

      if (!response.ok) {
        const body = await response.text();
        return {
          configured: true,
          sent: false,
          provider: "resend",
          error: `Email provider returned ${response.status}: ${body}`,
        };
      }

      return {
        configured: true,
        sent: true,
        provider: "resend",
      };
    } catch (error) {
      return {
        configured: true,
        sent: false,
        provider: "resend",
        error: error instanceof Error ? error.message : "Failed to reach email provider.",
      };
    }
  }

  const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          source: "rizky-portfolio",
          ...payload,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        return {
          configured: true,
          sent: false,
          provider: "webhook",
          error: `Webhook endpoint returned ${response.status}.`,
        };
      }

      return {
        configured: true,
        sent: true,
        provider: "webhook",
      };
    } catch (error) {
      return {
        configured: true,
        sent: false,
        provider: "webhook",
        error: error instanceof Error ? error.message : "Failed to reach webhook endpoint.",
      };
    }
  }

  // Explicitly report that no delivery backend is configured yet
  return {
    configured: false,
    sent: false,
    provider: "none",
  };
}
