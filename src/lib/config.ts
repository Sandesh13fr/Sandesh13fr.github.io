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

export interface ExperienceItem {
  company: string;
  role: string;
  date: string;
  description: string;
  logo: string;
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
}

export const BANNER_IMAGE = "/images/GurrenLagaan.jpg";

export const RESUME_URL =
  "https://drive.google.com/file/d/1IrbkbVNFIAxupsn9RRMNR2bCzHRqlSUe/view";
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
  },
  {
    company: "Acclivity Automation",
    role: "Automation Developer (Virtual)",
    date: "Aug 2025 - Sep 2025",
    description:
      "Developed multi-channel lead-generation automations with n8n, HubSpot CRM, WhatsApp, and email workflows.",
    logo: "/images/companies/AA.jpg",
  },
    {
    company: "Self Employed",
    role: "Software Engineer",
    date: "June 2024 - Present",
    description:
      "Designed and developed full-stack web applications for clients and personal ventures, managing projects end-to-end from requirement analysis to deployment. Built scalable solutions using modern technologies, optimized performance, and delivered user-focused digital products across diverse domains.",
    logo: "/avatar/avatar.png",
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
  {
    name: "BlockFiles",
    tagline:
      "Decentralized IPFS + Ethereum file storage with tamper-evident ownership and AI-powered document search.",
    url: "https://blockfiles.vercel.app",
    repo: "https://github.com/Sandesh13fr",
    image: "/images/projects/BF.png",
  },
  {
    name: "MOODIFY",
    tagline:
      "AI-based emotion-aware music player using Spotify APIs, OAuth 2.0, and optimized backend performance.",
    url: "https://github.com/Sandesh13fr",
    repo: "https://github.com/Sandesh13fr",
    image: "/images/projects/mate.png",
  },
  {
    name: "OffRamp",
    tagline:
      "OffRamp is an AI-powered platform that helps people transition between diets by suggesting instant, personalized food swaps at the moment they’re deciding what to eat. Instead of rigid meal plans, it focuses on realistic, culturally relevant alternatives that reduce daily decision stress and improve long-term adherence.",
    url: "https://github.com/Sandesh13fr/C4C_OffRamp",
    repo: "https://github.com/Sandesh13fr/C4C_OffRamp",
    image: "/images/projects/OR.png",
  },
  {
    name: "FindXVision",
    tagline:
      "A comprehensive platform to help locate missing persons through community collaboration, advanced search tools, and real-time updates..",
    url: "https://findxvision.vercel.app",
    repo: "https://github.com/Sandesh13fr/FindXVision",
    image: "/images/projects/FXV.png",
  },
  {
    name: "Sandesh13fr Portfolio",
    tagline:
      "Personal portfolio focused on clean UI, performance, and end-to-end engineering showcases.",
    url: "https://sandesh13fr.me",
    repo: "https://github.com/Sandesh13fr/Sandesh13fr.github.io",
    image: "/avatar/avatar.png",
  },
];
