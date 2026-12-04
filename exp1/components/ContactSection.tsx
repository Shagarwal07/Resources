"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { PORTFOLIO_DATA } from "@/app/data";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="exp1-glass rounded-2xl p-6 sm:p-8">
      <h2 id="contact-heading" className="text-2xl font-bold tracking-tight text-white">
        {PORTFOLIO_DATA.contact.heading}
      </h2>

      <div className="mt-5 grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
            {PORTFOLIO_DATA.contact.intro}
          </p>
          <dl className="space-y-3 rounded-2xl border border-white/20 bg-white/10 p-5 text-sm">
            {PORTFOLIO_DATA.contact.details.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-xs uppercase tracking-wider text-teal-200">
                  {item.label}
                </dt>
                <dd className="mt-0.5 text-white">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="exp1-name" className="mb-1.5 block text-xs font-medium text-slate-200">
              Name
            </label>
            <input
              id="exp1-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-white/25 bg-slate-950/40 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            />
          </div>

          <div>
            <label htmlFor="exp1-email" className="mb-1.5 block text-xs font-medium text-slate-200">
              Email
            </label>
            <input
              id="exp1-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-white/25 bg-slate-950/40 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            />
          </div>

          <div>
            <label htmlFor="exp1-message" className="mb-1.5 block text-xs font-medium text-slate-200">
              Message
            </label>
            <textarea
              id="exp1-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a brief note..."
              className="w-full rounded-xl border border-white/25 bg-slate-950/40 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-amber-300 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send message</span>
          </button>

          {submitted && (
            <p
              role="status"
              className="flex items-center gap-2 rounded-xl border border-emerald-300/40 bg-emerald-500/20 px-3.5 py-2.5 text-xs font-medium text-emerald-100"
            >
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Thanks! Your message has been received.</span>
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
