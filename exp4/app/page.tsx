import Link from "next/link";
import { ArrowRight, Compass, Layers, Sparkles } from "lucide-react";

const PREVIEW_SERVICES = [
  { icon: Compass, title: "Product Strategy", desc: "User flows, information architecture, and clickable prototypes before engineering begins." },
  { icon: Layers, title: "Design Systems", desc: "Accessible component libraries, colour tokens, and documentation your team can ship with." },
  { icon: Sparkles, title: "Web Engineering", desc: "Fast, responsive Next.js interfaces built for Core Web Vitals and keyboard accessibility." },
];

const PROCESS_STEPS = [
  { step: "01", title: "Discover", desc: "Audit existing flows, user pain points, and technical constraints." },
  { step: "02", title: "Shape", desc: "Explore wireframes, visual direction, and component hierarchy." },
  { step: "03", title: "Build", desc: "Ship production TypeScript components with semantic markup." },
  { step: "04", title: "Refine", desc: "Validate accessibility, responsive grids, and form edge cases." },
];

export default function Exp4HomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-4 py-12 sm:px-6">
      <section className="rounded-2xl border border-stone-200 bg-white p-8 sm:p-12">
        <p className="font-mono text-xs uppercase tracking-widest text-[#c86d44]">
          Bluepeak Studio • Digital Product Design
        </p>
        <h1 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight text-[#14332b] sm:text-5xl">
          Calm, structured interfaces built for real teams.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-stone-600">
          We partner with early-stage startups and growing product organizations to turn complex
          workflows into clear, responsive web applications.
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-[#14332b] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1c463b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c86d44]"
          >
            <span>Start a project</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/services"
            className="rounded-xl border border-stone-300 bg-stone-50 px-5 py-2.5 text-sm font-semibold text-stone-800 transition hover:bg-stone-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14332b]"
          >
            Explore services
          </Link>
        </div>
      </section>

      <section aria-labelledby="exp4-services-preview">
        <div className="mb-6 flex items-baseline justify-between">
          <h2 id="exp4-services-preview" className="text-2xl font-bold text-[#14332b]">What we do</h2>
          <Link href="/services" className="text-sm font-semibold text-[#c86d44] hover:underline">All services →</Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {PREVIEW_SERVICES.map(({ icon: Icon, title, desc }) => (
            <article key={title} className="rounded-2xl border border-stone-200 bg-white p-6">
              <div className="inline-flex rounded-xl bg-[#14332b]/10 p-2.5 text-[#14332b]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-stone-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="exp4-process">
        <h2 id="exp4-process" className="mb-6 text-2xl font-bold text-[#14332b]">Our four-step process</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item) => (
            <div key={item.step} className="rounded-2xl border border-stone-200 bg-white p-5">
              <span className="font-mono text-xs font-bold text-[#c86d44]">{item.step}</span>
              <h3 className="mt-2 text-base font-semibold text-stone-900">{item.title}</h3>
              <p className="mt-1.5 text-sm text-stone-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl bg-[#14332b] p-8 text-white sm:flex sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold">Have an upcoming launch?</h2>
          <p className="mt-1 text-sm text-stone-300">Tell us your timeline and goals — we reply within one business day.</p>
        </div>
        <Link
          href="/contact"
          className="mt-4 inline-block rounded-xl bg-[#c86d44] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b55c35] sm:mt-0"
        >
          Book a discovery call
        </Link>
      </section>
    </div>
  );
}
