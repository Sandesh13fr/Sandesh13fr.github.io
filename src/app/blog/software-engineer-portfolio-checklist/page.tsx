import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import Return from "@/components/ui/Return";
import { constructMetadata, siteConfig } from "@/lib/site-config";

const FAQS = [
  {
    question: "What should a software engineer portfolio include?",
    answer:
      "A clear summary of what you build, one H1 per page, technical project writeups that explain architecture and tradeoffs, a readable resume, and a direct way to reach you.",
  },
  {
    question: "How many projects should I put on the homepage?",
    answer:
      "Three to five featured projects on the homepage is plenty. Link out to a full project index for everything else so the landing page stays easy to scan.",
  },
  {
    question: "GitHub profile vs portfolio website: which one matters more?",
    answer:
      "They do different jobs. GitHub shows commit history and raw source code, while your portfolio explains why a project exists, what tradeoffs you made, and what is a prototype versus production code.",
  },
  {
    question: "Is it worth writing case studies for side projects?",
    answer:
      "Yes, especially when a repository takes effort to run locally. A short writeup covering the problem, architecture, and honest limitations tells an engineer much more than a screenshot.",
  },
];

export const metadata = constructMetadata({
  title: "Software Engineer Portfolio Checklist | Sandesh Dawkhar",
  description:
    "Notes and checklist on structuring a developer portfolio for fast scanning, honest project writeups, and clean technical metadata.",
  pathname: "/blog/software-engineer-portfolio-checklist",
  type: "article",
});

export default function PortfolioChecklistPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Software Engineer Portfolio Checklist",
    description:
      "Notes and checklist on structuring a developer portfolio for fast scanning and honest project writeups.",
    author: {
      "@type": "Person",
      name: "Sandesh Dawkhar",
      url: `${siteConfig.url}/`,
    },
    publisher: {
      "@type": "Person",
      name: "Sandesh Dawkhar",
    },
    mainEntityOfPage: `${siteConfig.url}/blog/software-engineer-portfolio-checklist`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <Container className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Return href="/" label="home" />

      <article className="space-y-8 max-w-[65ch]">
        <header className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground text-balance">
            Software engineer portfolio checklist
          </h1>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-pretty">
            The checklist I use to keep this site fast, scannable, and honest
            about what I&apos;ve built.
          </p>
        </header>

        <section className="space-y-3" aria-labelledby="core-checklist-heading">
          <h2
            id="core-checklist-heading"
            className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
          >
            Core checklist
          </h2>
          <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
            <li className="flex items-start gap-2.5">
              <span aria-hidden="true" className="font-mono text-primary">·</span>
              <span>One clear H1 and a descending heading hierarchy on every route.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span aria-hidden="true" className="font-mono text-primary">·</span>
              <span>Self-referencing canonical URLs and accurate Open Graph metadata.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span aria-hidden="true" className="font-mono text-primary">·</span>
              <span>A short homepage selection that links to a complete project list and case studies.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span aria-hidden="true" className="font-mono text-primary">·</span>
              <span>Upfront labels for prototypes, hackathons, forks, and confidential work.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span aria-hidden="true" className="font-mono text-primary">·</span>
              <span>Structured data for Person, WebSite, Article, and SoftwareSourceCode.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <span aria-hidden="true" className="font-mono text-primary">·</span>
              <span>App Router robots.txt and sitemap.xml routes generated from project data.</span>
            </li>
          </ul>
        </section>

        <section className="space-y-3" aria-labelledby="why-it-matters-heading">
          <h2
            id="why-it-matters-heading"
            className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
          >
            Why I keep it simple
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
            Hiring managers and engineering leads rarely have more than a minute
            on a first pass. Keeping the homepage compact, putting real
            constraints in the case studies, and avoiding inflated claims makes
            it much easier for someone technical to evaluate your work.
          </p>
        </section>

        <section className="space-y-4" aria-labelledby="faq-section-heading">
          <h2
            id="faq-section-heading"
            className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
          >
            Common questions
          </h2>
          <div className="space-y-5">
            {FAQS.map((faq) => (
              <div key={faq.question} className="space-y-1.5">
                <h3 className="text-base font-medium text-foreground text-balance">
                  {faq.question}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>
      </article>

      <Footer />
    </Container>
  );
}
