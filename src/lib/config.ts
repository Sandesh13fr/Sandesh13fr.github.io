import {
  SiCelery,
  SiDocker,
  SiFastapi,
  SiBnbchain,
  SiEthers,
  SiEthereum,
  SiExpress,
  SiIpfs,
  SiJinja,
  SiGithub,
  SiJavascript,
  SiLeaflet,
  SiMongodb,
  SiLinkedin,
  SiPlotly,
  SiN8N,
  SiNextdotjs,
  SiNodedotjs,
  SiOpenai,
  SiPnpm,
  SiPostgresql,
  SiPython,
  SiPytest,
  SiRailway,
  SiReact,
  SiRedis,
  SiScikitlearn,
  SiSentry,
  SiSocketdotio,
  SiSolidity,
  SiSqlalchemy,
  SiSqlite,
  SiStreamlit,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
  SiWagmi,
} from "react-icons/si";
import { FEATURED_PROJECTS } from "@/lib/portfolio-projects";

export interface ExperienceItem {
  company: string;
  role: string;
  date: string;
  description: string;
  logo?: string;
  companyUrl?: string;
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
  image?: string;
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
    platform: "github",
    label: "GitHub",
    url: "https://github.com/Sandesh13fr",
    icon: SiGithub,
    color: "currentColor",
  },
  {
    platform: "linkedin",
    label: "LinkedIn",
    url: "https://linkedin.com/in/Sandesh13fr",
    icon: SiLinkedin,
    color: "#0A66C2",
  },
];

export const STACK = [
  { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "JavaScript", icon: SiJavascript, color: "#EAB308" },
  { name: "Next.js", icon: SiNextdotjs, color: "currentColor" },
  { name: "React", icon: SiReact, color: "#0891B2" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "FastAPI", icon: SiFastapi, color: "#009688" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Supabase", icon: SiSupabase, color: "#10B981" },
  { name: "Redis", icon: SiRedis, color: "#DC382D" },
  { name: "Celery", icon: SiCelery, color: "#37814A" },
  { name: "LLM / RAG", icon: SiOpenai, color: "#10A37F" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "pnpm", icon: SiPnpm, color: "#F69220" },
  { name: "Vitest", icon: SiVitest, color: "#6E9F18" },
  { name: "n8n", icon: SiN8N, color: "#EA4B71" },
  { name: "Railway", icon: SiRailway, color: "#8B5CF6" },
  { name: "Vercel", icon: SiVercel, color: "currentColor" },
  { name: "Sentry", icon: SiSentry, color: "#8B5CF6" },
];

// Additional technologies verified in the selected project repositories.
// Kept in a disclosure on the homepage so the landing page stays scannable.
export const PROJECT_STACK_ADDITIONS = [
  { name: "VideoDB", color: "#0891B2" },
  { name: "jsPDF", color: "#E5322A" },
  { name: "Tesseract OCR", color: "#366A96" },
  { name: "SQLite", icon: SiSqlite, color: "#0284C7" },
  { name: "OpenRouter", color: "#8B5CF6" },
  { name: "Streamlit", icon: SiStreamlit, color: "#FF4B4B" },
  { name: "scikit-learn", icon: SiScikitlearn, color: "#F7931E" },
  { name: "Groq", color: "#F55036" },
  { name: "Jinja2", icon: SiJinja, color: "#B41717" },
  { name: "SQLAlchemy", icon: SiSqlalchemy, color: "#D71F00" },
  { name: "Plotly", icon: SiPlotly, color: "#6366F1" },
  { name: "React Leaflet", icon: SiLeaflet, color: "#199900" },
  { name: "Solidity", icon: SiSolidity, color: "currentColor" },
  { name: "Foundry", color: "#627EEA" },
  { name: "Hardhat", color: "#EAB308" },
  { name: "Viem / Wagmi", icon: SiWagmi, color: "currentColor" },
  { name: "MCP", color: "#6B7280" },
  { name: "Ponder", color: "#6B7280" },
  { name: "IPFS", icon: SiIpfs, color: "#0891B2" },
  { name: "Ethereum", icon: SiEthereum, color: "#627EEA" },
  { name: "Ethers.js", icon: SiEthers, color: "#4F46E5" },
  { name: "Express.js", icon: SiExpress, color: "currentColor" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "Socket.IO", icon: SiSocketdotio, color: "currentColor" },
  { name: "Vite", icon: SiVite, color: "#646CFF" },
  { name: "BNB Greenfield", icon: SiBnbchain, color: "#F0B90B" },
  { name: "pytest", icon: SiPytest, color: "#0A9EDC" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "Younix",
    role: "Self-employed · Freelance developer",
    date: "2023 – Present",
    description:
      "Independent engineering work through Younix, my freelancing platform.",
    logo: "/images/brands/younix-mark.svg",
    companyUrl: "https://younix.xyz",
  },
  {
    company: "Stealth startup",
    role: "Builder",
    date: "Present",
    description: "Building a startup in stealth.",
    logo: "/images/brands/stealth-startup-mark.jpg",
  },
  {
    company: "Open Source Connect",
    role: "Project Administrator · Part-time",
    date: "Sep 2026 - Nov 2026",
    description:
      "Selected as a Project Admin for OSCI'26, leading and maintaining TCalc, an open-source developer tool with 1,100+ downloads. I manage contributor onboarding, issues, pull requests, releases, and roadmap improvements.",
    logo: "/images/brands/open-source-connect-mark.png",
    companyUrl: "https://www.osconnect.org",
  },
  {
    company: "Open Paws",
    role: "AI Engineering & Development Intern",
    date: "May 2026 - Jul 2026",
    description:
      "Worked on document ingestion, OCR, vector retrieval, LLM integration, asynchronous jobs, production web interfaces, cloud deployment, and observability.",
    logo: "/images/brands/open-paws-mark.jpg",
  },
  {
    company: "Acclivity Automation",
    role: "Automation Developer (Virtual)",
    date: "Aug 2025 - Sep 2025",
    description:
      "Built an n8n lead-generation workflow connecting HubSpot, WhatsApp, email, webhooks, automated follow-ups, and contact status updates.",
    logo: "/images/companies/AA.jpg",
  },
  {
    company: "AICTE & Edunet Foundation",
    role: "Software and AI Intern (Virtual)",
    date: "Dec 2024 - Aug 2025",
    description:
      "Built AI and full-stack projects across healthcare, sustainability, and fintech in programs run with Microsoft, SAP, Shell, and EY GDS.",
    logo: "/images/companies/EF.png",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "University of Mumbai",
    degree: "Bachelor of Science in Information Technology",
    period: "Jun 2023 - May 2026 · CGPA: 9.03/10.0",
    logo: "/images/education/MU.png",
  },
];

export const PROJECTS: ProjectItem[] = FEATURED_PROJECTS.map((project) => ({
  name: project.name,
  tagline: project.description,
  url: project.liveUrl ?? project.repository ?? "#",
  repo: project.repository,
  image: project.logo,
  detailPath: project.detailPath,
}));
