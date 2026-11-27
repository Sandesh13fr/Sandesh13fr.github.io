import { ArrowUpRight, ExternalLink, Github, LockKeyhole } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import Return from "@/components/ui/Return";
import { PORTFOLIO_PROJECTS } from "@/lib/portfolio-projects";
import { constructMetadata } from "@/lib/site-config";

export const metadata = constructMetadata({
  title: "Projects - Sandesh Dawkhar",
  description:
    "Selected projects across developer tools, animal welfare, safety, responsible AI, Web3, healthcare, and wildlife. Prototype status and fork attribution are identified on the page.",
  pathname: "/projects",
});

function ProjectMark({
  name,
  logo,
  confidential,
}: {
  name: string;
  logo?: string;
  confidential?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-md font-mono text-xs font-semibold img-outline ${
        confidential || logo?.includes("scinet-vault")
          ? "bg-zinc-900 text-zinc-300"
          : "bg-white text-zinc-700"
      }`}
    >
      {logo ? (
        <Image
          src={logo}
          alt=""
          fill
          sizes="44px"
          className="object-contain p-1.5"
        />
      ) : confidential ? (
        <LockKeyhole aria-hidden="true" className="size-4" />
      ) : (
        name.slice(0, 2).toUpperCase()
      )}
    </span>
  );
}

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-primary/20">
      <Container>
        <div className="pb-8">
          <Return href="/" label="home" className="mb-8" />

          <header className="mb-8 max-w-[65ch]">
            <h1 className="text-3xl font-semibold text-balance tracking-tight md:text-4xl">
              Projects
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-pretty text-muted-foreground md:text-base">
              <span className="tabular-nums">{PORTFOLIO_PROJECTS.length}</span>{" "}
              projects across developer tools, animal welfare, digital safety,
              responsible AI, Web3, healthcare, and wildlife conservation,
              ordered by what I want you to look at first. Prototypes, forks,
              and confidential work are labeled upfront.
            </p>
          </header>

          <ol className="divide-y divide-border/60 border-y border-border/60">
            {PORTFOLIO_PROJECTS.map((project, index) => (
              <li key={project.name} className="py-5">
                <article className="flex items-start gap-3.5 md:gap-5">
                  <span
                    aria-hidden="true"
                    className="w-6 shrink-0 pt-2.5 text-end font-mono text-xs tabular-nums text-muted-foreground"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <ProjectMark
                    name={project.name}
                    logo={project.logo}
                    confidential={project.confidential}
                  />
                  <div className="min-w-0 grow">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <h2 className="text-base font-medium text-balance md:text-lg text-foreground">
                        {project.name}
                      </h2>
                      <span className="text-xs font-mono text-muted-foreground">
                        {project.domain}
                      </span>
                    </div>
                    <p className="mt-1.5 max-w-[65ch] text-sm leading-relaxed text-pretty text-muted-foreground">
                      {project.description}
                    </p>
                    <p className="mt-2 font-mono text-xs text-foreground/75">
                      {project.stage}
                    </p>
                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono">
                      {project.liveUrl && (
                        <Link
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                        >
                          {project.liveLabel ?? "Open project"}
                          <ExternalLink aria-hidden="true" className="size-3" />
                        </Link>
                      )}
                      {project.repository && (
                        <Link
                          href={project.repository}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground underline-offset-4 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                        >
                          Source
                          <Github aria-hidden="true" className="size-3" />
                        </Link>
                      )}
                      {project.detailPath && (
                        <Link
                          href={project.detailPath}
                          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground underline-offset-4 hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                        >
                          Case study
                          <ArrowUpRight aria-hidden="true" className="size-3" />
                        </Link>
                      )}
                    </div>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
        <Footer />
      </Container>
    </div>
  );
}
