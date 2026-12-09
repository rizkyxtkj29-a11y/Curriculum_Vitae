import type { Locale, LocalizedList, LocalizedText } from "@/types/portfolio";

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function getLocalized(text: LocalizedText, locale: Locale): string {
  return text[locale];
}

export function getLocalizedList(list: LocalizedList, locale: Locale): string[] {
  return list[locale];
}

export interface ContactFormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormValues, "name" | "email" | "subject" | "message">>;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(values: ContactFormValues): ContactValidationResult {
  const errors: ContactValidationResult["errors"] = {};

  if (!values.name || values.name.trim().length < 2) {
    errors.name = "name";
  }

  if (!values.email || !EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = "email";
  }

  if (!values.subject || values.subject.trim().length < 3) {
    errors.subject = "subject";
  }

  if (!values.message || values.message.trim().length < 10) {
    errors.message = "message";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
