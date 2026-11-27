import { Container } from "@/components/common/Container";
import { Hero } from "@/components/layout/Hero";
import { ActivitySection } from "@/components/integrations/ActivitySection";
import { ExperienceList } from "@/components/sections/ExperienceList";
import { EducationList } from "@/components/sections/EducationList";
import { StackList } from "@/components/sections/StackList";
import { ProjectList } from "@/components/sections/ProjectList";
import { VolunteerList } from "@/components/sections/VolunteerList";
import { GithubActivityCard } from "@/components/integrations/GithubActivityCard";
import { Footer } from "@/components/layout/Footer";

import { constructMetadata } from "@/lib/site-config";

export const metadata = constructMetadata({
  title: "Sandesh Dawkhar - Full-Stack & AI Engineer",
  description:
    "Full-stack and AI engineer building production-ready web platforms, developer tools, document-intelligence systems, and automation workflows.",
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
    sameAs: [
      "https://github.com/Sandesh13fr/",
      "https://linkedin.com/in/Sandesh13fr",
    ],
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
        <StackList />
        <VolunteerList />
        <EducationList />
        <GithubActivityCard />
        <Footer />
      </Container>
    </div>
  );
}
