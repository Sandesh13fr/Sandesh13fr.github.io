import { Container } from "@/components/common/Container";
import Return from "@/components/ui/Return";
import { getProjectBySlug } from "@/lib/projects";
import { constructMetadata, siteConfig } from "@/lib/site-config";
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
    <Container className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />

      <nav aria-label="Breadcrumb" className="text-xs text-muted-foreground font-mono">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
          </li>
          <li>/</li>
          <li>
            <Link href="/#projects-heading" className="hover:text-primary transition-colors">
              Projects
            </Link>
          </li>
          <li>/</li>
          <li className="text-foreground">{project.name}</li>
        </ol>
      </nav>

      <Return />

      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-medium tracking-tight text-foreground">
          {project.h1}
        </h1>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-2xl">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/#projects-heading"
            className="inline-flex items-center rounded-lg border border-border/60 px-3 py-2 text-sm text-foreground hover:border-primary/50 hover:text-primary transition-colors"
          >
            Back to Homepage Projects Section
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg border border-border/60 px-3 py-2 text-sm text-foreground hover:border-primary/50 hover:text-primary transition-colors"
          >
            Work With Me / Contact
          </Link>
        </div>
      </header>

      <div className="relative w-full aspect-[16/9] rounded-lg overflow-hidden border border-border/50 bg-card/20">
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
        <p className="text-sm text-muted-foreground leading-relaxed">{project.overview}</p>
      </section>

      <section className="space-y-3" aria-labelledby="project-problem">
        <h2
          id="project-problem"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Problem
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">{project.problem}</p>
      </section>

      <section className="space-y-3" aria-labelledby="project-approach">
        <h2
          id="project-approach"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Approach
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">{project.approach}</p>
      </section>

      <section className="space-y-3" aria-labelledby="project-architecture">
        <h2
          id="project-architecture"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Architecture
        </h2>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {project.architecture.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3" aria-labelledby="project-built">
        <h2
          id="project-built"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          What I Built
        </h2>
        <ul className="space-y-2 text-sm text-muted-foreground">
          {project.whatIBuilt.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3" aria-labelledby="project-challenges">
        <h2
          id="project-challenges"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Challenges & Tradeoffs
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          {project.challengesTradeoffs}
        </p>
      </section>

      <section className="space-y-3" aria-labelledby="project-results">
        <h2
          id="project-results"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Results
        </h2>
        <p className="text-sm text-muted-foreground leading-relaxed">{project.results}</p>
      </section>

      <section className="space-y-3" aria-labelledby="project-stack">
        <h2
          id="project-stack"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Tech Stack
        </h2>
        <ul className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          {project.techStack.map((item) => (
            <li key={item} className="rounded-md border border-border/50 px-2 py-1">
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
        <div className="flex flex-wrap gap-3 text-sm">
          <Link
            href="/#projects-heading"
            className="text-primary hover:underline underline-offset-4"
          >
            Back to homepage Projects section
          </Link>
          <Link href="/contact" className="text-primary hover:underline underline-offset-4">
            Work with me
          </Link>
          <Link
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline underline-offset-4"
          >
            Live project
          </Link>
          {project.codeRepository && (
            <Link
              href={project.codeRepository}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline underline-offset-4"
            >
              Source code
            </Link>
          )}
        </div>
      </section>
    </Container>
  );
}
