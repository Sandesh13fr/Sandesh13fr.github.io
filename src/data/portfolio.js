export const personalInfo = {
  name: "Sandesh P. Dawkhar",
  shortName: "Sandesh",
  title: "Full-Stack Engineer",
  tagline: "I build experiences that feel like magic",
  subtitle: "Crafting digital products at the intersection of design & code",
  location: "Mumbai, India",
  email: "sandeshdawkhar13@gmail.com",
  phone: "+91 8767190886",
  website: "sandesh13fr.me",
  responseTime: "I typically respond within 24 hours",
  bio: [
    "Hey, I'm Sandesh — a full-stack engineer who loves turning complex problems into elegant, intuitive solutions. I started my journey building small web apps and quickly fell in love with the entire process of creating digital experiences from scratch.",
    "Today, I work across the MERN and FARM stacks, building everything from decentralized file storage systems to AI-powered music players. I'm particularly excited about the intersection of AI and web development — finding ways to make applications smarter and more responsive to human needs.",
    "When I'm not coding, I'm probably at a hackathon (finalist in 5 out of 7!), experimenting with new technologies, or designing interfaces that make people go 'wow'. I believe great software should feel like magic — invisible yet powerful."
  ],
  social: {
    github: "https://github.com/Sandesh13fr",
    linkedin: "https://linkedin.com/in/Sandesh13fr",
    email: "mailto:sandeshdawkhar13@gmail.com",
  }
};

export const skills = {
  languages: {
    label: "Languages",
    icon: "⚡",
    items: [
      { name: "JavaScript", level: 90 },
      { name: "Python", level: 85 },
      { name: "Java", level: 70 },
      { name: "C++", level: 65 },
      { name: "SQL", level: 80 },
      { name: "HTML5/CSS3", level: 95 },
    ]
  },
  frameworks: {
    label: "Frameworks & Libraries",
    icon: "🚀",
    items: [
      { name: "React / React Native", level: 90 },
      { name: "Node.js / Express", level: 88 },
      { name: "Next.js", level: 80 },
      { name: "FastAPI", level: 75 },
      { name: "Tailwind CSS", level: 92 },
      { name: "Streamlit", level: 70 },
    ]
  },
  databases: {
    label: "Databases",
    icon: "🗄️",
    items: [
      { name: "MongoDB", level: 88 },
      { name: "PostgreSQL", level: 82 },
      { name: "MySQL", level: 78 },
      { name: "Redis", level: 65 },
      { name: "Supabase", level: 72 },
      { name: "Neo4j", level: 60 },
    ]
  },
  tools: {
    label: "Tools & DevOps",
    icon: "🛠️",
    items: [
      { name: "Git / GitHub", level: 92 },
      { name: "Docker", level: 70 },
      { name: "VS Code", level: 95 },
      { name: "Postman", level: 88 },
      { name: "Figma", level: 75 },
      { name: "n8n Automation", level: 72 },
    ]
  },
  ai: {
    label: "AI & ML",
    icon: "🤖",
    items: [
      { name: "AI Integration", level: 82 },
      { name: "NLP / Sentiment", level: 75 },
      { name: "Deep Learning / CNNs", level: 68 },
      { name: "Prompt Engineering", level: 85 },
      { name: "Automation & Orchestration", level: 78 },
      { name: "ML Deployment", level: 65 },
    ]
  }
};

export const projects = [
  {
    id: "blockfiles",
    title: "BlockFiles",
    subtitle: "Decentralized File Storage System",
    period: "Jul 2025 – Oct 2025",
    description: "A decentralized file storage system built on IPFS and Ethereum with tamper-evident ownership and AI-powered document search.",
    highlights: [
      "Built decentralized IPFS–Ethereum file storage with tamper-evident ownership",
      "Implemented smart contract–based access control for secure, revocable sharing",
      "Integrated AI-powered document search and chat with CID-backed citations",
      "Set up local Web3 dev environment using Hardhat"
    ],
    tech: ["React", "Node.js", "Express.js", "PostgreSQL", "IPFS", "Ethereum", "Hardhat", "Tailwind CSS", "Vite"],
    color: "#7c3aed",
    github: "https://github.com/Sandesh13fr",
    live: null,
  },
  {
    id: "moodify",
    title: "MOODIFY",
    subtitle: "AI-Based Emotion-Aware Music Player",
    period: "Dec 2025 – Jan 2026",
    description: "An emotion-aware music player that uses AI sentiment analysis to match your mood with the perfect Spotify playlist.",
    highlights: [
      "Built emotion-aware music player using Spotify APIs",
      "Implemented JWT-based authentication and Spotify OAuth 2.0",
      "Integrated AI-driven sentiment analysis with rule-based fallbacks",
      "Reduced backend latency by ~30% through API and DB optimization"
    ],
    tech: ["React", "Node.js", "Express.js", "MongoDB", "AI Sentiment", "Spotify API", "Tailwind CSS", "Vite"],
    color: "#06b6d4",
    github: "https://github.com/Sandesh13fr",
    live: null,
  }
];

export const experience = [
  {
    role: "Software & AI Intern (Virtual)",
    company: "Microsoft, SAP, Shell, EY GDS",
    organization: "AICTE & Edunet Foundation",
    period: "Dec 2024 – Aug 2025",
    location: "Mumbai, India",
    highlights: [
      "Delivered AI and full-stack projects across healthcare, sustainability, fintech",
      "Built NLP-based symptom checker and CNN-based animal recognition model",
      "Developed MERN crowdfunding platform with secure authentication and scalable APIs"
    ],
    tech: ["Python", "JavaScript", "React", "Node.js", "Express", "MongoDB", "NLP", "Deep Learning", "CNNs"],
  },
  {
    role: "Automation Developer (Virtual)",
    company: "Acclivity Automation",
    organization: null,
    period: "Aug 2025 – Sep 2025",
    location: "Mumbai, India",
    highlights: [
      "Built LinkedIn lead gen automation using n8n, HubSpot, WhatsApp, email workflows",
      "Automated instant and delayed multi-channel outreach",
      "Improved CRM hygiene via automated contact updates"
    ],
    tech: ["n8n", "HubSpot CRM", "WhatsApp API", "Email Automation", "Webhooks"],
  }
];

export const education = {
  degree: "Bachelor of Science in Information Technology",
  institution: "University of Mumbai",
  period: "June 2023 – May 2026",
  cgpa: "8 / 10",
};

export const achievements = [
  {
    title: "Postman Student Expert",
    description: "Won the Postman Student Expert Challenge",
    icon: "🏆",
  },
  {
    title: "Hackathon Finalist",
    description: "Finalist in 5 out of 7 hackathons participated",
    icon: "🥇",
  },
  {
    title: "Best UI Award",
    description: "Triwizardathon (National Level) — organized by MLSA Microsoft Gurugram",
    icon: "🎨",
  }
];

export const navLinks = [
  { label: "stuffs", href: "#experience" },
  { label: "stack", href: "#stack" },
  { label: "projects", href: "#projects" },
  { label: "contact", href: "#contact" },
];
