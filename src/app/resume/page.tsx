import { Container } from "@/components/common/Container";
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
import Link from "next/link";

export const metadata = constructMetadata({
  title: "Sandesh Dawkhar Resume | Software Engineer (Full-Stack)",
  description:
    "View and download Sandesh Dawkhars software engineer resume. Full-stack (MERN/FARM), FastAPI, PostgreSQL, Docker, and automation.",
  pathname: "/resume",
});

export default function ResumePage() {
  return (
    <Container className="space-y-10">
      <Return />

      <header className="space-y-4">
        <h1 className="text-2xl md:text-3xl font-medium tracking-tight text-foreground">
          Sandesh Dawkhar Resume
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl">
          Full-stack software engineer focused on scalable backend services,
          practical frontend systems, and production-ready web applications.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={RESUME_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg border border-border/60 px-3 py-2 text-sm text-foreground hover:border-primary/50 hover:text-primary transition-colors"
          >
            Download Resume PDF
          </a>
          <a
            href={RESUME_VIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg border border-border/60 px-3 py-2 text-sm text-foreground hover:border-primary/50 hover:text-primary transition-colors"
          >
            Open Resume PDF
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
              <h3 className="text-base font-medium text-foreground">
                {item.role} - {item.company}
              </h3>
              <p className="text-xs text-muted-foreground">{item.date}</p>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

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
              <p className="text-sm text-muted-foreground">{item.institution}</p>
              <p className="text-xs text-muted-foreground">{item.period}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="space-y-4" aria-labelledby="resume-projects">
        <h2
          id="resume-projects"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Selected Projects
        </h2>
        <ul className="space-y-3 text-sm text-muted-foreground">
          {PROJECTS.slice(0, 4).map((project) => (
            <li key={project.name}>
              <span className="font-medium text-foreground">{project.name}</span>
              <span>: {project.tagline} </span>
              {project.detailPath ? (
                <Link href={project.detailPath} className="text-primary hover:underline">
                  View details
                </Link>
              ) : (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  View project
                </a>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section className="space-y-4" aria-labelledby="resume-stack">
        <h2
          id="resume-stack"
          className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
        >
          Technical Stack
        </h2>
        <ul className="flex flex-wrap gap-2 text-xs text-muted-foreground">
          {STACK.map((item) => (
            <li
              key={item.name}
              className="rounded-md border border-border/50 px-2 py-1"
            >
              {item.name}
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
