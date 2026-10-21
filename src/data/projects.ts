export interface Project {
  slug: string;
  title: string;
  category: "AI Products" | "Full-Stack" | "Prototypes";
  secondaryCategories?: string[];
  tagline: string;
  summary: string;
  statusBadge: string;
  repository: string;
  demoUrl?: string; // Only provided when verified
  featured: boolean;
  techStack: string[];
  problem: string;
  solution: string;
  architecture: string[];
  engineeringHighlights: string[];
  previewType: "voicenexus" | "classmate" | "legalbridge" | "leadnexus" | "skynav" | "suryatex";
}

export const projects: Project[] = [
  {
    slug: "voicenexus",
    title: "VoiceNexus",
    category: "AI Products",
    secondaryCategories: ["Full-Stack"],
    tagline: "AI-Powered Lead Calling & Communication Platform",
    summary:
      "A real-time voice communication platform integrating Twilio bidirectional Media Streams with Gemini Live for low-latency conversational AI calls, backed by Supabase PostgreSQL.",
    statusBadge: "Active Architecture",
    repository: "https://github.com/JayaSurya404/voicenexus",
    featured: true,
    techStack: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Twilio Media Streams",
      "Gemini Live API",
      "WebSockets",
      "Tailwind CSS",
    ],
    problem:
      "Traditional automated phone systems and IVRs rely on rigid decision trees, causing customer frustration, high drop-off rates, and high latency that prevents natural voice conversation.",
    solution:
      "VoiceNexus establishes a real-time audio bridge connecting Twilio phone calls directly with the Gemini Live multimodal API via bi-directional WebSockets, delivering responsive conversational turns and structured call logs.",
    architecture: [
      "Next.js App Router frontend and dashboard for managing contacts, call history, and agent prompts",
      "Supabase PostgreSQL for transactional persistence, call logging, and user authentication",
      "Node.js / WebSocket gateway mediating μ-law audio packets between Twilio Media Streams and Gemini Live",
      "Realtime event handling for call state transitions (ringing, connected, speaking, completed)",
    ],
    engineeringHighlights: [
      "Bidirectional voice gateway streaming audio chunks between Twilio and Gemini Live",
      "PostgreSQL database managed with Supabase for call sessions, logs, and contact state",
      "Real-time event subscriptions updating active call metrics and conversation transcripts",
      "Modular audio pipeline handling audio resample, turn-taking, and call disconnection",
    ],
    previewType: "voicenexus",
  },
  {
    slug: "classmate-ai",
    title: "ClassMate AI",
    category: "AI Products",
    secondaryCategories: ["Prototypes"],
    tagline: "Privacy-First, Local-First AI Study Copilot",
    summary:
      "A Chrome side-panel extension engineered as a TypeScript monorepo providing contextual studying, note-taking, and synthesis without compromising document privacy.",
    statusBadge: "Engineered Monorepo",
    repository: "https://github.com/JayaSurya404/classmate-ai",
    featured: true,
    techStack: [
      "TypeScript",
      "Chrome Manifest V3",
      "React",
      "Tailwind CSS",
      "Monorepo Architecture",
      "IndexedDB",
      "Next.js API",
    ],
    problem:
      "Students and knowledge workers constantly switch between reading tabs, notes apps, and external AI chatbots, fracturing attention and exposing private learning documents to third-party scrapers.",
    solution:
      "ClassMate AI mounts directly in the browser's native SidePanel via Manifest V3, keeping context pinned alongside active web articles, reading materials, or PDFs with local-first persistence.",
    architecture: [
      "TypeScript monorepo with distinct workspace packages for shared types, core utilities, and extension code",
      "Manifest V3 architecture with background service workers, content scripts, and side-panel React UI",
      "Local-first document caching using client storage, minimizing unnecessary cloud roundtrips",
      "Optional Next.js API endpoints for auxiliary heavy processing when requested by the user",
    ],
    engineeringHighlights: [
      "Manifest V3 side-panel extension integrating smoothly alongside reading materials",
      "Monorepo architecture with clean separation of shared core logic, UI primitives, and extension scripts",
      "Privacy-first design prioritizing local document storage and client-side processing",
      "End-to-end type safety and automated testing across extension messaging interfaces",
    ],
    previewType: "classmate",
  },
  {
    slug: "legalbridge",
    title: "LegalBridge India",
    category: "Prototypes",
    secondaryCategories: ["AI Products"],
    tagline: "Attorney-Assistance Legal Workflow Prototype",
    summary:
      "Hackathon prototype exploring structured legal analysis, multi-agent workflows, source traceability, and attorney-supervised review using synthetic demonstration datasets.",
    statusBadge: "Hackathon Prototype (Synthetic Data)",
    repository: "https://github.com/JayaSurya404/LegalBridge",
    featured: true,
    techStack: [
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Supabase",
      "AI Agent Workflows",
    ],
    problem:
      "Legal professionals spend countless hours manually cross-referencing multi-page filings, cataloging relevant statutory clauses, and ensuring citations match case arguments without errors.",
    solution:
      "An attorney-in-the-loop review workbench where multi-agent workers ingest case filings, flag relevant clauses, trace each finding directly to its exact snippet, and require attorney approval before exporting.",
    architecture: [
      "Python FastAPI backend executing asynchronous agent workflows and document extraction",
      "SQLAlchemy ORM backed by Supabase PostgreSQL for case dossiers, clauses, and review states",
      "Next.js interactive dashboard with split-view document preview and citation inspector",
      "Designed specifically for research/hackathon experimentation using synthetic legal scenarios",
    ],
    engineeringHighlights: [
      "Multi-agent review pipeline extracting key legal provisions and potential procedural issues",
      "Explicit citation traceability linking generated findings directly back to uploaded source clauses",
      "Attorney-in-the-loop review interface emphasizing human verification rather than autonomous advice",
      "Engineered with synthetic demonstration data to test architecture without compromising real legal records",
    ],
    previewType: "legalbridge",
  },
  {
    slug: "leadnexus",
    title: "LeadNexus",
    category: "Full-Stack",
    secondaryCategories: ["AI Products"],
    tagline: "Full-Stack Lead Intelligence & CRM Platform",
    summary:
      "A complete lead management system featuring custom embed capture, automated campaign attribution, lead qualification scoring, and pipeline analytics.",
    statusBadge: "Full-Stack Application",
    repository: "https://github.com/JayaSurya404/leadnexus",
    featured: true,
    techStack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Supabase",
      "PostgreSQL",
      "REST APIs",
      "Analytics Engine",
    ],
    problem:
      "Growing teams and small businesses frequently drop valuable customer inquiries because web leads fail to preserve marketing attribution, lack automated qualification, and sit idle in email inboxes.",
    solution:
      "LeadNexus provides high-converting capture widgets, automatic UTM attribution tracking, instant lead classification, and an interactive Kanban pipeline for tracking contacts from lead to deal.",
    architecture: [
      "Next.js App Router for high-performance server-rendered analytics and responsive dashboard",
      "Supabase PostgreSQL with Row Level Security (RLS) ensuring strict multi-tenant data isolation",
      "Automated lead scoring pipeline evaluating inbound company size, intent, and campaign channel",
      "Modular REST API for embedding lightweight lead capture forms on any external business site",
    ],
    engineeringHighlights: [
      "Custom lead capture embed widgets with full UTM campaign attribution tracking",
      "Automated lead scoring and intent classification pipeline based on inbound inquiries",
      "Real-time CRM dashboard with customizable pipeline stages, filters, and status recovery",
      "Row-level security policies in Supabase PostgreSQL protecting multi-tenant workspace data",
    ],
    previewType: "leadnexus",
  },
  {
    slug: "skynav-drone",
    title: "SkyNav Drone Automation",
    category: "Prototypes",
    secondaryCategories: ["Full-Stack"],
    tagline: "Autonomous Drone Mission Planning & Fleet Telemetry",
    summary:
      "Full-stack telemetry and mission planning application for simulated autonomous delivery drones, featuring waypoint routing and live spatial telemetry streaming.",
    statusBadge: "Engineering Simulation",
    repository: "https://github.com/JayaSurya404/Drone-Automation-Delivery",
    featured: false,
    techStack: [
      "Python",
      "FastAPI",
      "React",
      "TypeScript",
      "WebSockets",
      "GeoJSON",
      "Tailwind CSS",
    ],
    problem:
      "Autonomous aerial delivery requires coordinating multi-vehicle waypoints, collision avoidance corridors, and continuous telemetry monitoring in a unified operator console.",
    solution:
      "A spatial operations dashboard paired with an asynchronous FastAPI engine that computes valid delivery corridors and pushes mock GPS, altitude, and battery metrics in real-time.",
    architecture: [
      "FastAPI Python service generating geometric flight corridors and simulated drone trajectories",
      "WebSocket streaming channel delivering real-time coordinate updates to the browser",
      "Interactive React map view rendering flight paths, geofenced boundaries, and drone markers",
    ],
    engineeringHighlights: [
      "Dynamic waypoint generation with geofencing and delivery corridor validation",
      "Real-time simulated telemetry streaming over WebSockets to mission control UI",
      "Interactive map interface displaying active drones, battery status, and delivery milestones",
    ],
    previewType: "skynav",
  },
  {
    slug: "textile-business",
    title: "Surya Tex Business Portal",
    category: "Full-Stack",
    secondaryCategories: [],
    tagline: "Modern Digital Catalog & B2B Inquiry Portal",
    summary:
      "High-performance responsive web portal and digital fabric catalog for textile manufacturing, connecting bulk wholesale inquiries directly to sales teams.",
    statusBadge: "Completed Web Application",
    repository: "https://github.com/JayaSurya404/textile-business",
    featured: false,
    techStack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Responsive Design",
      "SEO Architecture",
    ],
    problem:
      "Traditional textile manufacturers often rely on physical swatch books and slow phone communication, making it difficult for commercial buyers to explore textile specs and place requests.",
    solution:
      "A fast, modern digital catalog showcasing fabric weaves, compositions, and colorways with an integrated B2B inquiry flow optimized for quick response times.",
    architecture: [
      "Next.js server-rendered pages for optimal Core Web Vitals and search engine indexing",
      "Structured product data schema with fast category filtering and high-resolution spec cards",
      "Responsive contact and quote request handling with client-side form validation",
    ],
    engineeringHighlights: [
      "Fast-loading responsive product showcase with rich fabric details and category navigation",
      "Integrated B2B inquiry routing connecting wholesale buyers directly to sales",
      "Optimized Core Web Vitals and structured SEO metadata",
    ],
    previewType: "suryatex",
  },
];
