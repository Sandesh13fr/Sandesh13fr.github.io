export interface ProjectDetail {
  slug:
    | "blockfiles"
    | "tcalc"
    | "pashusaarthi"
    | "moodify"
    | "offramp"
    | "findxvision";
  name: string;
  title: string;
  shortDescription: string;
  description: string;
  targetKeyword: string;
  h1: string;
  overview: string;
  problem: string;
  approach: string;
  architecture: string[];
  whatIBuilt: string[];
  challengesTradeoffs: string;
  results: string;
  image: string;
  imageAlt: string;
  liveUrl: string;
  codeRepository?: string;
  programmingLanguage: string[];
  techStack: string[];
  highlights: string[];
}

export const PROJECT_DETAILS: ProjectDetail[] = [
  {
    slug: "blockfiles",
    name: "BlockFiles",
    title: "IPFS Ethereum File Storage Project | BlockFiles",
    shortDescription:
      "Decentralized IPFS + Ethereum file storage with tamper-evident ownership and AI-powered document search.",
    description:
      "BlockFiles is a decentralized file and document workflow that combines IPFS and Ethereum to preserve ownership history, strengthen tamper resistance, and improve discovery with AI-assisted search.",
    targetKeyword: "IPFS Ethereum file storage project",
    h1: "BlockFiles: an IPFS Ethereum file storage project for trusted records",
    overview:
      "BlockFiles is a Web3 document product designed for people who need verifiable ownership and resilient file access without relying on a single cloud vendor.",
    problem:
      "Traditional file systems centralize trust and make it hard to prove file ownership history, especially when multiple users upload and share sensitive documents.",
    approach:
      "I used IPFS for content-addressed storage and Ethereum for ownership metadata so every file reference can be validated and traced across updates.",
    architecture: [
      "React client for upload, file browsing, and search experience.",
      "Node.js API layer for validation, metadata mapping, and auth workflows.",
      "IPFS as decentralized object storage with CID-based retrieval.",
      "Ethereum smart contract to anchor ownership and file provenance.",
    ],
    whatIBuilt: [
      "Secure upload flow that pins files to IPFS and returns stable CIDs.",
      "Contract interactions to register ownership events and history.",
      "Search and retrieval flow that maps metadata to stored CIDs.",
      "Project UI for upload status, ownership visibility, and quick access.",
    ],
    challengesTradeoffs:
      "Blockchain writes introduce latency and gas costs, so I balanced on-chain guarantees with off-chain metadata caching to keep UX responsive.",
    results:
      "Delivered a working decentralized file platform with tamper-evident ownership records and practical search workflows for real document usage.",
    image: "/images/projects/BF.png",
    imageAlt: "BlockFiles project cover - decentralized IPFS and Ethereum storage",
    liveUrl: "https://blockfiles.vercel.app",
    codeRepository: "https://github.com/Sandesh13fr",
    programmingLanguage: ["JavaScript", "Solidity"],
    techStack: ["React", "Node.js", "IPFS", "Ethereum", "Tailwind CSS"],
    highlights: [
      "Uses Ethereum-backed ownership records for tamper-evident file metadata.",
      "Stores document payloads on IPFS to reduce centralized dependency.",
      "Adds AI-assisted search to find relevant content across uploaded documents.",
    ],
  },
  {
    slug: "tcalc",
    name: "TCalc",
    title: "TCalc Case Study | Local Workspace Token Calculator",
    shortDescription:
      "A local-first VS Code extension and CLI for measuring workspace tokens, comparing models, and preparing focused context for coding agents.",
    description:
      "TCalc scans a codebase on the user's machine, explains where the context budget goes, compares models against the task, and produces repo maps and agent rules without uploading source code.",
    targetKeyword: "local workspace token calculator",
    h1: "TCalc: a local workspace token calculator for coding agents",
    overview:
      "I built TCalc after repeatedly guessing whether a repository would fit inside a model's context window. It turns that guess into a local scan that developers can inspect from VS Code or the command line.",
    problem:
      "Repository size alone says little about useful context. Generated files, vendored code, test fixtures, and a few unusually large files can consume a session before the agent reaches the code that matters.",
    approach:
      "TCalc respects workspace ignore rules, estimates tokens by file, folder, and language, then compares that scan with the selected task and model catalog. The same scan can produce a budgeted repo map, an agent rules file, or a report.",
    architecture: [
      "A pnpm workspace separates scanning, token estimation, model catalogs, recommendation, repo maps, agent rules, and reports.",
      "A Commander-based CLI exposes repeatable scan, recommend, repo-map, and rules commands.",
      "The VS Code extension provides a guided quick start and a visual dashboard inside the editor.",
      "An experimental stdio MCP server exposes the same local capabilities to compatible coding agents.",
    ],
    whatIBuilt: [
      "Workspace scanning with ignore handling and token estimates by path and language.",
      "Goal-aware model comparison with context fit and estimated session cost.",
      "Budgeted repository maps and agent instruction files for multiple coding tools.",
      "VS Code packaging, CLI distribution, CI checks, tests, and no-telemetry verification.",
    ],
    challengesTradeoffs:
      "Token counts and model pricing change over time, so TCalc keeps model data separate from the scanner and labels recommendations as estimates. Local-only processing also means the tool has to stay useful without sending code to a hosted analysis service.",
    results:
      "TCalc shipped as an open-source VS Code extension and CLI with installable packages, automated checks, and an experimental MCP integration. Developers can inspect context pressure before starting an AI coding session.",
    image: "/images/projects/tcalc.png",
    imageAlt: "TCalc logo on a dark background",
    liveUrl: "https://tcalc-one.vercel.app/",
    codeRepository: "https://github.com/Sandesh13fr/TCalc",
    programmingLanguage: ["TypeScript"],
    techStack: [
      "TypeScript",
      "Node.js",
      "pnpm",
      "Vitest",
      "VS Code API",
      "Commander.js",
    ],
    highlights: [
      "Analyzes source locally with no telemetry, cloud processing, or source upload.",
      "Connects token estimates to model fit, cost, and the developer's current goal.",
      "Produces repo maps and agent rules that fit a chosen context budget.",
    ],
  },
  {
    slug: "pashusaarthi",
    name: "PashuSaarthi",
    title: "PashuSaarthi Case Study | Animal Welfare Video Evidence",
    shortDescription:
      "A VideoDB-powered workflow that turns authorized farm footage into timestamped observation packets for human and veterinary review.",
    description:
      "PashuSaarthi helps farm and facility operators search authorized CCTV footage, collect relevant clips, and prepare reviewable animal-welfare evidence without making medical claims.",
    targetKeyword: "animal welfare video evidence platform",
    h1: "PashuSaarthi: animal welfare video evidence for human review",
    overview:
      "PashuSaarthi was built for a simple but time-consuming job: finding a few useful moments inside hours of farm footage. It turns those moments into an observation packet that a person or veterinarian can review.",
    problem:
      "Manual footage review is slow and inconsistent. Operators need a way to search for visible behavior, preserve the timestamp and source clip, and hand over evidence without treating an AI response as a diagnosis.",
    approach:
      "The application sends authorized video through VideoDB for upload, scene indexing, semantic search, evidence clips, transcript generation, and grounded chat. Users select results, add context and uncertainty notes, review the packet, and export a PDF handoff.",
    architecture: [
      "Next.js App Router pages cover the workspace, search and evidence, and observation packet review.",
      "Server routes wrap VideoDB upload, indexing, search, streaming, transcript, and generateText calls.",
      "A local JSON store keeps video records and observation packets for the prototype.",
      "jsPDF creates the review handoff, while Vercel hosts the application.",
    ],
    whatIBuilt: [
      "Video upload and URL ingestion with indexing status and stored VideoDB identifiers.",
      "Natural-language scene search with timestamped results and evidence playback.",
      "Grounded follow-up chat that carries prior conversation context.",
      "Editable observation packets with provenance, review status, uncertainty notes, and PDF export.",
    ],
    challengesTradeoffs:
      "Search results can suggest where to look, but visual footage cannot establish a cause or diagnosis. The interface keeps the source clip, timestamp, uncertainty, and human review status visible so users can check the evidence themselves.",
    results:
      "The prototype completed the upload-to-review workflow and was selected as one of ten finalists in VideoDB's Unlock the Footage hackathon. Its scope stays narrow: evidence preparation for human and veterinary review.",
    image: "/images/projects/pashusaarthi.png",
    imageAlt: "PashuSaarthi hexagon and orbit logo",
    liveUrl: "https://pashusaarthi.vercel.app/",
    codeRepository: "https://github.com/Sandesh13fr/PashuSaarthi",
    programmingLanguage: ["TypeScript"],
    techStack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "VideoDB SDK",
      "jsPDF",
      "Vercel",
    ],
    highlights: [
      "Turns footage into timestamped evidence instead of unsupported conclusions.",
      "Keeps provenance, uncertainty, and review status attached to each observation.",
      "Supports search, grounded chat, packet review, and a PDF handoff.",
    ],
  },
  {
    slug: "moodify",
    name: "Moodify",
    title: "Spotify API Emotion Music App | Moodify",
    shortDescription:
      "AI-based emotion-aware music player using Spotify APIs, OAuth 2.0, and optimized backend performance.",
    description:
      "Moodify is an emotion-aware music application that maps user mood to Spotify-powered recommendations, combining secure OAuth and optimized APIs for responsive listening experiences.",
    targetKeyword: "Spotify API emotion music app",
    h1: "Moodify: a Spotify API emotion music app for mood-driven listening",
    overview:
      "Moodify helps users discover songs based on emotional context by combining mood input signals with personalized Spotify recommendation flows.",
    problem:
      "Most music apps optimize for genre and popularity, but they do not adapt quickly to how users feel in a specific moment.",
    approach:
      "I designed a mood-to-music pipeline that translates user emotion states into recommendation parameters sent through Spotify APIs.",
    architecture: [
      "React frontend for mood selection, playback controls, and session state.",
      "Node.js service to handle OAuth 2.0 token lifecycle and API orchestration.",
      "Spotify Web API integration for recommendations and playback metadata.",
      "Optional ML/mood mapping layer to convert emotions to music features.",
    ],
    whatIBuilt: [
      "Spotify OAuth login and refresh token handling.",
      "Mood selector UI with recommendation trigger flow.",
      "Playlist and track recommendation endpoints with fallback logic.",
      "Performance tuning for lower API response latency.",
    ],
    challengesTradeoffs:
      "Spotify rate limits and token expiration required robust retry/token refresh logic, and mood mapping accuracy needed practical heuristics over perfect ML precision.",
    results:
      "Built a production-style emotion-aware recommendation experience that is fast, stable, and personalized for daily listening.",
    image: "/images/projects/mate.png",
    imageAlt: "Moodify project cover - emotion-aware Spotify music app",
    liveUrl: "https://github.com/Sandesh13fr",
    codeRepository: "https://github.com/Sandesh13fr",
    programmingLanguage: ["JavaScript", "Python"],
    techStack: ["React", "Node.js", "Spotify API", "OAuth 2.0"],
    highlights: [
      "Connects mood detection signals with Spotify recommendation flows.",
      "Implements OAuth 2.0 for secure account linking and scoped playback access.",
      "Improves backend response times for smoother playlist interactions.",
    ],
  },
  {
    slug: "offramp",
    name: "OffRamp",
    title: "AI Food Swap App | OffRamp",
    shortDescription:
      "AI-powered platform that suggests personalized food swaps for practical and sustainable diet transitions.",
    description:
      "OffRamp helps people transition between diets with practical AI-generated swaps in real time, focusing on realistic alternatives instead of rigid meal plans.",
    targetKeyword: "AI food swap app",
    h1: "OffRamp: an AI food swap app for sustainable diet transitions",
    overview:
      "OffRamp is a behavior-first nutrition product that gives realistic food substitutions so users can improve diet quality without strict meal plans.",
    problem:
      "People abandon diet goals when food decisions are complex or culturally mismatched, especially during daily high-friction meal choices.",
    approach:
      "I built an AI recommendation workflow that suggests immediate, context-aware food swaps based on user preference and diet goals.",
    architecture: [
      "React interface for meal context input and swap recommendations.",
      "FastAPI backend for recommendation inference and response scoring.",
      "PostgreSQL for user preferences, nutrition mapping, and feedback loops.",
      "Containerized deployment pipeline using Docker for portability.",
    ],
    whatIBuilt: [
      "User flow for entering current food intent and target constraints.",
      "Recommendation engine endpoint returning instant swap alternatives.",
      "Preference persistence and feedback capture for better suggestions.",
      "Core UI for suggestion cards and decision support at meal time.",
    ],
    challengesTradeoffs:
      "Balancing nutritional quality with cultural relevance required weighted ranking logic, where user adoption mattered as much as theoretical diet optimality.",
    results:
      "Delivered a usable AI diet assistant prototype that reduces decision fatigue and supports long-term adherence through practical swaps.",
    image: "/images/projects/OR.png",
    imageAlt: "OffRamp project cover - AI-powered food swap recommendations",
    liveUrl: "https://github.com/Sandesh13fr/C4C_OffRamp",
    codeRepository: "https://github.com/Sandesh13fr/C4C_OffRamp",
    programmingLanguage: ["Python", "JavaScript"],
    techStack: ["FastAPI", "React", "PostgreSQL", "Docker"],
    highlights: [
      "Generates personalized food swap suggestions at decision time.",
      "Supports culturally relevant substitutions to improve long-term adherence.",
      "Prioritizes practical behavior change over strict one-size-fits-all plans.",
    ],
  },
  {
    slug: "findxvision",
    name: "FindXVision",
    title: "Missing Person Platform | FindXVision",
    shortDescription:
      "Community-driven missing person platform with searchable records and real-time case status updates.",
    description:
      "FindXVision is a community platform to help locate missing persons by combining accessible reporting, smart discovery workflows, and real-time updates.",
    targetKeyword: "missing person platform",
    h1: "FindXVision: a missing person platform powered by community action",
    overview:
      "FindXVision is a public-interest platform that helps families and volunteers share, track, and discover missing-person cases faster.",
    problem:
      "Case details are often fragmented across channels, making updates inconsistent and reducing the chance of timely community response.",
    approach:
      "I implemented a centralized case workflow with structured records, search tools, and update channels so communities can collaborate effectively.",
    architecture: [
      "React web frontend for reporting, search, and case detail views.",
      "Node.js/Express API for case CRUD workflows and moderation logic.",
      "MongoDB data layer for flexible case profile and update schemas.",
      "Deployment setup for reliable public access and fast indexing.",
    ],
    whatIBuilt: [
      "Missing-person reporting flow with normalized profile fields.",
      "Search and filter experience for case discovery and prioritization.",
      "Case update timeline for real-time status communication.",
      "Community-facing interface designed for accessibility and speed.",
    ],
    challengesTradeoffs:
      "Data quality and moderation safety required guardrails so urgent information stays actionable while reducing noise and false reports.",
    results:
      "Shipped a community-ready platform that improves visibility of missing-person cases and supports coordinated follow-up updates.",
    image: "/images/projects/FXV.png",
    imageAlt: "FindXVision project cover - missing person community platform",
    liveUrl: "https://findxvision.vercel.app",
    codeRepository: "https://github.com/Sandesh13fr/FindXVision",
    programmingLanguage: ["JavaScript"],
    techStack: ["React", "Node.js", "Express", "MongoDB"],
    highlights: [
      "Enables structured missing-person reporting and collaborative updates.",
      "Provides searchable profiles to improve discoverability across cases.",
      "Supports real-time status tracking to keep families and volunteers informed.",
    ],
  },
];

export const PROJECT_SLUGS = PROJECT_DETAILS.map((project) => project.slug);

export function getProjectBySlug(slug: string) {
  return PROJECT_DETAILS.find((project) => project.slug === slug);
}
