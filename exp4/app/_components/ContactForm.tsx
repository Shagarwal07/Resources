"use client";

import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  hasErrors,
  validateContact,
  type ContactErrors,
  type ContactInput,
} from "../_lib/validation";

const INITIAL: ContactInput = { name: "", email: "", phone: "", subject: "", message: "" };

export function ContactForm() {
  const [form, setForm] = useState<ContactInput>(INITIAL);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const subjectRef = useRef<HTMLSelectElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validateContact(form);
    setErrors(nextErrors);

    if (hasErrors(nextErrors)) {
      setSubmitted(false);
      if (nextErrors.name) nameRef.current?.focus();
      else if (nextErrors.email) emailRef.current?.focus();
      else if (nextErrors.phone) phoneRef.current?.focus();
      else if (nextErrors.subject) subjectRef.current?.focus();
      else if (nextErrors.message) messageRef.current?.focus();
      return;
    }

    setSubmitted(true);
    setForm(INITIAL);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="rounded-2xl border border-stone-200 bg-white p-6 sm:p-8">
      <h2 className="text-xl font-bold text-[#14332b]">Send a message</h2>
      <p className="mt-1 text-xs text-stone-500">All fields marked * are validated client-side.</p>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="block text-xs font-semibold text-stone-700">Name *</label>
          <input
            ref={nameRef}
            id="c-name"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "c-name-err" : undefined}
            placeholder="Ada Lovelace"
            className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14332b]"
          />
          {errors.name && <p id="c-name-err" role="alert" className="mt-1 text-xs text-red-600">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="c-email" className="block text-xs font-semibold text-stone-700">Email *</label>
          <input
            ref={emailRef}
            id="c-email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "c-email-err" : undefined}
            placeholder="you@example.com"
            className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14332b]"
          />
          {errors.email && <p id="c-email-err" role="alert" className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="c-phone" className="block text-xs font-semibold text-stone-700">Phone (optional)</label>
          <input
            ref={phoneRef}
            id="c-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "c-phone-err" : undefined}
            placeholder="+1 555 010 2030"
            className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14332b]"
          />
          {errors.phone && <p id="c-phone-err" role="alert" className="mt-1 text-xs text-red-600">{errors.phone}</p>}
        </div>

        <div>
          <label htmlFor="c-subject" className="block text-xs font-semibold text-stone-700">Subject *</label>
          <select
            ref={subjectRef}
            id="c-subject"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "c-subject-err" : undefined}
            className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14332b]"
          >
            <option value="">Choose a subject...</option>
            <option value="website">Marketing Website</option>
            <option value="design-system">Design System</option>
            <option value="product-sprint">Product UI/UX Sprint</option>
            <option value="audit">Accessibility Audit</option>
          </select>
          {errors.subject && <p id="c-subject-err" role="alert" className="mt-1 text-xs text-red-600">{errors.subject}</p>}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="c-message" className="block text-xs font-semibold text-stone-700">Message * (10+ characters)</label>
        <textarea
          ref={messageRef}
          id="c-message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "c-message-err" : undefined}
          placeholder="Tell us about your project, timeline, and budget..."
          className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14332b]"
        />
        {errors.message && <p id="c-message-err" role="alert" className="mt-1 text-xs text-red-600">{errors.message}</p>}
      </div>

      <button
        type="submit"
        className="mt-5 rounded-xl bg-[#14332b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1c463b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c86d44]"
      >
        Submit inquiry
      </button>

      {submitted && (
        <p role="status" className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Thanks! All fields passed validation (client-side only demo).</span>
        </p>
      )}
    </form>
  );
}
