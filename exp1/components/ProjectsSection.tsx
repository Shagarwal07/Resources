import { ExternalLink } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PORTFOLIO_DATA } from "@/app/data";

export function ProjectsSection() {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="space-y-4">
      <div className="flex items-baseline justify-between">
        <h2 id="projects-heading" className="text-2xl font-bold tracking-tight text-white">
          Projects
        </h2>
        <span className="font-mono text-xs text-teal-200">Selected builds</span>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {PORTFOLIO_DATA.projects.map((project) => (
          <Card
            key={project.title}
            className="flex flex-col justify-between transition hover:-translate-y-0.5 hover:border-white/40"
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <span className="text-3xl" role="img" aria-label={project.title}>
                  {project.emoji}
                </span>
                <span className="rounded-md bg-white/10 px-2 py-0.5 font-mono text-xs text-teal-100">
                  {project.year}
                </span>
              </div>
              <CardTitle className="mt-3 text-white">{project.title}</CardTitle>
            </CardHeader>

            <CardContent className="flex flex-1 flex-col justify-between gap-4">
              <p className="text-sm leading-relaxed text-slate-200">{project.description}</p>
              <div className="space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[11px] text-slate-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <span>Inspect project</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
