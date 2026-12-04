import Link from "next/link";

const SERVICES = [
  { title: "Brand & Visual Identity", price: "From $2,400", desc: "Logo system, typography scale, and colour palette ready for web." },
  { title: "Marketing Website", price: "From $3,800", desc: "Multi-page responsive Next.js site with accessible forms and SEO markup." },
  { title: "Product UI / UX Sprint", price: "From $3,200", desc: "Two-week flow redesign covering onboarding, dashboards, and empty states." },
  { title: "Design System Kit", price: "From $4,500", desc: "Tokenized Tailwind and React component primitives with usage guidelines." },
  { title: "Accessibility Audit", price: "From $1,600", desc: "WCAG AA review covering keyboard navigation, ARIA roles, and contrast." },
  { title: "Front-End Retainer", price: "From $2,900/mo", desc: "Ongoing UI engineering, performance tuning, and feature polish." },
];

const PACKAGES = [
  { name: "Launch Pad", price: "$4,200", timeline: "3 weeks", features: ["Brand mini-guide", "Up to 5 responsive pages", "Validated contact & newsletter forms"], featured: false },
  { name: "Growth System", price: "$8,500", timeline: "6 weeks", features: ["Full design system", "Custom Next.js App Router site", "Performance & accessibility QA"], featured: true },
  { name: "Embedded Partner", price: "$5,500/mo", timeline: "Monthly", features: ["Dedicated designer + engineer", "Weekly shipping cadence", "Priority Slack collaboration"], featured: false },
];

export default function Exp4ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
      <header className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-[#c86d44]">Services</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#14332b] sm:text-4xl">
          Focused engagements with transparent starting prices.
        </h1>
      </header>

      <section aria-labelledby="exp4-service-grid">
        <h2 id="exp4-service-grid" className="sr-only">Service catalog</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((srv) => (
            <article key={srv.title} className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6">
              <div>
                <p className="font-mono text-xs font-semibold text-[#c86d44]">{srv.price}</p>
                <h3 className="mt-2 text-lg font-semibold text-stone-900">{srv.title}</h3>
                <p className="mt-2 text-sm text-stone-600">{srv.desc}</p>
              </div>
              <Link href="/contact" className="mt-5 inline-block text-xs font-semibold text-[#14332b] hover:underline">
                Inquire about this →
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="exp4-packages">
        <h2 id="exp4-packages" className="mb-6 text-2xl font-bold text-[#14332b]">Package tiers</h2>
        <div className="grid gap-5 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.name}
              className={`rounded-2xl p-6 ${pkg.featured ? "border-2 border-[#c86d44] bg-white shadow-sm" : "border border-stone-200 bg-white"}`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[#14332b]">{pkg.name}</h3>
                <span className="rounded-full bg-stone-100 px-2.5 py-0.5 font-mono text-xs text-stone-700">{pkg.timeline}</span>
              </div>
              <p className="mt-3 text-3xl font-bold text-stone-900">{pkg.price}</p>
              <ul className="mt-4 space-y-2 text-sm text-stone-600">
                {pkg.features.map((feat) => <li key={feat}>• {feat}</li>)}
              </ul>
              <Link
                href="/contact"
                className={`mt-6 block rounded-xl py-2.5 text-center text-sm font-semibold transition ${
                  pkg.featured ? "bg-[#c86d44] text-white hover:bg-[#b55c35]" : "bg-[#14332b] text-white hover:bg-[#1c463b]"
                }`}
              >
                Select {pkg.name}
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
