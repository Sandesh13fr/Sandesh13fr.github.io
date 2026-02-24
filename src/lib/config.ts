import {
  SiDocker,
  SiExpress,
  SiFastapi,
  SiFigma,
  SiGit,
  SiGithub,
  SiJavascript,
  SiLinkedin,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRedis,
  SiTailwindcss,
} from "react-icons/si";
import { PROJECT_DETAILS } from "@/lib/projects";

export interface ExperienceItem {
  company: string;
  role: string;
  date: string;
  description: string;
  logo: string;
  caseStudyPath?: string;
  caseStudyLabel?: string;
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
export const CAL_URL = "https://cal.com/sandesh13fr";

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
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Python", icon: SiPython, color: "#3776AB" },
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "Express.js", icon: SiExpress, color: "#ffffff" },
  { name: "FastAPI", icon: SiFastapi, color: "#009688" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "Redis", icon: SiRedis, color: "#DC382D" },
  { name: "Docker", icon: SiDocker, color: "#2496ED" },
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "Figma", icon: SiFigma, color: "#F24E1E" },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: "AICTE & Edunet Foundation",
    role: "Software and AI Intern (Virtual)",
    date: "Dec 2024 - Aug 2025",
    description:
      "Built AI and full-stack projects across healthcare, sustainability, and fintech with organizations including Microsoft, SAP, Shell, and EY GDS.",
    logo: "/images/companies/EF.png",
    caseStudyPath: "/projects/offramp",
    caseStudyLabel: "See case study: OffRamp",
  },
  {
    company: "Acclivity Automation",
    role: "Automation Developer (Virtual)",
    date: "Aug 2025 - Sep 2025",
    description:
      "Developed multi-channel lead-generation automations with n8n, HubSpot CRM, WhatsApp, and email workflows.",
    logo: "/images/companies/AA.jpg",
    caseStudyPath: "/projects/blockfiles",
    caseStudyLabel: "See case study: BlockFiles",
  },
  {
    company: "Self Employed",
    role: "Software Engineer",
    date: "June 2024 - Present",
    description:
      "Designed and developed full-stack web applications for clients and personal ventures, managing projects end-to-end from requirement analysis to deployment. Built scalable solutions using modern technologies, optimized performance, and delivered user-focused digital products across diverse domains.",
    logo: "/avatar/avatar.png",
    caseStudyPath: "/projects/findxvision",
    caseStudyLabel: "See case study: FindXVision",
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: "University of Mumbai",
    degree: "Bachelor of Science in Information Technology",
    period: "Jun 2023 - May 2026 (CGPA: 8/10)",
    logo: "/images/education/MU.png",
  },
];

export const PROJECTS: ProjectItem[] = [
  ...PROJECT_DETAILS.map((project) => ({
    name: project.name,
    tagline: project.shortDescription,
    url: project.liveUrl,
    repo: project.codeRepository,
    image: project.image,
    imageAlt: project.imageAlt,
    detailPath: `/projects/${project.slug}`,
  })),
];
