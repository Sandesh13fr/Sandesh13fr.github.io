import { Container } from "@/components/common/Container";
import Return from "@/components/ui/Return";
import { constructMetadata, siteConfig } from "@/lib/site-config";

const FAQ_ITEMS = [
  {
    question: "Why should portfolio pages be statically rendered?",
    answer:
      "Static or server-rendered pages let search crawlers index primary content without waiting for client-side JavaScript execution.",
  },
  {
    question: "How many H1 tags should a portfolio page use?",
    answer:
      "Use one clear H1 per page to establish the main topic, then use H2 and H3 for supporting sections.",
  },
  {
    question: "Do project pages need structured data?",
    answer:
      "Yes. Project pages benefit from SoftwareSourceCode or CreativeWork schema to clarify what was built, by whom, and where code lives.",
  },
];

export const metadata = constructMetadata({
  title: "Technical SEO FAQ for Developer Portfolios | Sandesh Dawkhar",
  description:
    "Starter blog post covering technical SEO basics for developer portfolios, including heading structure, metadata, and structured data.",
  pathname: "/blog/technical-seo-faq",
  type: "article",
});

export default function TechnicalSeoFaqPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <Container className="space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Return href="/" label="home" />

      <article className="space-y-5">
        <header className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-medium tracking-tight text-foreground">
            Technical SEO FAQ for Developer Portfolios
          </h1>
          <p className="text-sm text-muted-foreground">
            Practical checklist for crawlability, metadata, and schema.
          </p>
        </header>

        <p className="text-sm text-muted-foreground leading-relaxed">
          This starter post captures the minimum technical SEO baseline for a
          software engineer portfolio: clean heading hierarchy, canonical tags,
          indexable project pages, and structured data.
        </p>

        <section className="space-y-4" aria-labelledby="faq-heading">
          <h2
            id="faq-heading"
            className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
          >
            FAQ
          </h2>
          <div className="space-y-4">
            {FAQ_ITEMS.map((item) => (
              <div key={item.question} className="space-y-1">
                <h3 className="text-base font-medium text-foreground">{item.question}</h3>
                <p className="text-sm text-muted-foreground">{item.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <p className="text-xs text-muted-foreground/70">
          Canonical URL: {siteConfig.url}/blog/technical-seo-faq
        </p>
      </article>
    </Container>
  );
}
