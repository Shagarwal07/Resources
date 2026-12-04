export interface ContactInput {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9\s()-]{7,18}$/;

export function validateEmail(email: string): string | null {
  const trimmed = email.trim();
  if (!trimmed) return "Email address is required.";
  if (!EMAIL_RE.test(trimmed)) return "Enter a valid email address (e.g. you@example.com).";
  return null;
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};

  if (input.name.trim().length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  }

  const emailErr = validateEmail(input.email);
  if (emailErr) errors.email = emailErr;

  if (input.phone.trim() && !PHONE_RE.test(input.phone.trim())) {
    errors.phone = "Enter a valid phone number (7–18 digits/symbols).";
  }

  if (!input.subject.trim()) {
    errors.subject = "Please choose a project subject.";
  }

  if (input.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return errors;
}

export function hasErrors(errors: Record<string, string | undefined>): boolean {
  return Object.values(errors).some(Boolean);
}
