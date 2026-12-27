export interface Project {
  title: string;
  badge: string;
  badgeColor: string;
  tagline: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  isPrivate?: boolean;
  sfx: string;
}

export const PROJECTS: Project[] = [
  {
    title: 'AI Workflow V3',
    badge: 'Agent Core',
    badgeColor: 'bg-amber-300 text-amber-950',
    tagline: 'Deterministic AI Agent Control Plane & Multi-Repo Indexer in Go',
    description: 'Go-first local coding-agent tool that indexes code, selects relevant evidence, runs verification commands, and stores proven fixes. Bundled selector benchmark reduced estimated retrieval context by 51.7% while retaining 100% Recall@5 on the fixture.',
    tags: ['Go', 'MCP Protocol', 'AST Indexing', 'Multi-Agent', 'CLI'],
    githubUrl: 'https://github.com/Taki7980/Ai-workflow-V3',
    isPrivate: false,
    sfx: 'ドドド'
  },
  {
    title: 'Context Bridge',
    badge: 'Privacy Extension',
    badgeColor: 'bg-rose-300 text-rose-950',
    tagline: 'Local-First Context Bridge & Context Optimizer for AI',
    description: 'Local-first Chrome MV3 side panel for moving reviewable context between AI assistants. In 20 synthetic fixtures, structured character count fell by 64% at the median with all labeled critical facts retained. Scans for sensitive patterns before explicit export; detection does not guarantee every secret is found.',
    tags: ['TypeScript', 'Chrome MV3', 'Security', 'Privacy', 'Compression'],
    githubUrl: 'https://github.com/Taki7980/Context-Bridge',
    isPrivate: false,
    sfx: 'ピカーン'
  },
  {
    title: 'Distributed File Storage',
    badge: 'P2P Network',
    badgeColor: 'bg-sky-300 text-sky-950',
    tagline: 'Decentralized Content-Addressed Storage System in Go',
    description: 'Peer-to-peer storage cluster built from scratch in Go. Implements custom TCP framing, peer handshakes, content-addressed SHA-1 path sharding, streaming AES-256-GCM encryption at rest, and full ReadStream/Delete primitives without third-party frameworks.',
    tags: ['Go', 'P2P', 'TCP Sockets', 'CAS', 'Crypto', 'AES-256'],
    githubUrl: 'https://github.com/Taki7980/distributed-file-storage',
    isPrivate: false,
    sfx: 'ゴゴゴ'
  },
  {
    title: 'AI Workflow Control Plane V2',
    badge: 'Systems & ML',
    badgeColor: 'bg-emerald-300 text-emerald-950',
    tagline: 'Budget-Constrained Context Assembly & Adaptive Routing Engine',
    description: 'Autonomous control plane coordinating structural AST intelligence, BM25/RRF fusion ranking, and submodular context assembly with crash-consistent atomic state transitions and budget-aware model failover.',
    tags: ['Python', 'AST Indexing', 'Context Optimization', 'Telemetry', 'Distributed'],
    githubUrl: 'https://github.com/Taki7980/ai-workflow-control-plane-v2',
    isPrivate: false,
    sfx: 'バーン'
  },
  {
    title: 'healthOS',
    badge: 'Logistics Engine',
    badgeColor: 'bg-amber-300 text-amber-950',
    tagline: 'WhatsApp-Native Medicine Fulfillment & Real-Time Geospatial Search',
    description: 'Fastify and TypeScript medicine engine connecting patients to local pharmacies via WhatsApp Cloud API webhooks. Implements state machine conversation loops, PostGIS geospatial radius searching, and quote reservation flows.',
    tags: ['TypeScript', 'Fastify', 'WhatsApp API', 'Geospatial', 'State Machine'],
    githubUrl: 'https://github.com/Taki7980/healthOS',
    isPrivate: false,
    sfx: 'バーン'
  },
  {
    title: 'Imaginary',
    badge: 'Full Stack',
    badgeColor: 'bg-pink-300 text-pink-950',
    tagline: 'Next.js Application with Stripe Checkout Webhooks',
    description: 'Next.js web application with a server-side Stripe webhook route that verifies event signatures and records completed purchases and credits.',
    tags: ['TypeScript', 'Next.js', 'Stripe', 'API'],
    githubUrl: 'https://github.com/Taki7980/Imaginary',
    isPrivate: false,
    sfx: 'ピカーン'
  },
  {
    title: 'RevenueOS Backend',
    badge: 'Fintech Engine',
    badgeColor: 'bg-emerald-300 text-emerald-950',
    tagline: 'Multi-Tenant B2B Revenue Quotation Engine & Idempotent Ledger in Go',
    description: 'Production-grade B2B quotation agent in Go with PostgreSQL. Features WorkOS JWT/JWKS auth, row-level security, transactional outbox with SKIP LOCKED, integer minor-unit money math, micro-benchmarks (~1.5M ops/sec), and Stripe webhook processing.',
    tags: ['Go', 'PostgreSQL', 'Docker', 'Idempotency', 'Stripe', 'WorkOS'],
    isPrivate: true,
    sfx: 'バーン'
  },
  {
    title: 'AI PRD Generator',
    badge: 'Productivity',
    badgeColor: 'bg-purple-300 text-purple-950',
    tagline: 'Multi-Model Engineering Requirements Workbench with RICE Scoring',
    description: 'Converts unstructured product concepts into production PRDs with edge cases and RICE scoring. Features multi-model ensemble orchestration across Claude, GPT-4o, and Gemini with Zod schema validation and token-optimized Caveman mode.',
    tags: ['TypeScript', 'Next.js', 'PostgreSQL', 'Zod', 'RICE Scoring'],
    isPrivate: true,
    sfx: 'シャキーン'
  },
  {
    title: 'Dripper Backend',
    badge: 'High-Scale Backend',
    badgeColor: 'bg-indigo-300 text-indigo-950',
    tagline: 'High-Throughput Subscription Billing & Garment Queue Pipeline',
    description: 'Hono and TypeScript event-driven backend for automated garment distribution. Features BullMQ queue workers, PostgreSQL with Drizzle ORM, HMAC webhook validation, and Docker Compose orchestration.',
    tags: ['TypeScript', 'Hono', 'BullMQ', 'PostgreSQL', 'Redis', 'Docker'],
    isPrivate: true,
    sfx: 'ドドド'
  },
  {
    title: 'askDocRAG',
    badge: 'Edge RAG',
    badgeColor: 'bg-teal-300 text-teal-950',
    tagline: 'Edge AI Document Intelligence Engine with SQLite Vector Search',
    description: 'High-performance local document intelligence and RAG engine built on Next.js and sqlite-vec. Features in-process vector cosine similarity searches, zero-telemetry local Ollama embedding pipelines, and automated retrieval evaluation.',
    tags: ['TypeScript', 'Next.js', 'SQLite', 'sqlite-vec', 'RAG', 'Ollama'],
    isPrivate: true,
    sfx: 'ピカーン'
  },
  {
    title: 'RevenueOS Admin Panel',
    badge: 'Frontend Ops',
    badgeColor: 'bg-pink-300 text-pink-950',
    tagline: 'Enterprise Billing & Operations Console with Radix UI',
    description: 'Production React 18 and Vite dashboard for subscription billing observability. Features TanStack Query cache management, accessible Radix UI design systems, interactive enterprise quote configurator, and 70 Vitest unit tests.',
    tags: ['React 18', 'TypeScript', 'Vite', 'Radix UI', 'Vitest', 'Tailwind'],
    isPrivate: true,
    sfx: 'シャキーン'
  }
];

