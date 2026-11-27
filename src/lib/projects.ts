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
  liveUrl?: string;
  codeRepository?: string;
  programmingLanguage: string[];
  techStack: string[];
  highlights: string[];
}

export const PROJECT_DETAILS: ProjectDetail[] = [
  {
    slug: "blockfiles",
    name: "blockFiles",
    title: "blockFiles Case Study | IPFS and Ethereum File Sharing",
    shortDescription:
      "A file-sharing prototype built around React, IPFS, and Ethereum with content-addressed storage and on-chain ownership references.",
    description:
      "blockFiles is a prototype file-sharing application that combines IPFS for content-addressed file storage with Ethereum smart contracts for ownership references.",
    targetKeyword: "IPFS Ethereum file storage project",
    h1: "blockFiles: file sharing with IPFS and Ethereum ownership records",
    overview:
      "blockFiles explores how to keep file payloads on IPFS while recording compact ownership references on Ethereum through a clean React web interface.",
    problem:
      "Centralized storage relies on a single provider's logs for provenance, while bare IPFS hashes are awkward to manage without a structured application layer.",
    approach:
      "Pin uploaded files to IPFS to obtain a deterministic CID, then anchor the CID and uploader reference in an Ethereum smart contract.",
    architecture: [
      "React client for file upload and CID inspection.",
      "IPFS pinning and gateway retrieval for content-addressed payloads.",
      "Ethereum smart contract in Solidity for ownership references.",
      "Local-use and deployment branches maintained in the repository.",
    ],
    whatIBuilt: [
      "Browser upload flow that pins files to IPFS and returns CIDs.",
      "Smart contract interactions to register file references on Ethereum.",
      "Interface for browsing uploaded records and opening gateway links.",
      "Separate repository branches for local setup and Vercel deployment.",
    ],
    challengesTradeoffs:
      "On-chain writes add wallet confirmation latency and gas costs, so raw file bytes stay on IPFS while only compact CID references go to the contract.",
    results:
      "Shipped a working IPFS and Ethereum file-sharing prototype with a live web demo and public source repository.",
    image: "/images/projects/BF.png",
    imageAlt: "blockFiles project cover showing IPFS and Ethereum storage",
    liveUrl: "https://blockfiles.vercel.app/",
    codeRepository: "https://github.com/Sandesh13fr/blockFiles",
    programmingLanguage: ["JavaScript", "Solidity"],
    techStack: ["React", "IPFS", "Ethereum", "Solidity", "Node.js"],
    highlights: [
      "Stores file bytes on IPFS using content-addressed CIDs.",
      "Records ownership references through an Ethereum smart contract.",
      "Includes both local development and hosted deployment branches.",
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
    liveUrl: "https://tcalc.younix.xyz/",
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
];

export const PROJECT_SLUGS = PROJECT_DETAILS.map((project) => project.slug);

export function getProjectBySlug(slug: string) {
  return PROJECT_DETAILS.find((project) => project.slug === slug);
}
