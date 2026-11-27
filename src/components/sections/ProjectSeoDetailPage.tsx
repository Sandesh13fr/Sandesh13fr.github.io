import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import type { LongTailProjectContent } from "@/lib/project-seo-content";
import { siteConfig } from "@/lib/site-config";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProjectSeoDetailPageProps {
  project: LongTailProjectContent;
}

export function ProjectSeoDetailPage({ project }: ProjectSeoDetailPageProps) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: project.name,
    description: project.metadataDescription,
    url: `${siteConfig.url}${project.canonicalPath}`,
    keywords: project.keywords.join(", "),
    programmingLanguage: project.programmingLanguage,
    ...(project.codeRepository && { codeRepository: project.codeRepository }),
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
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
          {project.intro}
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          {project.liveUrl && project.liveUrl !== project.codeRepository && (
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

      <div className="overflow-hidden rounded-xl bg-card/20 img-outline">
        <Image
          src={project.image}
          alt={project.imageAlt}
          width={1280}
          height={720}
          sizes="(max-width: 768px) 100vw, 704px"
          className="h-auto w-full object-cover"
          priority
        />
      </div>

      <section
        className="space-y-3"
        aria-labelledby={`${project.slug}-overview`}
      >
        <h2
          id={`${project.slug}-overview`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Overview
        </h2>
        {project.overview.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty"
          >
            {paragraph}
          </p>
        ))}
      </section>

      <section
        className="space-y-3"
        aria-labelledby={`${project.slug}-problem`}
      >
        <h2
          id={`${project.slug}-problem`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Problem
        </h2>
        {project.problem.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty"
          >
            {paragraph}
          </p>
        ))}
      </section>

      <section
        className="space-y-3"
        aria-labelledby={`${project.slug}-approach`}
      >
        <h2
          id={`${project.slug}-approach`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Approach
        </h2>
        {project.approach.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty"
          >
            {paragraph}
          </p>
        ))}
      </section>

      <section
        className="space-y-3"
        aria-labelledby={`${project.slug}-architecture`}
      >
        <h2
          id={`${project.slug}-architecture`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Architecture
        </h2>
        {project.architectureIntro.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty"
          >
            {paragraph}
          </p>
        ))}
        <ul className="space-y-2 text-sm text-muted-foreground max-w-[65ch]">
          {project.architectureBullets.map((item) => (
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

      <section className="space-y-3" aria-labelledby={`${project.slug}-built`}>
        <h2
          id={`${project.slug}-built`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          What I built
        </h2>
        {project.whatIBuiltIntro.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty"
          >
            {paragraph}
          </p>
        ))}
        <ul className="space-y-2 text-sm text-muted-foreground max-w-[65ch]">
          {project.whatIBuiltBullets.map((item) => (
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

      <section
        className="space-y-3"
        aria-labelledby={`${project.slug}-challenges`}
      >
        <h2
          id={`${project.slug}-challenges`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Challenges and tradeoffs
        </h2>
        {project.challengesTradeoffs.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty"
          >
            {paragraph}
          </p>
        ))}
      </section>

      <section
        className="space-y-3"
        aria-labelledby={`${project.slug}-results`}
      >
        <h2
          id={`${project.slug}-results`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Outcome
        </h2>
        {project.results.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty"
          >
            {paragraph}
          </p>
        ))}
      </section>

      <section className="space-y-3" aria-labelledby={`${project.slug}-stack`}>
        <h2
          id={`${project.slug}-stack`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Tech stack
        </h2>
        <ul className="flex flex-wrap gap-2 text-xs text-foreground/85">
          {project.techTags.map((item) => (
            <li
              key={item}
              className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1"
            >
              {item}
            </li>
          ))}
        </ul>
        {project.techStackDetails.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty pt-1"
          >
            {paragraph}
          </p>
        ))}
      </section>

      <section className="space-y-3" aria-labelledby={`${project.slug}-links`}>
        <h2
          id={`${project.slug}-links`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Links
        </h2>
        {project.linksDetails.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty"
          >
            {paragraph}
          </p>
        ))}
        <div className="flex flex-wrap gap-4 pt-1 font-mono text-xs">
          {project.liveUrl && project.liveUrl !== project.codeRepository && (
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
