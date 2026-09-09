import {
  SiCelery,
  SiDocker,
  SiFastapi,
  SiGithub,
  SiJavascript,
  SiLinkedin,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPnpm,
  SiPostgresql,
  SiPython,
  SiRailway,
  SiReact,
  SiRedis,
  SiSentry,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVitest,
} from "react-icons/si";
import { PROJECT_DETAILS, type ProjectDetail } from "@/lib/projects";

export interface ExperienceItem {
  company: string;
  role: string;
  date: string;
  description: string;
  logo?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  logo: string;
}

export interface ProjectItem {
  name: string;
  tagline: string;
  url: string;
  repo?: string;
  image: string;
  imageAlt?: string;
  detailPath?: string;
}

export const BANNER_IMAGE = "/images/GurrenLagaan.jpg";

export const RESUME_VIEW_URL =
  "https://drive.google.com/file/d/1IrbkbVNFIAxupsn9RRMNR2bCzHRqlSUe/view";
export const RESUME_PDF_URL =
  "https://drive.google.com/uc?export=download&id=1IrbkbVNFIAxupsn9RRMNR2bCzHRqlSUe";
export const RESUME_URL = RESUME_VIEW_URL;
export const DISCORD_LINK = "https://linkedin.com/in/Sandesh13fr";
export const CAL_LINK = "sandesh13fr/30min";

export const SOCIALS = [
  {
    platform: "linkedin",
    url: "https://linkedin.com/in/Sandesh13fr",
    icon: SiLinkedin,
    color: "#0A66C2",
  },
  {
    platform: "github",
    url: "https://github.com/Sandesh13fr",
    icon: SiGithub,
    color: "#ffffff",
  },
];

export const STACK = [
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "FastAPI", icon: SiFastapi, color: "#009688" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Supabase", icon: SiSupabase, color: "#3FCF8E" },
  { name: "Redis", icon: SiRedis, color: "#DC382D" },
  { name: "Celery", icon: SiCelery, color: "#37814A" },
  { name: "LLM / RAG", icon: SiOpenai, color: "#74AA9C" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "pnpm", icon: SiPnpm, color: "#F69220" },
  { name: "Vitest", icon: SiVitest, color: "#6E9F18" },
  { name: "n8n", icon: SiN8N, color: "#EA4B71" },
  { name: "Railway", icon: SiRailway, color: "#A78BFA" },
  { name: "Vercel", icon: SiVercel, color: "#ffffff" },
  { name: "Sentry", icon: SiSentry, color: "#8B5CF6" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "AICTE & Edunet Foundation",
    role: "Software and AI Intern (Virtual)",
    date: "Dec 2024 - Aug 2025",
    description:
      "Built AI and full-stack projects across healthcare, sustainability, and fintech with organizations including Microsoft, SAP, Shell, and EY GDS.",
    logo: "/images/companies/EF.png",
  },
  {
    company: "Acclivity Automation",
    role: "Automation Developer (Virtual)",
    date: "Aug 2025 - Sep 2025",
    description:
      "Built an n8n lead-generation workflow that connected HubSpot, WhatsApp, email, webhooks, follow-ups, and contact status updates.",
    logo: "/images/companies/AA.jpg",
  },
  {
    company: "Open Paws",
    role: "AI Engineering & Development Intern",
    date: "May 2026 - Jul 2026",
    description:
      "Worked on document ingestion, OCR, vector retrieval, LLM integration, asynchronous jobs, production web interfaces, cloud deployment, and observability.",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "University of Mumbai",
    degree: "Bachelor of Science in Information Technology",
    period: "Jun 2023 - May 2026 (CGPA: 9.03/10.0)",
    logo: "/images/education/MU.png",
  },
];

const LANDING_PROJECT_SLUGS: ProjectDetail["slug"][] = [
  "tcalc",
  "pashusaarthi",
  "moodify",
];

export const PROJECTS: ProjectItem[] = PROJECT_DETAILS.filter((project) =>
  LANDING_PROJECT_SLUGS.includes(project.slug)
).map((project) => ({
    name: project.name,
    tagline: project.shortDescription,
    url: project.liveUrl,
    repo: project.codeRepository,
    image: project.image,
    imageAlt: project.imageAlt,
    detailPath:
      project.slug === "moodify" ? `/projects/${project.slug}` : undefined,
  }));
