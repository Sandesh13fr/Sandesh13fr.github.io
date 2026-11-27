export interface LongTailProjectContent {
  slug:
    | "blockfiles"
    | "tcalc"
    | "pashusaarthi"
    | "moodify"
    | "offramp"
    | "findxvision";
  name: string;
  metadataTitle: string;
  metadataDescription: string;
  canonicalPath: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  targetKeyword: string;
  keywords: string[];
  programmingLanguage: string[];
  codeRepository?: string;
  liveUrl?: string;
  techTags: string[];
  overview: string[];
  problem: string[];
  approach: string[];
  architectureIntro: string[];
  architectureBullets: string[];
  whatIBuiltIntro: string[];
  whatIBuiltBullets: string[];
  challengesTradeoffs: string[];
  results: string[];
  techStackDetails: string[];
  linksDetails: string[];
}

export const LONG_TAIL_PROJECTS: Record<
  LongTailProjectContent["slug"],
  LongTailProjectContent
> = {
  blockfiles: {
    slug: "blockfiles",
    name: "blockFiles",
    metadataTitle: "blockFiles Case Study | IPFS and Ethereum File Sharing",
    metadataDescription:
      "Case study of blockFiles, a prototype file-sharing application built with React, IPFS, and Ethereum.",
    canonicalPath: "/projects/blockfiles",
    h1: "blockFiles: file sharing with IPFS and Ethereum ownership records",
    intro:
      "blockFiles is a prototype file-sharing application I built around React, IPFS, and Ethereum. I wanted to see what it takes to store file bytes on content-addressed storage while keeping ownership and sharing references anchored to a smart contract, without losing a normal browser upload flow.",
    image: "/images/projects/BF.png",
    imageAlt: "blockFiles project cover showing decentralized IPFS and Ethereum storage",
    targetKeyword: "IPFS Ethereum file storage project",
    keywords: [
      "IPFS Ethereum file storage project",
      "decentralized document storage",
      "Ethereum smart contract metadata",
      "CID based file management",
      "web3 file provenance",
    ],
    programmingLanguage: ["JavaScript", "Solidity"],
    codeRepository: "https://github.com/Sandesh13fr/blockFiles",
    liveUrl: "https://blockfiles.vercel.app/",
    techTags: [
      "React",
      "IPFS",
      "Ethereum",
      "Solidity",
      "Ethers.js",
      "Node.js",
      "Express.js",
      "Vercel",
    ],
    overview: [
      "In blockFiles, the file payload and its ownership record live in separate places on purpose. Uploaded files are pinned to IPFS and addressed by their content hash (CID), while the smart contract records who uploaded the file and which CID belongs to that record.",
      "The repository includes branches for local development and hosted deployment so the prototype can be tested either against a local environment or through the deployed web interface.",
    ],
    problem: [
      "Standard cloud uploads are simple to use, but once a file is copied or moved across accounts, you are trusting a single server's database to say which copy came first. On the other hand, raw IPFS links give you content addressing by hash, yet leave users with bare CIDs that are awkward to organize or browse.",
      "I wanted a prototype that bridged both: keep the CID guarantee from IPFS, attach a readable record to an Ethereum address, and let a user upload and retrieve files from a familiar web screen.",
    ],
    approach: [
      "Files go to IPFS first so the expensive payload stays off-chain. Once IPFS returns a CID, the application writes the compact reference and metadata to the Ethereum contract.",
      "Keeping the raw file off-chain avoids prohibitive gas costs while still letting anyone verify that a retrieved file matches the exact CID recorded by the contract.",
    ],
    architectureIntro: [
      "The prototype connects a React frontend to IPFS storage and an Ethereum smart contract, with separate branches in the repository configured for local testing and web deployment.",
    ],
    architectureBullets: [
      "React web interface for selecting files, viewing CIDs, and browsing uploaded records.",
      "IPFS integration for pinning file content and resolving CIDs through gateways.",
      "Solidity smart contract on Ethereum for associating file CIDs with uploader addresses.",
      "Ethers.js wallet interactions for signing and reading contract state.",
      "Repository branches separated for local environment setup and Vercel deployment.",
    ],
    whatIBuiltIntro: [
      "I focused on the end-to-end flow from selecting a file in the browser to seeing its pinned CID and contract record come back cleanly.",
    ],
    whatIBuiltBullets: [
      "Browser upload flow that pins files to IPFS and surfaces the resulting CID.",
      "Smart contract calls to register uploaded file references against the user's wallet.",
      "File list view for inspecting stored CIDs and opening files through IPFS gateways.",
      "Local-use and deployment branch configurations in the public repository.",
    ],
    challengesTradeoffs: [
      "Waiting on wallet signatures and block confirmations is much slower than a normal HTTP POST. The UI has to separate the IPFS upload step from the contract transaction step so the user knows which part is still in flight.",
      "Public blockchain state and public IPFS gateways are also transparent by default. A prototype like this works for public or pre-encrypted files, whereas private documents require client-side encryption before pinning.",
    ],
    results: [
      "blockFiles shipped as a working prototype with a live demo on Vercel and public source code on GitHub. It gave me hands-on practice with content-addressed storage, wallet flows, and the boundary between off-chain data and on-chain state.",
    ],
    techStackDetails: [
      "The prototype is built with React, JavaScript, Solidity, Ethers.js, IPFS, and Node.js/Express utilities, with the web demo deployed on Vercel.",
    ],
    linksDetails: [
      "You can try the live prototype or inspect the local and deployment branches directly in the GitHub repository.",
    ],
  },
  moodify: {
    slug: "moodify",
    name: "Moodify",
    metadataTitle: "Moodify Case Study | Spotify API Emotion Music App",
    metadataDescription:
      "Technical breakdown of Moodify, a Spotify API emotion music app with OAuth architecture and recommendation logic.",
    canonicalPath: "/projects/moodify",
    h1: "Moodify: a Spotify API emotion music app",
    intro:
      "Moodify connects user-selected mood states to Spotify track recommendations through OAuth 2.0 and the Spotify Web API.",
    image: "/images/projects/mate.png",
    imageAlt: "Moodify project cover showing emotion-aware Spotify music app",
    targetKeyword: "Spotify API emotion music app",
    keywords: [
      "Spotify API emotion music app",
      "Spotify OAuth recommendation app",
      "mood based playlist generator",
    ],
    programmingLanguage: ["TypeScript", "JavaScript", "Python"],
    codeRepository: "https://github.com/Sandesh13fr/Moodify",
    techTags: ["React", "Next.js", "Node.js", "Spotify Web API", "OAuth 2.0"],
    overview: [
      "Moodify maps mood selections to Spotify audio feature targets and returns playable track recommendations.",
    ],
    problem: [
      "Default recommendation feeds lean heavily on long-term history rather than what a listener wants in the current moment.",
    ],
    approach: [
      "Translate mood inputs into valence, energy, and tempo ranges while managing Spotify OAuth tokens on the server.",
    ],
    architectureIntro: [
      "The app separates client mood controls from server-side OAuth token exchange and Spotify API calls.",
    ],
    architectureBullets: [
      "React and Next.js interface for mood selection and track lists.",
      "Node.js API handlers for Spotify OAuth 2.0 and token refresh.",
      "Spotify Web API integration for track recommendations.",
    ],
    whatIBuiltIntro: [
      "I built the OAuth login lifecycle and the mood-to-recommendation query flow.",
    ],
    whatIBuiltBullets: [
      "OAuth 2.0 authorization code flow with token refresh.",
      "Mood selector mapped to Spotify recommendation parameters.",
      "Fallback handling when recommendation seeds return sparse results.",
    ],
    challengesTradeoffs: [
      "Access tokens expire quickly, so keeping sessions smooth meant handling token refreshes and rate limits cleanly on the server.",
    ],
    results: [
      "Delivered a working mood-based Spotify recommendation prototype.",
    ],
    techStackDetails: [
      "Built with React, Next.js, Node.js, and the Spotify Web API.",
    ],
    linksDetails: [
      "See the GitHub repository for the OAuth and recommendation implementation.",
    ],
  },
  offramp: {
    slug: "offramp",
    name: "OffRamp",
    metadataTitle: "OffRamp Case Study | AI Food Swap App",
    metadataDescription:
      "Case study for OffRamp, an AI food swap prototype built with FastAPI, React, and PostgreSQL.",
    canonicalPath: "/projects/offramp",
    h1: "OffRamp: practical food swap suggestions",
    intro:
      "OffRamp suggests realistic meal substitutions based on what someone is already planning to eat rather than prescribing rigid meal plans.",
    image: "/images/projects/OR.png",
    imageAlt: "OffRamp project cover showing food swap recommendations",
    targetKeyword: "AI food swap app",
    keywords: [
      "AI food swap app",
      "nutrition recommendation engine",
      "FastAPI food recommendation project",
    ],
    programmingLanguage: ["Python", "TypeScript", "SQL"],
    codeRepository: "https://github.com/Sandesh13fr/C4C_OffRamp",
    techTags: ["FastAPI", "React", "PostgreSQL", "Docker"],
    overview: [
      "OffRamp takes a user's current meal choice and dietary preferences and returns lower-friction alternatives with short explanations.",
    ],
    problem: [
      "Strict diet plans often fail at meal time when the suggested food is unfamiliar, expensive, or hard to prepare.",
    ],
    approach: [
      "Score candidate swaps by both nutritional improvement and familiarity so suggestions stay practical.",
    ],
    architectureIntro: [
      "FastAPI serves recommendation endpoints backed by PostgreSQL, with a React client for quick meal lookups.",
    ],
    architectureBullets: [
      "React frontend for meal input and ranked swap cards.",
      "FastAPI service for candidate ranking and rationale strings.",
      "PostgreSQL tables for food mappings and user preferences.",
    ],
    whatIBuiltIntro: [
      "I built the food normalization scripts, ranking endpoint, and suggestion UI.",
    ],
    whatIBuiltBullets: [
      "Input flow for current food choice and dietary constraints.",
      "FastAPI ranking endpoint with short explanation strings.",
      "Food alias and portion normalization helpers.",
    ],
    challengesTradeoffs: [
      "Balancing nutritional score against cultural familiarity required tuning weights so the engine did not suggest unrealistic replacements.",
    ],
    results: [
      "Shipped a functional prototype for quick, low-friction food swap lookups.",
    ],
    techStackDetails: [
      "Built with FastAPI, Python, React, PostgreSQL, and Docker.",
    ],
    linksDetails: [
      "See the GitHub repository for the FastAPI ranking logic and schema.",
    ],
  },
  findxvision: {
    slug: "findxvision",
    name: "FindXVision",
    metadataTitle: "FindXVision Case Study | Missing Person Platform",
    metadataDescription:
      "Technical case study of FindXVision, a community missing-person reporting prototype.",
    canonicalPath: "/projects/findxvision",
    h1: "FindXVision: structured missing-person case reporting",
    intro:
      "FindXVision organizes missing-person reports into searchable case profiles and chronological status timelines.",
    image: "/images/projects/FXV.png",
    imageAlt: "FindXVision project cover showing community reporting platform",
    targetKeyword: "missing person platform",
    keywords: [
      "missing person platform",
      "community case reporting app",
      "searchable missing person records",
    ],
    programmingLanguage: ["TypeScript", "JavaScript"],
    codeRepository: "https://github.com/Sandesh13fr/FindXVision",
    liveUrl: "https://findxvision.vercel.app",
    techTags: ["React", "Next.js", "Node.js", "Express", "MongoDB"],
    overview: [
      "FindXVision collects key case details in a consistent format so families and volunteers can search and follow updates in one place.",
    ],
    problem: [
      "Urgent case updates spread across chat forwards and social posts quickly lose context or go stale.",
    ],
    approach: [
      "Use structured intake fields and an append-only timeline so viewers can see the latest verified status alongside earlier updates.",
    ],
    architectureIntro: [
      "A React and Next.js frontend talks to a Node.js and Express API backed by MongoDB.",
    ],
    architectureBullets: [
      "React and Next.js UI for case intake, search filters, and timeline views.",
      "Node.js and Express endpoints for case creation and status updates.",
      "MongoDB collections for case records and chronological events.",
    ],
    whatIBuiltIntro: [
      "I built the report intake form, filtered search view, and case timeline pages.",
    ],
    whatIBuiltBullets: [
      "Structured report submission with location, identity, and contact fields.",
      "Chronological timeline for case updates.",
      "Search and filter controls by location and status.",
    ],
    challengesTradeoffs: [
      "Open reporting needs low friction during emergencies, yet still requires basic field validation to keep records searchable.",
    ],
    results: [
      "Delivered a working community reporting prototype deployed on Vercel.",
    ],
    techStackDetails: [
      "Built with React, Next.js, Node.js, Express, and MongoDB.",
    ],
    linksDetails: [
      "Check the repository and live deployment for implementation details.",
    ],
  },
  tcalc: {
    slug: "tcalc",
    name: "TCalc",
    metadataTitle: "TCalc Case Study | Local Workspace Token Calculator",
    metadataDescription:
      "How I built TCalc, a local-first VS Code extension and CLI for workspace token analysis, model comparison, repo maps, and agent rules.",
    canonicalPath: "/projects/tcalc",
    h1: "TCalc: know what your coding agent can fit before the session starts",
    intro:
      "I built TCalc because I kept hitting the same problem: I could see how many files were in a repository, but I could not tell what that meant for an AI coding session. TCalc scans the workspace locally, shows where the token budget goes, compares models against the task, and prepares a smaller map of what the agent should read first.",
    image: "/images/projects/tcalc.png",
    imageAlt: "TCalc logo on a dark background",
    targetKeyword: "local workspace token calculator",
    keywords: [
      "local workspace token calculator",
      "VS Code token calculator",
      "coding agent context tool",
      "repository token analysis",
      "AI model comparison CLI",
    ],
    programmingLanguage: ["TypeScript"],
    codeRepository: "https://github.com/Sandesh13fr/TCalc",
    liveUrl: "https://tcalc.younix.xyz/",
    techTags: [
      "TypeScript",
      "Node.js",
      "pnpm",
      "Vitest",
      "VS Code API",
      "Commander.js",
      "MCP",
    ],
    overview: [
      "TCalc is a local-first tool for developers who use coding agents on real repositories. It measures estimated tokens by file, folder, and language, then connects those numbers to context fit and estimated session cost. The scan can also produce a budgeted repo map, an agent rules file, or a Markdown and JSON report.",
      "The project ships as both a VS Code extension and a CLI. An experimental stdio MCP server exposes the same scan, recommendation, repo-map, rules, and report capabilities to compatible clients. Source code stays on the user's machine, and the repository runs a check in CI to enforce the no-telemetry requirement.",
    ],
    problem: [
      "File count is a poor proxy for context size. A repository might hold generated output, vendored code, fixtures, or two huge files that eat most of a model's context window. You usually find that out only after a session has started and the agent has already loaded the wrong material.",
      "Picking a model is a second guess. You don't always need the largest frontier model, but dropping to a smaller one without measuring the workspace leads to silent truncation or repeated re-reads. TCalc puts both numbers in front of you before the session begins.",
    ],
    approach: [
      "The scanner respects workspace ignore rules and classifies files before estimating tokens. Model metadata lives in a separate catalog package from the scanner so pricing and context windows can update without touching the core engine. Recommendations score models against both the workspace scan and the user's stated task instead of declaring one model best for everything.",
      "The output is built to be fed straight into your workflow. You can set a token cap for a repo map, generate instruction files for Claude Code, Cursor, or Codex, or scaffold a local MCP config from the CLI.",
    ],
    architectureIntro: [
      "TCalc is organized as a pnpm monorepo so the scanning core stays decoupled from any single editor UI. Shared packages back the CLI, the VS Code extension, the web dashboard, and the experimental stdio MCP server.",
    ],
    architectureBullets: [
      "Core package for shared types, configuration, and constants.",
      "Scanner and tokenizer packages for file discovery, ignore rules, classification, and token estimates.",
      "Model catalog and recommender packages for context fit, task scoring, and cost estimates.",
      "Repo-map, agent-rules, and report packages for structured output generation.",
      "Commander-based CLI and VS Code extension built on top of the same local engine.",
      "Experimental stdio MCP server with zero hosted transport.",
    ],
    whatIBuiltIntro: [
      "I started with the CLI path: scan a directory, spot the heaviest folders, and compare model fit. Once that felt solid, I built the VS Code extension and dashboard so developers could run the exact same check inside their open workspace without memorizing flags.",
    ],
    whatIBuiltBullets: [
      "Workspace scans reporting included and excluded files, warnings, and token-heavy paths.",
      "Task-aware model recommendations with context-window fit and estimated cost.",
      "Budgeted repo maps and generated agent rule files.",
      "Markdown and JSON report exports for code review or CI scripts.",
      "VSIX packaging and release workflows for the VS Code Marketplace and Open VSX.",
      "Vitest test suites, smoke checks, and an automated no-telemetry verification gate.",
    ],
    challengesTradeoffs: [
      "Token counts are always estimates because tokenizers differ across model families. TCalc labels that uncertainty explicitly and keeps provider specs in transparent catalogs rather than hiding them behind an opaque score.",
      "Running everything locally protects private codebases, which rules out offloading scans to a cloud server. The scanner, report builder, and MCP server all have to stay fast on a developer's laptop.",
    ],
    results: [
      "TCalc shipped as an open-source VS Code extension and CLI with published packages, documentation, automated test coverage, and repeatable release checks. I use it to inspect context pressure and trim repo maps before kicking off coding agent sessions.",
    ],
    techStackDetails: [
      "Written in TypeScript on Node.js, managed as a pnpm monorepo, and tested with Vitest. Commander powers the CLI, the VS Code API drives the editor extension and dashboard, and Next.js powers the documentation site.",
    ],
    linksDetails: [
      "The product site covers installation and quick-start examples. The GitHub repository holds all workspace packages, CLI source, extension code, MCP docs, and test suites.",
    ],
  },
  pashusaarthi: {
    slug: "pashusaarthi",
    name: "PashuSaarthi",
    metadataTitle: "PashuSaarthi Case Study | Animal Welfare Video Evidence",
    metadataDescription:
      "How PashuSaarthi turns authorized farm footage into timestamped observation packets for human and veterinary review with VideoDB.",
    canonicalPath: "/projects/pashusaarthi",
    h1: "PashuSaarthi: turning farm footage into reviewable welfare evidence",
    intro:
      "PashuSaarthi helps operators find welfare-relevant moments inside hours of authorized farm footage and package them for human review. It uses VideoDB to index video, search scenes in plain language, keep timestamps and source clips attached, and export an editable observation packet. It does not diagnose animals or offer medical advice.",
    image: "/images/projects/pashusaarthi.png",
    imageAlt: "PashuSaarthi hexagon and orbit logo",
    targetKeyword: "animal welfare video evidence platform",
    keywords: [
      "animal welfare video evidence platform",
      "farm CCTV semantic search",
      "VideoDB animal welfare project",
      "veterinary evidence handoff",
      "timestamped observation packet",
    ],
    programmingLanguage: ["TypeScript"],
    codeRepository: "https://github.com/Sandesh13fr/PashuSaarthi",
    liveUrl: "https://pashusaarthi.vercel.app/",
    techTags: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "VideoDB SDK",
      "jsPDF",
      "Vercel",
    ],
    overview: [
      "Farm and shelter staff can spend hours scrubbing through CCTV to find a few minutes of footage that need a veterinarian's eyes. PashuSaarthi narrows that loop into timestamped search hits, playable evidence clips, and a structured observation packet that a person verifies before sharing.",
      "The prototype centers on three views: a workspace for video upload and indexing, a search and clip-review screen, and the packet editor. Every packet keeps the source clip, observed behavior, operator context, uncertainty notes, and human review status together.",
    ],
    problem: [
      "Scrubbing video by hand is slow, and handwritten notes easily get separated from the clip that prompted them. At the same time, an AI search hit without a timestamp or playable source clip is impossible to audit. Staff need a fast way back to the raw video before deciding whether an observation needs escalation.",
      "Language boundaries matter here too. A vision or search model can point to a timestamp where an animal appears to limp or isolate itself, but video alone cannot establish a clinical cause. That boundary has to stay visible across search results, follow-up chat, packet editing, and PDF export.",
    ],
    approach: [
      "VideoDB handles video ingestion, scene indexing, semantic search, clip streaming, transcripts, and grounded text generation. PashuSaarthi wraps those primitives in a tight review workflow: search in plain language, watch the returned segment, select relevant clips, add context and uncertainty notes, and assemble a packet.",
      "Human review is built into the data schema rather than bolted on as a footer disclaimer. Labels stick to observable behavior, uncertainty fields remain editable, provenance stays linked to the clip, and each packet tracks its verification status.",
    ],
    architectureIntro: [
      "The prototype is a Next.js App Router application with server routes wrapping the VideoDB Node.js SDK. A local JSON store holds video and packet records so the hackathon prototype stays self-contained and easy to inspect.",
    ],
    architectureBullets: [
      "Workspace view for file or URL ingestion and indexing progress.",
      "Search view for natural-language queries, timestamped hits, and clip playback.",
      "Grounded assistant route for follow-up questions tied to indexed scenes.",
      "Packet editor and routes for provenance, uncertainty notes, review status, and handoff.",
      "jsPDF generator for exporting portable observation packets.",
      "Vercel deployment with a seeded demo mode when live VideoDB credentials are absent.",
    ],
    whatIBuiltIntro: [
      "I built the full flow from video ingestion to PDF handoff. You can upload footage or paste a URL, run scene indexing, query the indexed video, play back matching segments, and compile selected clips into an exportable review packet.",
    ],
    whatIBuiltBullets: [
      "Video upload and URL ingestion with persisted VideoDB identifiers.",
      "Scene indexing triggers and status polling.",
      "Semantic scene search with timestamps, relevance scores, and inline clip playback.",
      "Multi-turn grounded chat carrying prior conversation context.",
      "Editable observation packets with provenance and uncertainty notes.",
      "PDF handoff export formatted for human and veterinary review.",
    ],
    challengesTradeoffs: [
      "Semantic search helps surface a candidate scene, but a similarity score is not a veterinary finding. The UI always brings the reviewer back to the source footage and frames outputs as observed behavior requiring human review.",
      "Using a JSON store instead of full auth and a relational database kept the hackathon build focused on the VideoDB evidence workflow. Moving to production would require facility access controls, retention policies, audit logs, and explicit recording consent.",
    ],
    results: [
      "PashuSaarthi completed the upload, search, evidence playback, packet review, and PDF export loop. It was selected as a Top 10 finalist in VideoDB's Unlock the Footage hackathon and featured by VideoDB Labs.",
      "The goal stays intentionally grounded: give a human reviewer a shorter, traceable path through raw footage so they can decide what needs veterinary attention.",
    ],
    techStackDetails: [
      "Built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4, using the VideoDB SDK for video indexing and search, jsPDF for packet exports, and Vercel for hosting.",
    ],
    linksDetails: [
      "The live prototype walks through the review workflow, and the GitHub repository documents the architecture, VideoDB adapter, demo data attribution, evaluation script, and safety boundaries.",
    ],
  },
};
