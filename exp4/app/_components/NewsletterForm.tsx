"use client";

import { useState, type FormEvent } from "react";
import { validateEmail } from "../_lib/validation";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const err = validateEmail(email);
    if (err) {
      setError(err);
      setSubscribed(false);
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full max-w-sm">
      <label htmlFor="exp4-newsletter" className="block text-xs font-semibold uppercase tracking-wider text-stone-300">
        Studio dispatch
      </label>
      <div className="mt-2 flex gap-2">
        <input
          id="exp4-newsletter"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@company.com"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "exp4-newsletter-err" : undefined}
          className="min-w-0 flex-1 rounded-lg border border-white/20 bg-white/10 px-3 py-2 text-sm text-white placeholder:text-stone-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#e89874]"
        />
        <button
          type="submit"
          className="rounded-lg bg-[#c86d44] px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-[#b55c35] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          Join
        </button>
      </div>
      {error && (
        <p id="exp4-newsletter-err" role="alert" className="mt-1.5 text-xs text-amber-300">
          {error}
        </p>
      )}
      {subscribed && (
        <p role="status" className="mt-1.5 text-xs text-emerald-300">
          You are subscribed to our monthly dispatch.
        </p>
      )}
    </form>
  );
}
