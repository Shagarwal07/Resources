import { ArrowRight } from "lucide-react";
import { PORTFOLIO_DATA } from "@/app/data";

export function HeroSection() {
  const { profile } = PORTFOLIO_DATA;

  return (
    <section id="hero" aria-labelledby="hero-heading" className="exp1-glass rounded-2xl p-6 sm:p-10">
      <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/35 bg-teal-400/15 px-3 py-1 font-mono text-xs text-teal-100">
        <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
        <span>{profile.availability}</span>
      </div>

      <h1 id="hero-heading" className="exp1-hero-title mt-5 font-bold tracking-tight text-white">
        {profile.name}
        <span className="text-amber-300">.</span>
      </h1>

      <p className="mt-2 font-mono text-sm text-teal-200 sm:text-base">{profile.role}</p>

      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200">{profile.tagline}</p>

      <div className="mt-7 flex flex-wrap gap-3">
        <a
          href="#projects"
          className="inline-flex items-center gap-2 rounded-xl bg-amber-300 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span>{profile.ctaPrimary}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
        <a
          href="#contact"
          className="inline-flex items-center rounded-xl border border-white/30 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
        >
          {profile.ctaSecondary}
        </a>
      </div>
    </section>
  );
}
