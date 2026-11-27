import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import { VolunteerList } from "@/components/sections/VolunteerList";
import Return from "@/components/ui/Return";
import {
  EDUCATION,
  EXPERIENCE,
  PROJECTS,
  RESUME_PDF_URL,
  RESUME_VIEW_URL,
  STACK,
} from "@/lib/config";
import { constructMetadata } from "@/lib/site-config";
import { Download, ExternalLink } from "lucide-react";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "Sandesh Dawkhar Resume | Full-Stack & AI Engineer",
  description:
    "View and download Sandesh Dawkhar's resume covering full-stack engineering, AI systems, developer tools, and automation.",
  pathname: "/resume",
});

export default function ResumePage() {
  return (
    <Container className="space-y-10">
      <Return />

      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground">
          Sandesh Dawkhar
        </h1>
        <p className="text-sm md:text-base text-muted-foreground max-w-[65ch] leading-relaxed text-pretty">
          Full-stack and AI engineer in Mumbai working with TypeScript, Next.js,
          Python, FastAPI, PostgreSQL, asynchronous processing, LLM
          integrations, and cloud deployment.
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          <a
            href={RESUME_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-3.5 py-2 text-xs md:text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90 transition-[background-color,transform] duration-150 ease-out active:scale-[0.96]"
          >
            <Download className="size-3.5" aria-hidden="true" />
            <span>Download resume PDF</span>
          </a>
          <a
            href={RESUME_VIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border/70 bg-card/40 px-3.5 py-2 text-xs md:text-sm font-medium text-foreground hover:border-primary/50 hover:text-primary transition-[border-color,color,transform] duration-150 ease-out active:scale-[0.96]"
          >
            <ExternalLink className="size-3.5" aria-hidden="true" />
            <span>Open in Google Drive</span>
          </a>
        </div>
      </header>

      <section className="space-y-4" aria-labelledby="resume-experience">
        <h2
          id="resume-experience"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Experience
        </h2>
        <div className="space-y-5">
          {EXPERIENCE.map((item) => (
            <article key={`${item.company}-${item.date}`} className="space-y-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-base font-medium text-foreground">
                  {item.role}{" "}
                  <span className="text-muted-foreground font-normal">at</span>{" "}
                  {item.company}
                </h3>
                <span className="font-mono text-xs text-muted-foreground tabular-nums">
                  {item.date}
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-[65ch] text-pretty">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="resume-projects">
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="resume-projects"
            className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
          >
            Selected projects
          </h2>
          <Link
            href="/projects"
            className="font-mono text-xs text-primary hover:underline underline-offset-4"
          >
            all projects -&gt;
          </Link>
        </div>
        <ul className="space-y-3 text-sm text-muted-foreground max-w-[65ch]">
          {PROJECTS.map((project) => (
            <li key={project.name} className="leading-relaxed text-pretty">
              <span className="font-medium text-foreground">
                {project.name}
              </span>
              <span>: {project.tagline}</span>
            </li>
          ))}
        </ul>
      </section>

      <VolunteerList />

      <section className="space-y-4" aria-labelledby="resume-education">
        <h2
          id="resume-education"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Education
        </h2>
        <div className="space-y-3">
          {EDUCATION.map((item) => (
            <article key={item.institution} className="space-y-1">
              <h3 className="text-base font-medium text-foreground">
                {item.degree}
              </h3>
              <p className="text-sm text-muted-foreground">
                {item.institution}
              </p>
              <p className="font-mono text-xs text-muted-foreground tabular-nums">
                {item.period}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="resume-stack">
        <h2
          id="resume-stack"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Technical stack
        </h2>
        <ul className="flex flex-wrap gap-2 text-xs text-foreground/85">
          {STACK.map((item) => (
            <li
              key={item.name}
              className="rounded-md border border-border/60 bg-card/40 px-2.5 py-1"
            >
              {item.name}
            </li>
          ))}
        </ul>
      </section>

      <Footer />
    </Container>
  );
}
