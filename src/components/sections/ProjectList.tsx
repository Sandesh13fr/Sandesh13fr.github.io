import { ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  FEATURED_PROJECTS,
  PORTFOLIO_PROJECTS,
} from "@/lib/portfolio-projects";

function ProjectMark({ name, logo }: { name: string; logo?: string }) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-flex size-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white text-xs font-mono font-semibold text-zinc-700 img-outline"
    >
      {logo ? (
        <Image
          src={logo}
          alt=""
          fill
          sizes="40px"
          className="object-contain p-1"
        />
      ) : (
        name.slice(0, 2).toUpperCase()
      )}
    </span>
  );
}

export function ProjectList() {
  return (
    <section className="mb-14 md:mb-16" aria-labelledby="projects-heading">
      <div className="mb-5 flex items-end justify-between gap-4">
        <div>
          <h2
            id="projects-heading"
            className="text-sm font-mono text-muted-foreground uppercase tracking-wider"
          >
            Selected projects
          </h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {FEATURED_PROJECTS.length} featured from{" "}
            <span className="tabular-nums">{PORTFOLIO_PROJECTS.length}</span>{" "}
            projects
          </p>
        </div>
        <Link
          href="/projects"
          className="shrink-0 text-xs font-mono text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          all projects -&gt;
        </Link>
      </div>

      <div className="divide-y divide-border/60 border-y border-border/60">
        {FEATURED_PROJECTS.map((project) => (
          <article
            key={project.name}
            className="grid grid-cols-[2.5rem_minmax(0,1fr)] items-start gap-x-3.5 gap-y-2 py-4 md:flex md:items-center md:gap-4"
          >
            <ProjectMark name={project.name} logo={project.logo} />
            <div className="min-w-0 grow">
              <div className="mb-1 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <h3 className="text-base font-medium text-foreground text-balance">
                  {project.name}
                </h3>
                <span className="text-xs font-mono text-muted-foreground">
                  {project.domain}
                </span>
                {project.detailPath && (
                  <Link
                    href={project.detailPath}
                    className="text-xs font-mono text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  >
                    case study
                  </Link>
                )}
              </div>
              <p className="max-w-[65ch] text-sm leading-relaxed text-pretty text-muted-foreground">
                {project.description}
              </p>
            </div>
            <div className="col-start-2 flex shrink-0 items-center gap-1.5 md:ms-auto">
              {project.liveUrl && (
                <Link
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  aria-label={`${project.liveLabel ?? "Open"} for ${project.name}`}
                  title={project.liveLabel ?? "Open project"}
                >
                  <ExternalLink className="size-4" aria-hidden="true" />
                </Link>
              )}
              {project.repository && (
                <Link
                  href={project.repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex size-8 items-center justify-center rounded-full text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                  aria-label={`View ${project.name} source code on GitHub`}
                  title="View source code"
                >
                  <Github className="size-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
