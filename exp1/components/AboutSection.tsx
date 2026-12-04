import { PORTFOLIO_DATA } from "@/app/data";

export function AboutSection() {
  const { about, profile } = PORTFOLIO_DATA;

  return (
    <section id="about" aria-labelledby="about-heading" className="exp1-glass rounded-2xl p-6 sm:p-8">
      <h2 id="about-heading" className="text-2xl font-bold tracking-tight text-white">
        {about.heading}
      </h2>

      <div className="mt-5 grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-300 font-mono text-lg font-bold text-slate-950">
            {profile.initials}
          </div>
          <p className="mt-4 text-lg font-semibold text-white">{profile.name}</p>
          <p className="text-sm text-teal-200">{profile.role}</p>
          <p className="mt-2 font-mono text-xs text-slate-300">{about.badge}</p>
          <p className="mt-1 font-mono text-xs text-slate-300">{profile.location}</p>
        </div>

        <div className="space-y-4 lg:col-span-2">
          {about.bio.map((paragraph, idx) => (
            <p key={idx} className="text-sm leading-relaxed text-slate-200 sm:text-base">
              {paragraph}
            </p>
          ))}

          <div>
            <h3 className="mb-2.5 font-mono text-xs uppercase tracking-wider text-teal-200">
              Core Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {about.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-teal-300/30 bg-teal-400/15 px-3 py-1 font-mono text-xs text-teal-100"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <h3 className="mb-3 font-mono text-xs uppercase tracking-wider text-teal-200">
              Timeline
            </h3>
            <ol className="space-y-2.5 border-l border-white/25 pl-4">
              {about.timeline.map((item) => (
                <li key={item.period} className="text-sm">
                  <span className="font-mono text-xs text-amber-300">{item.period}</span>
                  <p className="font-medium text-white">{item.role}</p>
                  <p className="text-xs text-slate-300">{item.place}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
