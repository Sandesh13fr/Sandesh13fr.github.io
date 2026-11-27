import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import { getProjectBySlug } from "@/lib/projects";
import { constructMetadata, siteConfig } from "@/lib/site-config";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

interface ProjectPageProps {
  params: {
    slug: string;
  };
}

export function generateMetadata({ params }: ProjectPageProps): Metadata {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return constructMetadata({
      title: "Project Not Found | Sandesh Dawkhar",
      description: "Requested project page was not found.",
      pathname: `/projects/${params.slug}`,
      noIndex: true,
    });
  }

  return constructMetadata({
    title: project.title,
    description: project.shortDescription,
    image: project.image,
    pathname: `/projects/${project.slug}`,
    type: "article",
  });
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const projectSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.description,
    keywords: project.targetKeyword,
    programmingLanguage: project.programmingLanguage,
    codeRepository: project.codeRepository,
    url: `${siteConfig.url}/projects/${project.slug}`,
    author: {
      "@type": "Person",
      name: "Sandesh Dawkhar",
      url: `${siteConfig.url}/`,
    },
  };

  return (
    <Container className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />

      <nav
        aria-label="Breadcrumb"
        className="text-xs text-muted-foreground font-mono"
      >
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary transition-colors">
              home
            </Link>
          </li>
          <li aria-hidden="true" className="opacity-40">
            /
          </li>
          <li>
            <Link
              href="/projects"
              className="hover:text-primary transition-colors"
            >
              projects
            </Link>
          </li>
          <li aria-hidden="true" className="opacity-40">
            /
          </li>
          <li className="text-foreground lowercase">{project.name}</li>
        </ol>
      </nav>

      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground text-balance">
          {project.h1}
        </h1>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-[65ch] text-pretty">
          {project.description}
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-3.5 py-2 text-xs md:text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-[background-color,transform] duration-150 ease-out active:scale-[0.96]"
            >
              <span>Open live project</span>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </Link>
          )}
          {project.codeRepository && (
            <Link
              href={project.codeRepository}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-card/40 px-3.5 py-2 text-xs md:text-sm font-medium text-foreground hover:border-primary/50 hover:text-primary transition-[border-color,color,transform] duration-150 ease-out active:scale-[0.96]"
            >
              <Github className="size-3.5" aria-hidden="true" />
              <span>Source code</span>
            </Link>
          )}
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 rounded-lg border border-border/60 px-3.5 py-2 text-xs md:text-sm text-muted-foreground hover:border-primary/40 hover:text-foreground transition-colors"
          >
            <span>All projects</span>
          </Link>
        </div>
      </header>

      <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-card/20 img-outline">
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, 704px"
          className="object-contain md:object-cover"
          priority
        />
      </div>

      <section className="space-y-3" aria-labelledby="project-overview">
        <h2
          id="project-overview"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Overview
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty">
          {project.overview}
        </p>
      </section>

      <section className="space-y-3" aria-labelledby="project-problem">
        <h2
          id="project-problem"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Problem
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty">
          {project.problem}
        </p>
      </section>

      <section className="space-y-3" aria-labelledby="project-approach">
        <h2
          id="project-approach"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Approach
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty">
          {project.approach}
        </p>
      </section>

      <section className="space-y-3" aria-labelledby="project-architecture">
        <h2
          id="project-architecture"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Architecture
        </h2>
        <ul className="space-y-2 text-sm text-muted-foreground max-w-[65ch]">
          {project.architecture.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="font-mono text-xs text-primary pt-0.5 select-none"
              >
                ·
              </span>
              <span className="leading-relaxed text-pretty">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3" aria-labelledby="project-built">
        <h2
          id="project-built"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          What I built
        </h2>
        <ul className="space-y-2 text-sm text-muted-foreground max-w-[65ch]">
          {project.whatIBuilt.map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <span
                aria-hidden="true"
                className="font-mono text-xs text-primary pt-0.5 select-none"
              >
                ·
              </span>
              <span className="leading-relaxed text-pretty">{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3" aria-labelledby="project-challenges">
        <h2
          id="project-challenges"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Challenges and tradeoffs
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty">
          {project.challengesTradeoffs}
        </p>
      </section>

      <section className="space-y-3" aria-labelledby="project-results">
        <h2
          id="project-results"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Outcome
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty">
          {project.results}
        </p>
      </section>

      <section className="space-y-3" aria-labelledby="project-stack">
        <h2
          id="project-stack"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Tech stack
        </h2>
        <ul className="flex flex-wrap gap-2 text-xs text-foreground/85">
          {project.techStack.map((item) => (
            <li
              key={item}
              className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1"
            >
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-3" aria-labelledby="project-highlights">
        <h2
          id="project-highlights"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Links
        </h2>
        <div className="flex flex-wrap gap-4 font-mono text-xs">
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary hover:underline underline-offset-4"
            >
              <span>Live project</span>
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </Link>
          )}
          {project.codeRepository && (
            <Link
              href={project.codeRepository}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-primary hover:underline underline-offset-4"
            >
              <span>Source code</span>
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </Link>
          )}
          <Link
            href="/projects"
            className="text-muted-foreground hover:text-primary hover:underline underline-offset-4"
          >
            Back to all projects
          </Link>
        </div>
      </section>

      <Footer />
    </Container>
  );
}
