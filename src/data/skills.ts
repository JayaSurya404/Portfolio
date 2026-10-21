export interface SkillItem {
  name: string;
  description?: string;
  iconName?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  accentColor: string; // "cyan" | "violet" | "blue" | "emerald"
  skills: SkillItem[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages used for backend logic, application interfaces, and database queries.",
    accentColor: "cyan",
    skills: [
      { name: "TypeScript", description: "Strict static typing across full-stack applications & monorepos" },
      { name: "JavaScript", description: "Modern ES6+ asynchronous programming & DOM APIs" },
      { name: "Python", description: "FastAPI services, AI workflows, and automation scripts" },
      { name: "SQL", description: "Relational schema design, queries, indexes, and migrations" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    description: "Building responsive, accessible, and high-performance user interfaces.",
    accentColor: "violet",
    skills: [
      { name: "Next.js", description: "App Router, Server Components, SSR/SSG, and dynamic routing" },
      { name: "React", description: "Modern functional components, custom hooks, and state management" },
      { name: "Tailwind CSS", description: "Utility-first design systems, responsive layouts, and tokens" },
      { name: "HTML5 & CSS3", description: "Semantic markup, modern layout models, and fluid typography" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    description: "Architecting reliable server endpoints, asynchronous services, and secure communication.",
    accentColor: "cyan",
    skills: [
      { name: "Node.js", description: "Server runtimes, event loops, and asynchronous I/O" },
      { name: "Express.js", description: "Modular HTTP middleware, routing, and controller architecture" },
      { name: "FastAPI", description: "High-performance asynchronous Python REST APIs and OpenAPI specs" },
      { name: "REST APIs", description: "Structured endpoint contracts, status codes, and error payloads" },
    ],
  },
  {
    id: "databases",
    title: "Databases & Storage",
    description: "Managing persistent application data, relational models, and document structures.",
    accentColor: "emerald",
    skills: [
      { name: "PostgreSQL", description: "Relational tables, foreign keys, triggers, and transactions" },
      { name: "Supabase", description: "Managed PostgreSQL, Row-Level Security (RLS), and Realtime events" },
      { name: "MongoDB", description: "Document-oriented schemas and collection modeling" },
    ],
  },
  {
    id: "concepts",
    title: "Engineering Concepts",
    description: "System design principles, security patterns, and software architecture practices.",
    accentColor: "violet",
    skills: [
      { name: "API Design & Integration", description: "Clean client-server contracts and third-party integrations" },
      { name: "Auth & Authorization", description: "Session security, JWT tokens, and Role-Based Access Control" },
      { name: "Database Schema Design", description: "Normalization, relationships, and data integrity constraints" },
      { name: "Testing & Validation", description: "Type safety, unit checks, responsive QA, and edge case handling" },
      { name: "Monorepos & Modular Design", description: "Shared packages, clean dependencies, and isolated modules" },
      { name: "AI Integrations & Agents", description: "Streaming voice, LLM tool-calling, and trace-linked workflows" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Deployment",
    description: "Development environments, version control, and cloud deployment pipelines.",
    accentColor: "cyan",
    skills: [
      { name: "Git & GitHub", description: "Branching workflows, version control, and pull requests" },
      { name: "Postman", description: "API testing, endpoint simulation, and request debugging" },
      { name: "pnpm & npm", description: "Fast package management and workspace workspace links" },
      { name: "Vercel", description: "Continuous integration, edge deployments, and production hosting" },
      { name: "VS Code", description: "Primary development workspace, debugging, and extensions" },
    ],
  },
];
