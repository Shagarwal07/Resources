"use client";

import { useEffect, useRef } from "react";
import "./exp3.css";
import { mountDomLab } from "./domLab";

const SAMPLE_PROJECTS = [
  { title: "Aurora UI", category: "web", emoji: "✨", desc: "Design tokens and accessible components." },
  { title: "Pixel Forge", category: "tools", emoji: "🛠️", desc: "Sprite grid editor built on canvas." },
  { title: "Orbit Runner", category: "games", emoji: "🎮", desc: "60fps keyboard arcade prototype." },
  { title: "Lighthouse Log", category: "web", emoji: "📊", desc: "Core Web Vitals report viewer." },
];

const FAQ_ITEMS = [
  {
    q: "Why use data-* attributes instead of styling classes?",
    a: "Separating behaviour hooks from CSS class names lets you refactor layout styles without breaking JavaScript selectors.",
  },
  {
    q: "Why does mountDomLab return a cleanup function?",
    a: "Every setInterval, requestAnimationFrame, IntersectionObserver, and listener is torn down on unmount so nothing leaks.",
  },
  {
    q: "How does event delegation help here?",
    a: "A single listener on the parent container handles every filter button, modal trigger, or accordion header cleanly.",
  },
];

export default function Experiment3Page() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    return mountDomLab(rootRef.current);
  }, []);

  return (
    <div ref={rootRef} className="exp3 px-4 py-10" data-theme="light">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--sage)]">
              EXP 3 • VANILLA JS DOM APIs
            </p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight sm:text-4xl">
              Interactive DOM Lab
            </h1>
            <p className="exp3-muted mt-1 text-sm">
              Every widget below is wired with plain JavaScript (<code className="font-mono">querySelector</code>,{" "}
              <code className="font-mono">addEventListener</code>, <code className="font-mono">IntersectionObserver</code>,{" "}
              <code className="font-mono">requestAnimationFrame</code>) — zero React state.
            </p>
          </div>
          <button
            type="button"
            data-theme-toggle
            className="exp3-btn-outline rounded-xl px-3.5 py-2 text-xs font-semibold"
          >
            Switch to dark
          </button>
        </header>

        <section className="grid gap-5 md:grid-cols-3">
          <article className="exp3-card p-5" data-reveal>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--sage)]">
              1–2. Live Clock &amp; Theme
            </p>
            <p className="mt-3 text-sm font-medium" data-greeting>Hello</p>
            <p className="mt-1 font-mono text-2xl font-bold" data-clock>--:--:--</p>
            <p className="exp3-muted mt-2 text-xs">
              Updated every second via <code className="font-mono">setInterval</code> → <code className="font-mono">textContent</code>.
            </p>
          </article>

          <article className="exp3-card p-5" data-reveal>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--sage)]">
              5–6. Click Counter &amp; rAF Progress
            </p>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-mono text-2xl font-bold" data-counter-value>0</span>
              <div className="flex gap-2">
                <button type="button" data-counter-inc className="exp3-btn rounded-lg px-3 py-1.5 text-xs font-semibold">
                  +1 Click
                </button>
                <button type="button" data-counter-reset className="exp3-btn-outline rounded-lg px-2.5 py-1.5 text-xs">
                  Reset
                </button>
              </div>
            </div>

            <div className="mt-4">
              <div className="mb-1 flex justify-between font-mono text-xs">
                <span>Progress (rAF)</span>
                <span data-progress-label>0%</span>
              </div>
              <div className="exp3-progress-track">
                <div className="exp3-progress-fill" data-progress-bar />
              </div>
              <button type="button" data-progress-start className="exp3-btn-outline mt-2.5 rounded-lg px-3 py-1 text-xs font-medium">
                Animate Bar
              </button>
            </div>
          </article>

          <article className="exp3-card p-5" data-reveal>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--sage)]">
              7. Accessible Modal
            </p>
            <p className="exp3-muted mt-2 text-xs">
              Opens with delegated click, closes on Esc or backdrop, and restores focus.
            </p>
            <div className="mt-4 flex flex-wrap gap-2" data-modal-triggers>
              <button
                type="button"
                data-open-modal="Aurora UI"
                data-modal-desc="Built with CSS custom properties and zero external modal dependencies."
                className="exp3-btn-outline rounded-lg px-3 py-1.5 text-xs font-semibold"
              >
                Open Aurora UI
              </button>
              <button
                type="button"
                data-open-modal="Pixel Forge"
                data-modal-desc="Canvas pixel editor showcasing lightweight DOM event handling."
                className="exp3-btn-outline rounded-lg px-3 py-1.5 text-xs font-semibold"
              >
                Open Pixel Forge
              </button>
            </div>
          </article>
        </section>

        <section className="exp3-card exp3-reveal p-5" data-reveal>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--sage)]">
                3–4. Event Delegation Filter &amp; Live Search
              </p>
              <h2 className="mt-1 text-lg font-semibold">Mini Project Directory</h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="search"
                data-search-input
                placeholder="Search projects..."
                aria-label="Search projects"
                className="exp3-input rounded-xl px-3 py-1.5 text-xs"
              />
              <div className="flex gap-1.5" data-filter-group>
                {["all", "web", "tools", "games"].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    data-filter-btn={cat}
                    className={`exp3-pill rounded-lg px-2.5 py-1 text-xs font-medium capitalize ${
                      cat === "all" ? "is-active" : ""
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SAMPLE_PROJECTS.map((item) => (
              <div
                key={item.title}
                data-project-card
                data-category={item.category}
                data-title={`${item.title} ${item.desc}`}
                className="exp3-project-card rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-4"
              >
                <div className="text-2xl" aria-hidden="true">{item.emoji}</div>
                <h3 className="mt-2 font-semibold">{item.title}</h3>
                <p className="exp3-muted mt-1 text-xs">{item.desc}</p>
                <span className="mt-2 inline-block font-mono text-[10px] uppercase text-[var(--sage)]">
                  {item.category}
                </span>
              </div>
            ))}
          </div>
          <p className="exp3-muted mt-3 text-xs" data-empty-projects hidden>
            No matching projects found.
          </p>
        </section>

        <section className="grid gap-5 md:grid-cols-2">
          <article className="exp3-card exp3-reveal p-5" data-reveal>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--sage)]">
              8. Accessible Accordion (aria-expanded)
            </p>
            <div className="mt-3 divide-y divide-[var(--border)]" data-accordion>
              {FAQ_ITEMS.map((item, idx) => (
                <div key={item.q} className="py-2.5">
                  <button
                    type="button"
                    data-acc-trigger
                    aria-expanded={idx === 0 ? "true" : "false"}
                    className="flex w-full items-center justify-between text-left text-sm font-semibold"
                  >
                    <span>{item.q}</span>
                    <span className="font-mono text-xs">+/-</span>
                  </button>
                  <p data-acc-panel hidden={idx !== 0} className="exp3-muted mt-2 text-xs leading-relaxed">
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </article>

          <article className="exp3-card exp3-reveal p-5" data-reveal>
            <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--sage)]">
              9–10. Newsletter Validation &amp; Scroll Reveal
            </p>
            <h2 className="mt-1 text-lg font-semibold">Stay in the loop</h2>
            <p className="exp3-muted mt-1 text-xs">
              Validated purely through DOM <code className="font-mono">submit</code> interception.
            </p>
            <form className="mt-4 flex flex-col gap-2.5 sm:flex-row" data-newsletter-form noValidate>
              <input
                type="email"
                data-newsletter-input
                placeholder="you@example.com"
                aria-label="Email address"
                className="exp3-input flex-1 rounded-xl px-3.5 py-2 text-sm"
              />
              <button type="submit" className="exp3-btn rounded-xl px-4 py-2 text-sm font-semibold">
                Subscribe
              </button>
            </form>
            <p className="mt-2 min-h-4 text-xs font-medium" data-newsletter-msg role="status" />
          </article>
        </section>
      </div>

      <div
        className="exp3-modal-backdrop"
        data-modal
        role="dialog"
        aria-modal="true"
        aria-labelledby="exp3-modal-title"
        hidden
      >
        <div className="exp3-card w-full max-w-md p-6 shadow-xl">
          <div className="flex items-start justify-between gap-4">
            <h2 id="exp3-modal-title" className="text-lg font-bold" data-modal-title>Modal Title</h2>
            <button
              type="button"
              data-modal-close
              aria-label="Close modal"
              className="exp3-btn-outline rounded-lg px-2.5 py-1 text-xs font-semibold"
            >
              Esc ✕
            </button>
          </div>
          <p className="exp3-muted mt-3 text-sm" data-modal-body />
        </div>
      </div>
    </div>
  );
}
