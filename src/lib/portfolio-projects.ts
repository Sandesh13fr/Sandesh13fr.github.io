export interface PortfolioProject {
  name: string;
  domain: string;
  description: string;
  stage: string;
  repository?: string;
  logo?: string;
  liveUrl?: string;
  liveLabel?: string;
  detailPath?: string;
  featured?: boolean;
  confidential?: boolean;
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    name: "TCalc",
    domain: "Developer tools",
    description:
      "A local-first VS Code extension and CLI for understanding workspace context and preparing focused repo maps and agent rules.",
    stage: "Open source · VS Code and CLI",
    repository: "https://github.com/Sandesh13fr/TCalc",
    logo: "/images/projects/logos/tcalc.webp",
    liveUrl: "https://tcalc.younix.xyz/",
    liveLabel: "Product site",
    detailPath: "/projects/tcalc",
    featured: true,
  },
  {
    name: "PashuSaarthi",
    domain: "Animal welfare · video AI",
    description:
      "Turns authorized farm footage into timestamped observations and evidence packets for human and veterinary review.",
    stage: "Prototype · Human review required",
    repository: "https://github.com/Sandesh13fr/PashuSaarthi",
    logo: "/images/projects/logos/pashusaarthi-app-icon.webp",
    liveUrl: "https://pashusaarthi.vercel.app/",
    liveLabel: "Prototype",
    detailPath: "/projects/pashusaarthi",
    featured: true,
  },
  {
    name: "LogProof",
    domain: "Observability · data quality",
    description:
      "A local-first log parsing prototype that preserves raw events and makes normalized fields traceable as parser behavior changes.",
    stage: "Local-first prototype",
    repository: "https://github.com/Sandesh13fr/LogProof",
    logo: "/images/projects/logos/logproof.webp",
    liveUrl: "https://logproof.younix.xyz/",
    liveLabel: "Live demo",
    featured: true,
  },
  {
    name: "Saavdhan",
    domain: "Digital safety · overseas jobs",
    description:
      "Checks overseas job offers against cited rules, keeps unknowns visible, and demonstrates a simulated family check-in flow.",
    stage: "Prototype · Synthetic records",
    repository: "https://github.com/Sandesh13fr/saavdhan",
    logo: "/images/projects/logos/saavdhan.svg",
    liveUrl: "https://saavdhan.onrender.com",
    liveLabel: "Demo",
    featured: true,
  },
  {
    name: "Speciesist Bias Benchmark",
    domain: "Responsible AI · evaluation",
    description:
      "A benchmarking framework for studying speciesist bias in large language model responses.",
    stage: "Research and evaluation framework",
    repository: "https://github.com/Sandesh13fr/speciesist-bias-benchmark",
  },
  {
    name: "Vyuh",
    domain: "AI agents · on-chain safeguards",
    description:
      "Explores signed risk mandates and policy checks that constrain proposed trades from AI agents.",
    stage: "Hackathon prototype · Some components are mocks",
    repository: "https://github.com/Sandesh13fr/vyuh",
    logo: "/images/projects/logos/vyuh.svg",
  },
  {
    name: "blockFiles",
    domain: "Web3 · decentralized storage",
    description:
      "A file-sharing application built around React, IPFS, and Ethereum, with local-use and deployment branches in the repository.",
    stage: "Prototype · IPFS and Ethereum",
    repository: "https://github.com/Sandesh13fr/blockFiles",
    logo: "/images/projects/logos/blockfiles.webp",
    liveUrl: "https://blockfiles.vercel.app/",
    liveLabel: "Live demo",
    detailPath: "/projects/blockfiles",
  },
  {
    name: "Sentry",
    domain: "AI agents · strategy simulation",
    description:
      "A deterministic strategy arena that fingerprints replays; optional testnet contracts are unaudited and the project is not for real-money use.",
    stage: "Academic prototype · Unaudited contracts",
    repository: "https://github.com/Sandesh13fr/Sentry",
    logo: "/images/projects/logos/sentry.svg",
  },
  {
    name: "Baymax-AI",
    domain: "Healthcare · conversational AI",
    description:
      "A personal healthcare companion prototype with conversational support and health tracking concepts; it is not a clinical tool.",
    stage: "Concept prototype · Not a clinical tool",
    repository: "https://github.com/Sandesh13fr/Baymax-AI",
  },
  {
    name: "Multi-Class Animal Recognition",
    domain: "Wildlife · computer vision",
    description:
      "A CNN-based animal-image classification project framed around wildlife monitoring and conservation.",
    stage: "Classification prototype · Metrics not stated",
    repository:
      "https://github.com/Sandesh13fr/Multi-Class-Animal-Recognition-for-wildlife-conservation---AI",
  },
  {
    name: "AI_A_C_C",
    domain: "Confidential project",
    description:
      "A private project. Further details are intentionally withheld.",
    stage: "Confidential",
    confidential: true,
  },
  {
    name: "GrindChain",
    domain: "Productivity · task management",
    description:
      "A task-management application with task automation concepts and realtime updates. This repository is a fork; project ownership and individual contributions should be verified before describing them.",
    stage: "Forked repository · Contribution details unverified",
    repository: "https://github.com/Sandesh13fr/GrindChain",
  },
  {
    name: "Scinet Vault BNB",
    domain: "Research · decentralized storage",
    description:
      "A blockchain and decentralized-storage research reproducibility prototype. This repository is a fork; its broad project claims have not been independently validated.",
    stage: "Forked prototype · Claims not independently validated",
    repository: "https://github.com/Sandesh13fr/Scinet_Vault_BNB",
    logo: "/images/projects/logos/scinet-vault.png",
  },
];

export const FEATURED_PROJECTS = PORTFOLIO_PROJECTS.filter(
  (project) => project.featured,
);
