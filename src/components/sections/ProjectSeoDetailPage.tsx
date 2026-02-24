import { Container } from "@/components/common/Container";
import type { LongTailProjectContent } from "@/lib/project-seo-content";
import { siteConfig } from "@/lib/site-config";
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
    <Container className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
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

      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-medium tracking-tight text-foreground">
          {project.h1}
        </h1>
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed max-w-3xl">
          {project.intro}
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-lg border border-border/60 px-3 py-2 text-sm text-foreground hover:border-primary/50 hover:text-primary transition-colors"
          >
            Discuss this build
          </Link>
          <Link
            href="/#projects-heading"
            className="inline-flex items-center rounded-lg border border-border/60 px-3 py-2 text-sm text-foreground hover:border-primary/50 hover:text-primary transition-colors"
          >
            Back to project list
          </Link>
        </div>
      </header>

      <div className="overflow-hidden rounded-lg border border-border/50 bg-card/20">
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

      <section className="space-y-3" aria-labelledby={`${project.slug}-overview`}>
        <h2
          id={`${project.slug}-overview`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Overview
        </h2>
        {project.overview.map((paragraph) => (
          <p key={paragraph} className="text-sm text-muted-foreground leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="space-y-3" aria-labelledby={`${project.slug}-problem`}>
        <h2
          id={`${project.slug}-problem`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Problem
        </h2>
        {project.problem.map((paragraph) => (
          <p key={paragraph} className="text-sm text-muted-foreground leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="space-y-3" aria-labelledby={`${project.slug}-approach`}>
        <h2
          id={`${project.slug}-approach`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Approach
        </h2>
        {project.approach.map((paragraph) => (
          <p key={paragraph} className="text-sm text-muted-foreground leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="space-y-3" aria-labelledby={`${project.slug}-architecture`}>
        <h2
          id={`${project.slug}-architecture`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Architecture
        </h2>
        {project.architectureIntro.map((paragraph) => (
          <p key={paragraph} className="text-sm text-muted-foreground leading-relaxed">
            {paragraph}
          </p>
        ))}
        <ul className="space-y-2 text-sm text-muted-foreground">
          {project.architectureBullets.map((item) => (
            <li key={item}>- {item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3" aria-labelledby={`${project.slug}-built`}>
        <h2
          id={`${project.slug}-built`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          What I Built
        </h2>
        {project.whatIBuiltIntro.map((paragraph) => (
          <p key={paragraph} className="text-sm text-muted-foreground leading-relaxed">
            {paragraph}
          </p>
        ))}
        <ul className="space-y-2 text-sm text-muted-foreground">
          {project.whatIBuiltBullets.map((item) => (
            <li key={item}>- {item}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3" aria-labelledby={`${project.slug}-challenges`}>
        <h2
          id={`${project.slug}-challenges`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Challenges &amp; Tradeoffs
        </h2>
        {project.challengesTradeoffs.map((paragraph) => (
          <p key={paragraph} className="text-sm text-muted-foreground leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="space-y-3" aria-labelledby={`${project.slug}-results`}>
        <h2
          id={`${project.slug}-results`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Results
        </h2>
        {project.results.map((paragraph) => (
          <p key={paragraph} className="text-sm text-muted-foreground leading-relaxed">
            {paragraph}
          </p>
        ))}
      </section>

      <section className="space-y-3" aria-labelledby={`${project.slug}-stack`}>
        <h2
          id={`${project.slug}-stack`}
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Tech Stack
        </h2>
        <ul className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          {project.techTags.map((item) => (
            <li key={item} className="rounded-md border border-border/50 px-2 py-1">
              {item}
            </li>
          ))}
        </ul>
        {project.techStackDetails.map((paragraph) => (
          <p key={paragraph} className="text-sm text-muted-foreground leading-relaxed">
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
          <p key={paragraph} className="text-sm text-muted-foreground leading-relaxed">
            {paragraph}
          </p>
        ))}
        <div className="flex flex-wrap gap-3 text-sm">
          <Link href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline underline-offset-4">
            Live project
          </Link>
          {project.codeRepository && (
            <Link href={project.codeRepository} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline underline-offset-4">
              Source code
            </Link>
          )}
          <Link href="/contact" className="text-primary hover:underline underline-offset-4">
            Contact Sandesh
          </Link>
        </div>
      </section>
    </Container>
  );
}
