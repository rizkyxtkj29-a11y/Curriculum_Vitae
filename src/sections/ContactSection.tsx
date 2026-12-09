"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from "lucide-react";
import { LinkedinIcon } from "@/components/BrandIcons";
import { PROFILE_DATA } from "@/data/profile";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/site";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { usePortfolioPreferences } from "@/hooks/usePortfolioPreferences";
import {
  cn,
  validateContactPayload,
  type ContactFormValues,
} from "@/lib/utils";

type SubmissionState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "not_configured" }
  | { status: "sent" }
  | { status: "error"; message: string };

export function ContactSection() {
  const { t } = usePortfolioPreferences();

  const [form, setForm] = useState<ContactFormValues>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof ContactFormValues, string>>
  >({});
  const [submission, setSubmission] = useState<SubmissionState>({
    status: "idle",
  });

  const emailItem = SOCIAL_LINKS.find((s) => s.id === "email");
  const linkedinItem = SOCIAL_LINKS.find((s) => s.id === "linkedin");
  const whatsappItem = SOCIAL_LINKS.find((s) => s.id === "whatsapp");
  const hasPlaceholders = SOCIAL_LINKS.some((s) => s.isPlaceholder);

  const handleChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submission.status !== "idle") {
      setSubmission({ status: "idle" });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validation = validateContactPayload(form);
    if (!validation.valid) {
      const nextErrors: Partial<Record<keyof ContactFormValues, string>> = {};
      for (const [key, errorKey] of Object.entries(validation.errors)) {
        if (errorKey) {
          nextErrors[key as keyof ContactFormValues] =
            t.contact.form.errors[errorKey];
        }
      }
      setFieldErrors(nextErrors);
      return;
    }

    setSubmission({ status: "submitting" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = (await response.json()) as {
        status?: string;
        configured?: boolean;
        message?: string;
      };

      if (response.status === 503 || data.configured === false) {
        setSubmission({ status: "not_configured" });
        return;
      }

      if (!response.ok) {
        setSubmission({
          status: "error",
          message: data.message || t.contact.form.genericError,
        });
        return;
      }

      setSubmission({ status: "sent" });
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      setSubmission({
        status: "error",
        message: t.contact.form.networkError,
      });
    }
  };

  const manualMailtoHref = emailItem
    ? `${emailItem.href}?subject=${encodeURIComponent(
        form.subject || "Portfolio Inquiry"
      )}&body=${encodeURIComponent(
        `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
      )}`
    : `mailto:${SITE_CONFIG.emails[0]}`;

  return (
    <section
      id="contact"
      className="theme-surface bg-[var(--bg-secondary)] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow={t.contact.eyebrow}
              title={t.contact.headline}
              subtitle={t.contact.subtitle}
            />

            <Reveal delay={0.12} className="mt-8 space-y-3.5">
              <div className="theme-surface rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--accent-border)]">
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-muted)] text-[var(--accent)]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Email
                    </p>
                    <div className="mt-1 flex flex-col gap-1">
                      {SITE_CONFIG.emails.map((email) => (
                        <a
                          key={email}
                          href={`mailto:${email}`}
                          className="inline-flex items-center justify-between gap-2 truncate text-sm font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                        >
                          <span className="truncate">{email}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {linkedinItem ? (
                <a
                  href={linkedinItem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-surface flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--accent-border)]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-muted)] text-[var(--accent)]">
                      <LinkedinIcon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        LinkedIn
                      </p>
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {linkedinItem.displayValue}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
                </a>
              ) : null}

              {whatsappItem ? (
                <a
                  href={whatsappItem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="theme-surface flex items-center justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--accent-border)]"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-muted)] text-[var(--accent)]">
                      <MessageCircle className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        WhatsApp
                      </p>
                      <p className="text-sm font-medium text-[var(--text-primary)]">
                        {whatsappItem.displayValue}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[var(--text-muted)]" />
                </a>
              ) : null}

              <a
                href={SITE_CONFIG.locationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-surface flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--accent-border)]"
              >
                <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--accent-border)] bg-[var(--accent-muted)] text-[var(--accent)]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      {t.contact.locationLabel}
                    </p>
                    <p className="mt-0.5 text-sm font-medium text-[var(--text-primary)]">
                      {SITE_CONFIG.address}
                    </p>
                    <p className="mt-0.5 text-xs font-semibold text-[var(--accent)]">
                      {t.contact.openMapsLabel}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
              </a>

              <a
                href={PROFILE_DATA.cvPath}
                download={PROFILE_DATA.cvFileName}
                className="theme-surface flex items-center justify-between gap-3 rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-muted)] p-4 transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-fg)]"
              >
                <div className="flex items-center gap-3.5">
                  <Download className="h-4 w-4 shrink-0" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider opacity-80">
                      {t.contact.downloadCvLabel}
                    </p>
                    <p className="text-sm font-bold">
                      {t.contact.downloadCvButton}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 opacity-80" />
              </a>

              {hasPlaceholders ? (
                <p className="pt-1 text-xs leading-relaxed text-[var(--text-muted)]">
                  {t.contact.placeholderNotice}
                </p>
              ) : null}
            </Reveal>
          </div>

          {/* Right Column: Validated Contact Form */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <div className="theme-surface rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-[var(--shadow-card)] sm:p-8 lg:p-10">
              <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                {t.contact.form.title}
              </h3>
              <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                {t.contact.form.subtitle}
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      {t.contact.form.nameLabel}
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      placeholder={t.contact.form.namePlaceholder}
                      aria-invalid={Boolean(fieldErrors.name)}
                      className={cn(
                        "w-full rounded-xl border bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none",
                        fieldErrors.name
                          ? "border-red-500"
                          : "border-[var(--border-subtle)]"
                      )}
                    />
                    {fieldErrors.name ? (
                      <p role="alert" className="mt-1.5 text-xs text-red-400">
                        {fieldErrors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      {t.contact.form.emailLabel}
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      placeholder={t.contact.form.emailPlaceholder}
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={cn(
                        "w-full rounded-xl border bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none",
                        fieldErrors.email
                          ? "border-red-500"
                          : "border-[var(--border-subtle)]"
                      )}
                    />
                    {fieldErrors.email ? (
                      <p role="alert" className="mt-1.5 text-xs text-red-400">
                        {fieldErrors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    {t.contact.form.subjectLabel}
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    placeholder={t.contact.form.subjectPlaceholder}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    className={cn(
                      "w-full rounded-xl border bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none",
                      fieldErrors.subject
                        ? "border-red-500"
                        : "border-[var(--border-subtle)]"
                    )}
                  />
                  {fieldErrors.subject ? (
                    <p role="alert" className="mt-1.5 text-xs text-red-400">
                      {fieldErrors.subject}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    {t.contact.form.messageLabel}
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    placeholder={t.contact.form.messagePlaceholder}
                    aria-invalid={Boolean(fieldErrors.message)}
                    className={cn(
                      "w-full resize-y rounded-xl border bg-[var(--bg-secondary)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none",
                      fieldErrors.message
                        ? "border-red-500"
                        : "border-[var(--border-subtle)]"
                    )}
                  />
                  {fieldErrors.message ? (
                    <p role="alert" className="mt-1.5 text-xs text-red-400">
                      {fieldErrors.message}
                    </p>
                  ) : null}
                </div>

                {/* Honest Backend Status Feedback */}
                {submission.status === "not_configured" ? (
                  <div
                    role="status"
                    className="rounded-2xl border border-amber-500/40 bg-amber-500/10 p-4 text-sm"
                  >
                    <div className="flex items-start gap-3">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
                      <div>
                        <p className="font-semibold text-[var(--text-primary)]">
                          {t.contact.form.backendNotConfiguredTitle}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {t.contact.form.backendNotConfiguredBody}
                        </p>
                        <a
                          href={manualMailtoHref}
                          className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] underline underline-offset-4"
                        >
                          <span>{t.contact.form.directMailtoCta}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                ) : null}

                {submission.status === "sent" ? (
                  <div
                    role="status"
                    className="rounded-2xl border border-[var(--accent-border)] bg-[var(--accent-muted)] p-4 text-sm"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent)]" />
                      <div>
                        <p className="font-semibold text-[var(--text-primary)]">
                          {t.contact.form.sentSuccessTitle}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {t.contact.form.sentSuccessBody}
                        </p>
                      </div>
                    </div>
                  </div>
                ) : null}

                {submission.status === "error" ? (
                  <div
                    role="alert"
                    className="rounded-2xl border border-red-500/40 bg-red-500/10 p-4 text-xs text-red-300"
                  >
                    {submission.message}
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={submission.status === "submitting"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-sm font-bold text-[var(--accent-fg)] transition-all hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {submission.status === "submitting"
                      ? t.contact.form.submitting
                      : t.contact.form.submit}
                  </span>
                </button>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