export interface Essay {
  title: string;
  date: string;
  summary: string;
  content: string;
}

export const ESSAYS: Essay[] = [
  {
    title: 'Why Deterministic Systems Beat LLM Prompts in Production',
    date: 'Oct 2026',
    summary: 'Building reliable transaction systems by keeping probabilistic models far away from business state logic.',
    content: 'Large Language Models are probabilistic generators, while financial ledgers, inventory counts, and state gates demand strict determinism. In production system design, we isolate LLMs strictly to parsing unstructured input into strongly-typed schemas. State transitions, idempotency keys, and persistence are executed exclusively in compiled backend services with ACID guarantees. Never let an LLM do arbitrary math or directly authorize transactional transitions.'
  },
  {
    title: 'Designing Content-Addressed Storage from Sockets to Disk',
    date: 'Sep 2026',
    summary: 'A deep-dive into TCP framing, SHA-1 path sharding, and p2p handshakes without third-party frameworks.',
    content: 'Building a distributed peer-to-peer storage engine from scratch forces you to understand every layer of the network stack. Instead of relying on libp2p, we implemented raw TCP socket framing with explicit byte lengths, handshakes with cryptographic identity verification, and content-addressed file storage with SHA-1 path sharding. Replicated files are encrypted with AES-256-GCM and authenticated on retrieval.'
  },
  {
    title: 'The Token Optimization Playbook for High-Efficiency Agents',
    date: 'Aug 2026',
    summary: 'How AST symbol indexing, tree-sitter, and SCIP cut agent context window waste.',
    content: 'Dumping entire source repositories into model context windows is an inefficient way to run coding agents. In AI Workflow architectures, we build an indexer producing SCIP symbol definitions and references. When the agent investigates an issue, it fetches only the exact function signature, docstring, and immediate callers rather than raw thousands-line files. Unnecessary token bloat drops while response precision rises.'
  }
];
