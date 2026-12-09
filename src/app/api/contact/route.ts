import { NextResponse } from "next/server";
import { sendPortfolioEmail } from "@/lib/email-service";
import { validateContactPayload, type ContactFormValues } from "@/lib/utils";

export async function POST(request: Request) {
  let body: Partial<ContactFormValues>;

  try {
    body = (await request.json()) as Partial<ContactFormValues>;
  } catch {
    return NextResponse.json(
      { status: "invalid", message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const payload: ContactFormValues = {
    name: typeof body.name === "string" ? body.name.trim() : "",
    email: typeof body.email === "string" ? body.email.trim() : "",
    subject: typeof body.subject === "string" ? body.subject.trim() : "",
    message: typeof body.message === "string" ? body.message.trim() : "",
  };

  const validation = validateContactPayload(payload);
  if (!validation.valid) {
    return NextResponse.json(
      {
        status: "validation_error",
        errors: validation.errors,
        message: "Please review the required contact fields.",
      },
      { status: 400 }
    );
  }

  const result = await sendPortfolioEmail(payload);

  if (!result.configured) {
    return NextResponse.json(
      {
        status: "not_configured",
        configured: false,
        message:
          "Contact form validated, but outbound email delivery is not configured on the server yet.",
      },
      { status: 503 }
    );
  }

  if (!result.sent) {
    return NextResponse.json(
      {
        status: "delivery_failed",
        configured: true,
        message: result.error || "Email delivery failed.",
      },
      { status: 502 }
    );
  }

  return NextResponse.json(
    {
      status: "sent",
      configured: true,
      provider: result.provider,
    },
    { status: 200 }
  );
}
