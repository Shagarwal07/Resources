const VALUES = [
  { title: "Clarity over ornament", desc: "Every layout decision should make the user's next action obvious." },
  { title: "Accessible by default", desc: "Keyboard focus, semantic landmarks, and readable contrast are non-negotiable." },
  { title: "Small senior teams", desc: "The designers and engineers you meet on day one are the ones shipping your product." },
  { title: "Durable handoffs", desc: "We leave behind clean tokens, typed components, and testable helpers." },
];

const TEAM = [
  { name: "Ananya Verma", role: "Design Principal", bio: "Leads information architecture and design systems." },
  { name: "Rohan Mehta", role: "Lead Front-End Engineer", bio: "Specializes in Next.js, TypeScript, and web performance." },
  { name: "Clara Jensen", role: "Product Strategist", bio: "Runs user discovery sprints and conversion audits." },
  { name: "Kabir Singh", role: "UI & Motion Designer", bio: "Crafts responsive grids, typography, and micro-interactions." },
];

export default function Exp4AboutPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-14 px-4 py-12 sm:px-6">
      <section className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-[#c86d44]">About</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#14332b] sm:text-4xl">
          An independent product studio focused on craft and clarity.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-stone-600">
          Founded at Harbour District, Bluepeak Studio bridges the gap between product design and
          production front-end engineering. Rather than handing off static mockups, we collaborate
          directly in code so every breakpoint, form state, and focus ring behaves as intended.
        </p>
      </section>

      <section aria-labelledby="exp4-values">
        <h2 id="exp4-values" className="mb-6 text-2xl font-bold text-[#14332b]">Our values</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((val) => (
            <article key={val.title} className="rounded-2xl border border-stone-200 bg-white p-5">
              <h3 className="font-semibold text-stone-900">{val.title}</h3>
              <p className="mt-2 text-sm text-stone-600">{val.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="exp4-team">
        <h2 id="exp4-team" className="mb-6 text-2xl font-bold text-[#14332b]">Meet the team</h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM.map((member) => (
            <article key={member.name} className="rounded-2xl border border-stone-200 bg-white p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#14332b] font-mono text-sm font-bold text-white">
                {member.name.split(" ").map((p) => p[0]).join("")}
              </div>
              <h3 className="mt-4 font-semibold text-stone-900">{member.name}</h3>
              <p className="font-mono text-xs text-[#c86d44]">{member.role}</p>
              <p className="mt-2 text-sm text-stone-600">{member.bio}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
