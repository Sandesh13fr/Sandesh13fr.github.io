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
  liveUrl: string;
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

export const LONG_TAIL_PROJECTS: Record<LongTailProjectContent["slug"], LongTailProjectContent> = {
  blockfiles: {
    slug: "blockfiles",
    name: "BlockFiles",
    metadataTitle: "BlockFiles Case Study | IPFS Ethereum File Storage Project",
    metadataDescription:
      "Deep technical case study of BlockFiles, an IPFS + Ethereum file storage project covering architecture, tradeoffs, security, and deployment.",
    canonicalPath: "/projects/blockfiles",
    h1: "IPFS Ethereum File Storage Project – BlockFiles",
    intro:
      "BlockFiles is my attempt to solve a practical trust problem: teams share critical files every day, but most systems still assume one central database and one administrator are always trusted. I wanted to build a workflow where file integrity and ownership history are verifiable by design. The result was a product that combines IPFS for content-addressed file storage with Ethereum for public ownership proofs, while still keeping the user experience close to a familiar web application.",
    image: "/images/projects/BF.png",
    imageAlt: "BlockFiles project cover – decentralized IPFS and Ethereum storage",
    targetKeyword: "IPFS Ethereum file storage project",
    keywords: [
      "IPFS Ethereum file storage project",
      "decentralized document storage",
      "Ethereum smart contract metadata",
      "CID based file management",
      "web3 file provenance"
    ],
    programmingLanguage: ["JavaScript", "TypeScript", "Solidity"],
    codeRepository: "https://github.com/Sandesh13fr",
    liveUrl: "https://blockfiles.vercel.app",
    techTags: ["React", "Node.js", "Express", "IPFS", "Ethereum", "Solidity", "PostgreSQL", "Docker", "Vercel"],
    overview: [
      "The goal for BlockFiles was to design a storage workflow where the payload and proof are deliberately separated. File bytes are pinned to IPFS and represented by a CID, while ownership and update events are anchored through smart contract writes. This architecture lets users verify whether a document is the same object they originally uploaded, even when accessed from a different gateway or shared outside the app.",
      "From a product perspective, BlockFiles behaves like a normal upload app: users can create a project, upload files, attach tags, and search records. Under the hood, every step creates a provenance trail. I focused on making the technical guarantees useful in real day-to-day operations, not just in a demo environment. That meant building clear status indicators, predictable retry behavior, and searchable metadata so people could trust the system without understanding blockchain internals."
    ],
    problem: [
      "Conventional cloud storage is convenient, but ownership assertions are weak once files move between teams, vendors, or legal boundaries. If a file is renamed, copied, or exported, proving which version was original usually requires trusting logs from one provider. In compliance-heavy use cases, this creates operational friction and disputes around document authenticity.",
      "A second challenge is discoverability. Some decentralized storage demos prove immutability but ignore retrieval workflows, so users end up with hashes and no practical way to find content quickly. For BlockFiles to be usable, I needed both verifiability and useful search. That shaped decisions around metadata modeling, index design, and a hybrid read path where index queries remain fast while content verification still traces back to CIDs and on-chain events."
    ],
    approach: [
      "I treated this project as a layered trust system. First, uploads are validated and chunked before pinning to IPFS. Second, normalized metadata is written to a relational store to power filtering and fast result pages. Third, core ownership state is written to Ethereum so that critical lifecycle transitions are externally auditable. This gives users a practical interface while preserving a non-repudiable audit path.",
      "I also optimized for a realistic cost profile. Writing every action on-chain makes UX and operations expensive, so BlockFiles records high-value events on-chain and keeps volatile query data off-chain. A deterministic mapping between metadata records and CID references preserves traceability. This tradeoff improved interaction speed while retaining the security properties that matter for ownership and tamper evidence."
    ],
    architectureIntro: [
      "The runtime architecture combines asynchronous storage and transaction workflows with an indexed API layer. I used background jobs for tasks that could fail due to network volatility, and synchronous API handlers only for operations that need immediate feedback. This separation kept the app responsive under intermittent node latency.",
      "The stack was deployed as containerized services for consistency between local development and production. The frontend is deployed on Vercel for fast global delivery, and backend services are built to run in Docker with environment-isolated secrets for blockchain RPC, pinning credentials, and database access."
    ],
    architectureBullets: [
      "React + Next.js interface for uploads, document listing, search, and ownership timeline rendering.",
      "Node.js and Express API for authentication, metadata validation, CID registration, and ownership event orchestration.",
      "IPFS pinning workflow with deterministic CID mapping and gateway fallback strategy for resilient retrieval.",
      "Ethereum smart contract for ownership registration, transfer events, and integrity-linked references.",
      "PostgreSQL metadata index for filtering by user, project, type, upload date, and document tags.",
      "Worker queue for asynchronous retry on transaction confirmation and pinning edge-case recovery.",
      "Docker-based service packaging and environment profiles for repeatable deploys across staging and production."
    ],
    whatIBuiltIntro: [
      "I built BlockFiles as an end-to-end product, not just a smart contract prototype. The key deliverable was an interface where technical guarantees are visible to non-blockchain users. Most implementation time went into reliability and clarity: users needed to see what happened when a transaction is pending, which CID is tied to a file, and whether the ownership state is confirmed.",
      "Search and retrieval were equally important. I designed query paths so users can search with human labels first, then drill into verifiable metadata and open the exact CID-backed record. This design keeps the experience practical for teams handling many files while preserving the trust model."
    ],
    whatIBuiltBullets: [
      "File upload pipeline with MIME checks, size controls, and deterministic hash validation before pinning.",
      "Ownership registration flow that writes smart contract events after storage confirmation.",
      "Document detail view with CID visibility, chain transaction links, and clear verification status messaging.",
      "Role-aware access controls for project-level organization and document-level action permissions.",
      "Search UI with indexed metadata filtering and fallback lookup for direct CID queries.",
      "Retry and reconciliation utilities for transaction lag and IPFS gateway inconsistencies.",
      "Operational dashboards for upload throughput, pin failures, and chain confirmation timing."
    ],
    challengesTradeoffs: [
      "The hardest part was handling blockchain latency without making the interface feel unreliable. A single failed transaction can come from many causes: low gas settings, congestion, RPC issues, or user wallet interruptions. I added explicit lifecycle states and retry logic so users could distinguish temporary delays from actual failures. That reduced support noise and improved trust.",
      "Another tradeoff involved privacy and transparency. On-chain records are public by default, so sensitive file content cannot live there. BlockFiles stores only essential ownership references and never raw private payloads on-chain. Metadata design had to balance discoverability with minimum disclosure. I used scoped indexing and omitted sensitive fields from public traces while keeping enough linkage for integrity verification."
    ],
    results: [
      "BlockFiles shipped as a working product with a reliable upload-to-proof workflow. In internal usage tests, users could trace file ownership and integrity in a few clicks instead of digging through provider logs. The hybrid architecture improved perceived responsiveness versus fully on-chain approaches, while still maintaining verifiable provenance for high-value events.",
      "The project also delivered strong engineering learnings. I improved my understanding of where blockchain creates actual product value and where it introduces cost without user benefit. By measuring confirmation times, retry rates, and search latency, I learned how to prioritize practical trust guarantees. The final system proved that decentralized storage can be usable for real document workflows when UX, indexing, and cost control are treated as first-class concerns."
    ],
    techStackDetails: [
      "Core implementation used React/Next.js for the UI, Node.js + Express for API logic, Solidity for ownership contracts, PostgreSQL for indexable metadata, and IPFS for content-addressed storage. Docker handled service packaging, and Vercel delivered the frontend quickly with global edge caching for static assets.",
      "For deployment, I used environment-segregated secrets and a clean release process: schema migration, worker rollout, API rollout, then frontend publish. This sequence avoided broken references when new fields were introduced. I also added basic health checks and error tracking around pinning and transaction confirmation, which made operational debugging significantly faster."
    ],
    linksDetails: [
      "I keep this page as the technical case study and use the live app plus repository references for implementation details. If you are solving a similar decentralized storage problem, I can walk through architecture decisions, cost controls, and where to avoid unnecessary chain writes.",
      "For collaboration, use the contact page to discuss adaptation for compliance workflows, secure document pipelines, or production hardening of hybrid Web2/Web3 systems."
    ]
  },
  moodify: {
    slug: "moodify",
    name: "Moodify",
    metadataTitle: "Moodify Case Study | Spotify API Emotion Music App",
    metadataDescription:
      "Technical breakdown of Moodify, a Spotify API emotion music app with OAuth architecture, recommendation logic, and backend performance optimization.",
    canonicalPath: "/projects/moodify",
    h1: "Spotify API Emotion Music App – Moodify",
    intro:
      "Moodify is a recommendation product built around one question: can a music app respond to emotional context quickly enough to feel personal without becoming intrusive? I built Moodify to connect mood signals to Spotify recommendations through an explicit, user-controlled interaction model. Instead of trying to infer everything silently, the app lets users choose mood intent and immediately receive songs, mixes, and fallback options tuned to that state.",
    image: "/images/projects/mate.png",
    imageAlt: "Moodify project cover – emotion-aware Spotify music app",
    targetKeyword: "Spotify API emotion music app",
    keywords: [
      "Spotify API emotion music app",
      "Spotify OAuth recommendation app",
      "mood based playlist generator",
      "emotion aware music discovery",
      "Spotify Web API full stack project"
    ],
    programmingLanguage: ["TypeScript", "JavaScript", "Python"],
    codeRepository: "https://github.com/Sandesh13fr",
    liveUrl: "https://github.com/Sandesh13fr",
    techTags: ["React", "Next.js", "Node.js", "Spotify Web API", "OAuth 2.0", "Redis", "PostgreSQL", "Docker", "Vercel"],
    overview: [
      "Moodify maps user mood to recommendation profiles and returns playable content using Spotify APIs. The main challenge was balancing personalization with API reliability. Recommendation quality depends on both mood mapping and Spotify data availability, so the system needs deterministic fallbacks when specific seeds are sparse or restricted by market availability.",
      "I designed the product with a session-first flow: connect account, choose mood, review generated tracks, and refine with quick controls. This structure keeps the app intuitive while capturing enough feedback to improve future recommendations. The key technical focus was reducing response lag after mood selection, because latency directly impacts whether the experience feels expressive or mechanical."
    ],
    problem: [
      "Most music apps prioritize popularity and listening history, which works for passive discovery but often misses short-term emotional context. Users may want music for focus, decompression, or motivation right now, not another replay of long-term taste patterns. Generic recommendations can feel disconnected during those moments.",
      "Emotion-aware systems often fail because they overfit to weak signals or ignore authentication and data constraints. With Spotify integrations, token expiration, scope restrictions, and rate limiting can break flows unexpectedly. The core problem was to deliver mood-aware output while handling OAuth lifecycle complexity and third-party API variability in production-like conditions."
    ],
    approach: [
      "I built a deterministic mood-to-feature mapping layer that translates mood states into Spotify recommendation parameters such as valence, energy, acousticness, and tempo ranges. This mapping is transparent and tunable, so behavior can be adjusted without retraining a model. For ambiguous inputs, the service blends mood defaults with recent listening vectors to avoid extreme outputs.",
      "Authentication uses Spotify OAuth 2.0 authorization code flow with secure token refresh handling. Access tokens are short-lived and refreshed server-side, never exposed in persistent client storage. I added cache-aware request shaping and response normalization so front-end render paths stay fast even when Spotify responses are partial or inconsistent."
    ],
    architectureIntro: [
      "Moodify follows a frontend-backend integration model with strict separation between user interface state and token-sensitive operations. The frontend handles interactions, while backend endpoints own Spotify API calls, token refresh, retry policy, and recommendation assembly. This structure improves security and keeps auth edge cases centralized.",
      "To stabilize latency, I combined short-lived caching with fallback generation rules. Frequently requested recommendation templates are memoized for a limited window, while user-specific outputs still respect fresh account context. The result is fast first-response time without serving stale personalization for too long."
    ],
    architectureBullets: [
      "Next.js/React UI for mood selection, recommendation list, and playback intent actions.",
      "Node.js API layer for Spotify OAuth exchange, refresh token logic, and scoped API requests.",
      "Spotify Web API integration for recommendations, top tracks, and playlist metadata.",
      "Redis cache for short TTL recommendation payloads and reduced repeated API calls.",
      "PostgreSQL table for session-safe preference snapshots and product analytics events.",
      "Background refresh routines to pre-warm mood templates and smooth response spikes.",
      "Dockerized local stack and Vercel deployment for frontend delivery and preview testing."
    ],
    whatIBuiltIntro: [
      "The implementation centered on reliability under real OAuth constraints. I built the complete auth lifecycle, including account connect, token storage policy, refresh strategy, and graceful failure handling when users revoke scopes. Every mood request path checks token validity first, then proceeds through recommendation generation with bounded retries.",
      "On the product side, I built a compact interface for fast decisions: select a mood, inspect recommendations, and trigger alternatives if the first set does not fit. This avoids overloading users with controls while still allowing enough steering for subjective preferences. I also instrumented response timings to measure API performance improvements over time."
    ],
    whatIBuiltBullets: [
      "OAuth 2.0 authorization code integration with secure callback handling and token rotation.",
      "Mood selector UX with deterministic mapping to Spotify recommendation parameters.",
      "Recommendation endpoint with fallback seeds when Spotify returns sparse or blocked content.",
      "Rate-limit-aware request scheduler and bounded retry logic for unstable API responses.",
      "Session-aware caching strategy that reduced repeat recommendation latency significantly.",
      "Playback context panel showing track metadata, artist links, and quick regeneration controls.",
      "Instrumentation for latency, failure rate, and recommendation acceptance interactions."
    ],
    challengesTradeoffs: [
      "Token lifecycle issues were the most common operational failure mode. Access tokens can expire mid-session, and refresh tokens can become invalid if users change account permissions. I implemented explicit re-auth prompts and minimal retry loops to avoid silent errors. This improved trust because users saw clear recovery paths instead of broken states.",
      "Another tradeoff was emotional precision versus interpretability. A heavier ML model could potentially infer finer states, but it also adds opacity and maintenance cost. I prioritized transparent mapping with controlled heuristics so outputs remain debuggable. This made the system easier to tune and explain, while still delivering recommendation quality that users considered meaningfully mood-aware."
    ],
    results: [
      "Moodify reached a stable product state where recommendation generation remained responsive under normal load and common Spotify API edge cases. Directionally, users reported faster discovery for intent-driven listening sessions compared with default algorithmic feeds. The fallback pipeline prevented hard failures and preserved flow continuity.",
      "From an engineering perspective, the project improved my API integration discipline. I developed stronger patterns for secure OAuth handling, resilient third-party orchestration, and latency-focused backend design. The final architecture is reusable for other personalization systems where external APIs introduce uncertainty but UX still demands immediacy."
    ],
    techStackDetails: [
      "Moodify uses React/Next.js on the client, Node.js for token and API orchestration, Spotify Web API for music data, Redis for short-lived caching, and PostgreSQL for preference and telemetry records. Where needed, Python utilities supported experimentation around mood labeling and offline parameter validation.",
      "Deployment is optimized for quick iteration: preview environments validate auth callback behavior, and production uses separate credentials with restricted scopes. Containerized local development mirrors production dependencies so OAuth and cache interactions are tested consistently before release."
    ],
    linksDetails: [
      "Use the source reference for endpoint patterns, OAuth flow handling, and recommendation fallback logic. The live demonstration and this case study are intended to show both product behavior and architecture decisions.",
      "If you are building recommendation systems with third-party APIs, reach out through the contact page for implementation or performance consulting."
    ]
  },
  offramp: {
    slug: "offramp",
    name: "OffRamp",
    metadataTitle: "OffRamp Case Study | AI Food Swap App",
    metadataDescription:
      "Detailed engineering case study for OffRamp, an AI food swap app built with FastAPI, Postgres, ranking logic, and containerized deployment.",
    canonicalPath: "/projects/offramp",
    h1: "AI Food Swap App – OffRamp",
    intro:
      "OffRamp is an AI-assisted nutrition decision tool that focuses on behavioral practicality, not theoretical perfection. Instead of prescribing strict meal plans, it recommends realistic swaps based on what a person is already planning to eat. I built this project to reduce friction at the exact decision point where most diet plans fail: everyday meal choices under time and context constraints.",
    image: "/images/projects/OR.png",
    imageAlt: "OffRamp project cover – AI-powered food swap recommendations",
    targetKeyword: "AI food swap app",
    keywords: [
      "AI food swap app",
      "nutrition recommendation engine",
      "diet transition assistant",
      "FastAPI food recommendation project",
      "behavior focused health app"
    ],
    programmingLanguage: ["Python", "TypeScript", "SQL"],
    codeRepository: "https://github.com/Sandesh13fr/C4C_OffRamp",
    liveUrl: "https://github.com/Sandesh13fr/C4C_OffRamp",
    techTags: ["FastAPI", "React", "PostgreSQL", "Docker", "Redis", "Pandas", "Vercel"],
    overview: [
      "OffRamp accepts a current food intent, target constraints, and user preference profile, then returns ranked swap options that are easier to adopt than rigid substitutions. The design goal was to produce recommendations that users are likely to follow in real life, where convenience, culture, and availability often matter more than textbook nutrient optimization.",
      "I intentionally scoped the first version around decision support rather than full nutrition tracking. That kept the product fast and focused: users open the app, enter what they are about to eat, and immediately see better alternatives with clear tradeoffs. The architecture was built to support iterative ranking improvements as more feedback data is collected."
    ],
    problem: [
      "Many nutrition apps fail because they ask users to completely replace habits with idealized meal plans. This creates high cognitive load and low adherence. People usually need incremental transitions that respect taste, budget, location, and preparation constraints. Without that realism, recommendations are technically correct but behaviorally ineffective.",
      "From an engineering perspective, recommendation quality is constrained by data consistency. Food names, portion units, and nutritional labels are messy across sources. A reliable product requires normalization before ranking, plus feedback loops to adapt suggestions over time. The problem was to build a recommendation engine that stays practical despite imperfect data and diverse user contexts."
    ],
    approach: [
      "I implemented a rule-and-score hybrid recommender. Candidate swaps are generated from a curated food mapping layer, then ranked by weighted criteria: nutritional delta, user preference similarity, cost/access assumptions, and friction score. The friction score penalizes unrealistic shifts to improve adoption probability.",
      "The API design emphasizes fast response and explainability. Every recommendation includes a concise reason string so users understand why the swap is suggested. This transparency is critical in health-adjacent products where trust drives usage. I also separated inference logic from transport code, making it easier to adjust scoring without touching API contract behavior."
    ],
    architectureIntro: [
      "OffRamp uses FastAPI for backend inference and PostgreSQL for profile, feedback, and normalized nutrition records. The frontend is React-based and optimized for short interaction loops. Docker packages backend services for consistent deployment and reproducible local environments.",
      "To support iteration, I structured the system around versioned recommendation profiles. This allows scoring changes to be tested and compared without breaking historical analytics. Recommendation outputs are logged with version metadata so directional improvements can be measured over time."
    ],
    architectureBullets: [
      "React interface for quick food-intent input and ranked swap output cards.",
      "FastAPI service exposing recommendation endpoints and explanation payloads.",
      "PostgreSQL schema for user preferences, food normalization, and feedback events.",
      "Preprocessing scripts to standardize food names, portions, and nutrient fields.",
      "Weighted ranking module combining nutrition, preference fit, and friction scores.",
      "Dockerized backend with environment-specific config for local, staging, and production.",
      "Optional Redis caching for repeated high-frequency swap queries."
    ],
    whatIBuiltIntro: [
      "I built the full user journey from input capture to recommendation refinement. Users can provide current meal intent, select constraints such as calorie targets or dietary restrictions, and receive ranked alternatives with quick rationale. Each accepted or dismissed suggestion becomes a feedback signal that can tune future recommendations.",
      "A key part of the build was data handling. I created normalization and mapping utilities to reduce duplicate food entities and inconsistent measurement units. This significantly improved ranking stability. On top of that, I added API-level validation to prevent malformed inputs from polluting feedback analytics."
    ],
    whatIBuiltBullets: [
      "Input model for current food, constraints, and personal preference context.",
      "Recommendation engine endpoint with ranked results and explanation strings.",
      "Feedback capture flow for accepted, skipped, and manually adjusted swaps.",
      "Food normalization pipeline handling aliases, portion conversion, and category mapping.",
      "User profile persistence for repeated sessions and preference continuity.",
      "Admin/debug tools for score weight tuning and recommendation inspection.",
      "Deployment scripts for container build, migration, and API startup orchestration."
    ],
    challengesTradeoffs: [
      "The main tradeoff was precision versus adoption. A nutritionally optimal suggestion can fail if it is culturally irrelevant or hard to source. I addressed this by weighting recommendation practicality and exposing transparent rationale. This reduced theoretically perfect but unrealistic outputs and improved the likelihood of sustained behavior change.",
      "Another challenge was balancing latency with scoring richness. Complex ranking improves quality but can slow response times. I profiled the pipeline and moved expensive normalization work earlier in the flow. Caching repeated candidates and precomputing common mappings kept API responses fast enough for in-the-moment decisions."
    ],
    results: [
      "OffRamp delivered a usable prototype that helps users make immediate, lower-friction diet improvements. In directional testing, users preferred recommendation sets that included clear rationale and culturally familiar alternatives over generic healthy-food lists. The product succeeded by supporting gradual transitions rather than demanding abrupt habit replacement.",
      "The project also sharpened my ability to build explainable AI systems where product behavior must be practical and transparent. I improved scoring design, data normalization discipline, and backend performance optimization. The architecture is now positioned for expansion with richer nutrition datasets and longitudinal adherence analytics."
    ],
    techStackDetails: [
      "The implementation stack includes FastAPI for inference endpoints, PostgreSQL for normalized data and user profiles, React for frontend interactions, and Docker for reliable deployment packaging. Python data tooling supports preprocessing and scoring calibration.",
      "Deployment strategy is straightforward and production-minded: build container images, run database migrations, deploy API service, then publish frontend. This sequence prevents schema mismatches and keeps release risk low. Observability hooks around endpoint latency and recommendation acceptance were added to guide ongoing optimization."
    ],
    linksDetails: [
      "The repository includes recommendation logic and API design patterns used in this case study. I can also share implementation guidance for teams building explainable suggestion systems in healthcare or sustainability contexts.",
      "For collaboration, use the contact page. I am open to freelance and full-time roles focused on intelligent product engineering."
    ]
  },
  findxvision: {
    slug: "findxvision",
    name: "FindXVision",
    metadataTitle: "FindXVision Case Study | Missing Person Platform",
    metadataDescription:
      "Technical case study of FindXVision, a missing person platform with structured reporting, searchable case timelines, and real-time update workflows.",
    canonicalPath: "/projects/findxvision",
    h1: "Missing Person Platform – FindXVision",
    intro:
      "FindXVision is a community-focused missing person platform designed to improve case visibility, reporting quality, and update coordination. I built it around a clear operational reality: urgent information often gets fragmented across chat apps, social feeds, and local groups, causing delays and duplicated effort. The product goal was to provide a structured system where families, volunteers, and coordinators can share accurate case data and track updates in one place.",
    image: "/images/projects/FXV.png",
    imageAlt: "FindXVision project cover – missing person community platform",
    targetKeyword: "missing person platform",
    keywords: [
      "missing person platform",
      "community case reporting app",
      "searchable missing person records",
      "real time case timeline system",
      "social impact full stack project"
    ],
    programmingLanguage: ["TypeScript", "JavaScript"],
    codeRepository: "https://github.com/Sandesh13fr/FindXVision",
    liveUrl: "https://findxvision.vercel.app",
    techTags: ["React", "Next.js", "Node.js", "Express", "MongoDB", "Redis", "Docker", "Vercel"],
    overview: [
      "FindXVision centralizes missing-person case data into structured profiles with timeline updates, search filters, and community submission workflows. The key objective was to reduce the time between report creation and meaningful public visibility. I prioritized simple, high-signal interfaces so users could add or locate information quickly even during stressful situations.",
      "Unlike generic social posting, the platform enforces required fields and normalized status states. This improves data quality and makes searching far more effective. I designed the experience so urgent actions are obvious: create report, verify details, publish, and continuously update the case timeline as new information arrives."
    ],
    problem: [
      "Missing-person information is often fragmented, outdated, or inconsistent. Critical details such as last known location, clothing description, and contact channels may be missing or buried in unstructured posts. This weakens search efforts and can cause volunteers to act on stale information.",
      "There is also a trust and moderation challenge. Open submissions are necessary for coverage, but they introduce risk of low-quality or misleading reports. A useful platform must support broad participation while keeping data actionable. The engineering problem was to design workflows that improve signal quality without creating heavy friction for legitimate urgent submissions."
    ],
    approach: [
      "I designed FindXVision around structured reporting and progressive verification. Core case fields are validated at submission time, and update entries are appended through a timeline model so status changes are visible and traceable. This preserves context and helps volunteers avoid conflicting assumptions about case state.",
      "Searchability was treated as a first-class requirement. I built index-friendly data shapes for names, geographies, age ranges, and status tags. Combined filters let users narrow results quickly. I also introduced prominence rules so recently updated high-urgency cases remain visible while still allowing deep discovery of older records."
    ],
    architectureIntro: [
      "The platform uses a React/Next.js frontend with a Node.js/Express API backed by MongoDB. MongoDB was chosen for flexible case schemas and nested timeline updates, which are common in incident-driven systems. Caching and response shaping were added to keep list and search views responsive under community traffic spikes.",
      "For reliability, deployment follows a container-aware workflow with clear environment boundaries for development and production secrets. Public-facing pages are optimized for crawlability so case content can surface in search quickly when appropriate, while moderation endpoints remain access controlled."
    ],
    architectureBullets: [
      "React + Next.js frontend for report creation, case browsing, and timeline viewing.",
      "Node.js/Express API for case CRUD, validation, moderation, and update publishing.",
      "MongoDB collections for case profiles, update events, and verification states.",
      "Search indexes on identity, location, and status fields for fast filtered queries.",
      "Role-based access model for moderators and trusted coordinators.",
      "Redis-assisted caching for popular case lists and repeated search patterns.",
      "Containerized deployment process with environment-scoped credentials and monitoring."
    ],
    whatIBuiltIntro: [
      "I implemented the platform end-to-end with emphasis on clarity under pressure. The reporting form guides users through required high-value inputs while allowing optional enrichment fields. Case pages present the latest status prominently and preserve full timeline history so context is not lost as new updates arrive.",
      "On the backend, I built validation and moderation workflows to reduce noisy data. Submissions pass schema checks, suspicious edits are flagged, and verified updates receive clear markers. This approach supports open participation but protects overall data quality, which is critical for search effectiveness and volunteer coordination."
    ],
    whatIBuiltBullets: [
      "Structured report intake with required incident, identity, and contact fields.",
      "Case timeline engine for chronological updates and status transition tracking.",
      "Search and filter interface across location, age, status, and recency dimensions.",
      "Moderation workflow for flagging, reviewing, and validating sensitive updates.",
      "Notification-ready event model for future multi-channel alert integrations.",
      "SEO-friendly public case pages with stable URLs and metadata handling.",
      "Analytics hooks for monitoring report volume, update latency, and resolution trends."
    ],
    challengesTradeoffs: [
      "The largest challenge was balancing openness with information quality. Strict gating improves reliability but can delay urgent reports; loose gating increases noise. I adopted progressive verification so urgent cases can be published quickly with visible confidence levels, then enriched and validated over time. This tradeoff keeps the system responsive while protecting trust.",
      "A second tradeoff involved privacy. Public visibility helps discovery, but some case details should remain restricted. I separated public and internal fields, exposing only what supports safe community response. Access controls and moderation logs were built to maintain accountability while avoiding unnecessary personal data exposure."
    ],
    results: [
      "FindXVision achieved its core objective: making case information easier to submit, discover, and update in a structured format. Directionally, the system improved clarity compared with ad hoc social posting because users could track status changes in one timeline instead of searching across multiple channels.",
      "This project strengthened my skills in building social-impact systems where correctness, speed, and safety must coexist. I improved schema design for evolving records, moderation-aware API architecture, and search-first content modeling. The platform is ready for further expansion into alerting workflows and deeper coordination tooling."
    ],
    techStackDetails: [
      "FindXVision uses React/Next.js for user-facing pages, Node.js/Express for backend workflows, MongoDB for flexible case storage, and Redis for query acceleration where needed. The public interface is optimized for quick page delivery and clear indexing signals.",
      "Deployment and operations are managed through containerized services and staged rollout patterns. Monitoring focuses on API error rates, search latency, and moderation queue health to keep the platform dependable during spikes in community activity."
    ],
    linksDetails: [
      "Use the live demo and repository links for implementation details. This case study focuses on architecture and operational design decisions that are applicable to other community coordination platforms.",
      "If you are working on civic tech, public-interest products, or safety-critical information systems, contact me to discuss collaboration."
    ]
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
    liveUrl: "https://tcalc-one.vercel.app/",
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
      "The project is available as a VS Code extension and CLI. An experimental stdio MCP server exposes the same scan, recommendation, repo-map, rules, and report capabilities to compatible clients. Source stays on the user's machine, and the repository includes a check that guards the no-telemetry requirement.",
    ],
    problem: [
      "A file count is a poor proxy for context size. A repository may contain generated output, vendored code, fixtures, or a few large files that consume most of a model's window. Developers often discover that only after a session has started and the agent has already read the wrong material.",
      "Model choice creates a second guess. The largest model is not always needed, but choosing a smaller one without measuring the workspace can lead to truncation or repeated context loading. TCalc makes both decisions visible before the coding session begins.",
    ],
    approach: [
      "The scanner follows workspace ignore rules and classifies files before estimating tokens. The recommendation layer keeps model metadata separate from scanning logic, so catalogs can change without rewriting the core. It scores options against the scan and the user's goal instead of naming one model as universally best.",
      "The output is meant to be used, not merely observed. A developer can set a token budget for a repo map, generate rules for Codex, Claude Code, Cursor, and other agents, or create an MCP configuration from the command line.",
    ],
    architectureIntro: [
      "TCalc uses a pnpm workspace so each concern can evolve without tying the scanner to one editor or interface. Shared packages power the CLI, VS Code extension, dashboard, and experimental MCP server.",
    ],
    architectureBullets: [
      "Core package for shared types, configuration, and constants.",
      "Scanner and tokenizer packages for discovery, ignore handling, classification, and estimates.",
      "Model catalog and recommender packages for context fit, goal scoring, and cost estimates.",
      "Repo-map, agent-rules, and report packages for reusable output formats.",
      "Commander-based CLI and VS Code extension built on the same local core.",
      "Experimental stdio MCP server with no hosted transport.",
    ],
    whatIBuiltIntro: [
      "The first usable path was the command line: scan a folder, inspect the largest paths, and compare models. I then built the VS Code quick start so the same flow could run against the open workspace without asking developers to memorize commands.",
    ],
    whatIBuiltBullets: [
      "Workspace scans with included and excluded files, warnings, and token-heavy paths.",
      "Goal-aware model recommendations with context fit and estimated cost.",
      "Budgeted repo maps and generated agent rule files.",
      "Markdown and JSON reports for review or automation.",
      "VSIX packaging and controlled publishing workflows for VS Code and Open VSX.",
      "CI, Vitest coverage, smoke checks, and a no-telemetry check.",
    ],
    challengesTradeoffs: [
      "Token counts are estimates because tokenizers and model behavior vary. TCalc reports that uncertainty and keeps provider data in catalogs rather than hiding the numbers behind a single score. Model prices and context limits also change, so catalog validation is part of the maintenance work.",
      "Local processing protects source code, but it rules out a hosted analysis shortcut. The scanner, report generation, and recommendations all have to run well on the developer's machine. The MCP server remains an experimental stdio-only feature for the same reason.",
    ],
    results: [
      "TCalc shipped as an open-source VS Code extension and CLI with installable packages, documentation, automated tests, and repeatable publishing checks. A developer can now measure context pressure and prepare a focused starting map before asking an agent to work on the repository.",
    ],
    techStackDetails: [
      "The codebase is written in TypeScript and runs on Node.js. pnpm manages the monorepo, Vitest covers package behavior, Commander powers the CLI, and the VS Code API provides editor commands and the dashboard. A Next.js application hosts the product site and documentation.",
    ],
    linksDetails: [
      "The product site explains the workflow and installation choices. The repository contains the packages, CLI commands, extension source, MCP documentation, tests, and release instructions.",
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
      "PashuSaarthi helps a person find useful moments inside authorized farm footage and prepare them for review. It uses VideoDB to upload and index video, search scenes in plain language, preserve timestamps and provenance, and assemble an editable observation packet. The product does not diagnose or give medical advice.",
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
      "Farm and facility operators can spend hours scanning CCTV for a small number of welfare-relevant moments. PashuSaarthi narrows that footage into timestamped search results, evidence clips, and an observation packet that a human can check and pass to a veterinarian.",
      "The workflow has three main screens: a workspace for upload and indexing, search and evidence review, and the packet page. Each packet keeps the source clip, observed behavior, context, uncertainty notes, and review status together.",
    ],
    problem: [
      "Manual review is slow, and notes can become separated from the footage that supports them. A search result without a timestamp or source trail is also hard to trust. Operators need a quick route back to the actual video before they decide whether to escalate an observation.",
      "Safety language matters here. A model can help locate a scene, but visual footage alone cannot establish a cause or diagnosis. The interface has to keep that boundary visible throughout search, chat, packet review, and export.",
    ],
    approach: [
      "VideoDB handles upload, scene indexing, semantic search, evidence streams, transcripts, and grounded text generation. The application wraps those capabilities in a short review flow. Users search in plain language, inspect the returned clip, select relevant evidence, add context, and create a packet.",
      "Human review is part of the data model rather than a disclaimer added at the end. Observation language stays descriptive, uncertainty is editable, provenance remains attached, and packet status shows whether someone has reviewed the evidence.",
    ],
    architectureIntro: [
      "The prototype is a Next.js App Router application with server routes around the VideoDB Node.js SDK. A local JSON store keeps video and packet records, which kept the hackathon build small and easy to inspect.",
    ],
    architectureBullets: [
      "Workspace page for file and URL ingestion with indexing status.",
      "Search page for semantic queries, timestamped results, and evidence playback.",
      "Assistant route for multi-turn chat grounded in indexed footage.",
      "Packet routes and pages for provenance, notes, review status, and handoff.",
      "jsPDF export for a portable observation document.",
      "Vercel deployment with a seeded demo mode when API access is unavailable.",
    ],
    whatIBuiltIntro: [
      "I built the complete path from ingest to handoff. The demo can upload footage or accept a URL, trigger scene indexing, search the indexed video, play an evidence segment, and turn selected results into a packet.",
    ],
    whatIBuiltBullets: [
      "Upload and URL ingestion with stored VideoDB identifiers.",
      "Scene indexing controls and asynchronous status feedback.",
      "Natural-language search with timestamps, scores, and playable evidence.",
      "Grounded chat that includes earlier turns as conversation context.",
      "Editable observation packets with provenance and uncertainty notes.",
      "PDF export for human and veterinary review.",
    ],
    challengesTradeoffs: [
      "Semantic search helps a reviewer find a likely scene, but a low or high score is not a clinical result. The interface always brings the reviewer back to the footage and uses descriptive language such as observed behavior and review recommended.",
      "The prototype uses a JSON store instead of authentication and a production database. That kept the hackathon scope focused on the VideoDB workflow. A real deployment would need access controls, retention rules, audit logs, and explicit footage permissions before handling facility data.",
    ],
    results: [
      "PashuSaarthi completed the upload, search, evidence, packet, and export flow. It was selected as one of ten finalists in VideoDB's Unlock the Footage hackathon and was featured by VideoDB Labs.",
      "The useful outcome is deliberately modest: a reviewer gets a shorter, traceable evidence trail and can decide what needs human or veterinary attention. PashuSaarthi does not make that decision for them.",
    ],
    techStackDetails: [
      "The application uses Next.js 16, React 19, TypeScript, and Tailwind CSS 4. VideoDB provides video ingestion, indexing, search, streams, transcripts, and grounded text generation. jsPDF creates packet exports, a JSON file stores prototype records, and Vercel hosts the app.",
    ],
    linksDetails: [
      "The live demo shows the review workflow. The public repository includes the architecture, demo data attribution, VideoDB adapter, evaluation script, packet code, and safety constraints.",
    ],
  }
};

