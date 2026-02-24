import { Container } from "@/components/common/Container";
import { Hero } from "@/components/layout/Hero";
import { ActivitySection } from "@/components/integrations/ActivitySection";
import { ExperienceList } from "@/components/sections/ExperienceList";
import { EducationList } from "@/components/sections/EducationList";
import { StackList } from "@/components/sections/StackList";
import { ProjectList } from "@/components/sections/ProjectList";
import { GithubActivityCard } from "@/components/integrations/GithubActivityCard";
import { Footer } from "@/components/layout/Footer";

import { constructMetadata } from "@/lib/site-config";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "Sandesh Dawkhar \u2013 Software Engineer Portfolio (MERN/FARM)",
  description:
    "Full-stack engineer building scalable web apps with MERN/FARM, FastAPI, PostgreSQL & Docker. View projects, experience, and contact.",
  pathname: "/",
});

export const revalidate = 60;

export default function Home() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Sandesh Dawkhar",
    jobTitle: "Software Engineer",
    url: "https://www.sandesh13fr.me/",
    sameAs: ["https://github.com/Sandesh13fr/", "https://www.linkedin.com/"],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressCountry: "IN",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Sandesh Dawkhar Portfolio",
    url: "https://www.sandesh13fr.me/",
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <Container>
        <Hero />
        <ActivitySection />
        <ExperienceList />
        <ProjectList />
        <section className="mb-16" aria-label="Writing">
          <p className="text-sm text-muted-foreground">
            Writing:{" "}
            <Link
              href="/blog/software-engineer-portfolio-checklist"
              className="text-primary hover:underline underline-offset-4"
            >
              Software Engineer Portfolio Checklist
            </Link>
          </p>
        </section>
        <StackList />
        <EducationList />
        <GithubActivityCard />
        <Footer />
      </Container>
    </div>
  );
}
