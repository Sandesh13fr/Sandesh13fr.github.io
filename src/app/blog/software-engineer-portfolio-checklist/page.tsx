import { Container } from "@/components/common/Container";
import Return from "@/components/ui/Return";
import { constructMetadata, siteConfig } from "@/lib/site-config";

const FAQS = [
  {
    question: "What should a software engineer portfolio include?",
    answer:
      "A strong portfolio should include a clear value proposition, one primary H1, technical project case studies, measurable outcomes, a concise resume, and a direct contact path.",
  },
  {
    question: "How many projects should I put in my portfolio?",
    answer:
      "Three to five strong projects are usually enough. Focus on depth, architecture decisions, and outcomes rather than listing many shallow demos.",
  },
  {
    question: "GitHub vs portfolio website: which is better?",
    answer:
      "They serve different goals. GitHub proves coding activity, while a portfolio site explains problem-solving, business impact, and technical tradeoffs.",
  },
  {
    question: "Should I add a blog to my developer portfolio?",
    answer:
      "Yes, if you can publish useful technical content consistently. Blog posts help you rank for long-tail terms and demonstrate communication quality.",
  },
];

export const metadata = constructMetadata({
  title: "Software Engineer Portfolio Checklist | Sandesh Dawkhar",
  description:
    "A practical checklist to improve developer portfolio SEO, project storytelling, metadata, and structured data.",
  pathname: "/blog/software-engineer-portfolio-checklist",
  type: "article",
});

export default function PortfolioChecklistPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Software Engineer Portfolio Checklist",
    description:
      "A practical checklist for building a portfolio that ranks and converts.",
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
    <Container className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Return href="/" label="home" />

      <article className="space-y-5">
        <header className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-medium tracking-tight text-foreground">
            Software Engineer Portfolio Checklist
          </h1>
          <p className="text-sm text-muted-foreground">
            A practical SEO and content checklist for developer portfolios.
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
            Core Checklist
          </h2>
          <ul className="space-y-2 text-sm text-muted-foreground leading-relaxed">
            <li>- One clear H1 and clean heading hierarchy on every page.</li>
            <li>- Self-referencing canonical URLs and indexable metadata.</li>
            <li>- Project pages with deep technical writeups and outcomes.</li>
            <li>- Structured data for Person, WebSite, Article, and SoftwareSourceCode.</li>
            <li>- Internal links from homepage sections to rankable project URLs.</li>
            <li>- Fast loading above-the-fold content with stable layout.</li>
            <li>- Robots and sitemap configured through App Router metadata routes.</li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
            Why This Matters
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Recruiters and search engines both need clarity. When your portfolio
            has strong semantic structure, crawlable content, and detailed project
            pages, it becomes easier to rank for long-tail technical terms and
            easier for humans to evaluate your engineering depth quickly.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-sm font-mono uppercase tracking-wider text-muted-foreground">
            FAQ
          </h2>
          <div className="space-y-4">
            {FAQS.map((faq) => (
              <div key={faq.question} className="space-y-1">
                <h3 className="text-base font-medium text-foreground">{faq.question}</h3>
                <p className="text-sm text-muted-foreground">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </article>
    </Container>
  );
}
