import { Container } from "@/components/common/Container";
import { Footer } from "@/components/layout/Footer";
import Return from "@/components/ui/Return";
import { constructMetadata, siteConfig } from "@/lib/site-config";

const FAQ_ITEMS = [
  {
    question: "Why render portfolio pages on the server?",
    answer:
      "Server-rendered or statically generated HTML lets crawlers and link previews read your project titles, descriptions, and structured data immediately without waiting on client JavaScript.",
  },
  {
    question: "How many H1 tags should a page use?",
    answer:
      "Stick to one H1 per page for the primary title, then step down through H2 and H3 for sections and individual items.",
  },
  {
    question: "What schema works well for engineering case studies?",
    answer:
      "SoftwareSourceCode works well for technical projects because it links the repository, programming languages, author, and canonical URL in a single block.",
  },
];

export const metadata = constructMetadata({
  title: "Technical SEO Notes for Developer Portfolios | Sandesh Dawkhar",
  description:
    "Short notes on technical SEO for developer portfolios, covering server rendering, heading hierarchy, canonical tags, and structured data.",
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
    <Container className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Return href="/" label="home" />

      <article className="space-y-8 max-w-[65ch]">
        <header className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight text-foreground text-balance">
            Technical SEO notes for developer portfolios
          </h1>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed text-pretty">
            A quick reference on the metadata, heading hierarchy, and schema
            setup behind this Next.js portfolio.
          </p>
        </header>

        <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
          Most developer portfolios fail search indexing for mundane reasons:
          client-only rendering, missing canonical URLs, or vague page titles
          like &quot;Home&quot;. Fixing the basics in Next.js App Router takes
          very little code once a shared metadata helper is in place.
        </p>

        <section className="space-y-4" aria-labelledby="faq-heading">
          <h2
            id="faq-heading"
            className="text-sm font-mono uppercase tracking-wider text-muted-foreground"
          >
            Questions and answers
          </h2>
          <div className="space-y-5">
            {FAQ_ITEMS.map((item) => (
              <div key={item.question} className="space-y-1.5">
                <h3 className="text-base font-medium text-foreground text-balance">
                  {item.question}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed text-pretty">
                  {item.answer}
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
