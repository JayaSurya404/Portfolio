export interface WorkflowStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  icon: "search" | "layout" | "cpu" | "check-circle";
}

export const workflowSteps: WorkflowStep[] = [
  {
    step: "01",
    title: "Understand",
    subtitle: "Clarify problem, requirements & constraints",
    description:
      "Before writing code, I deconstruct the core challenge. What problem are we solving? Who is using it? What are the edge cases, technical constraints, and data requirements?",
    details: [
      "Clarify user needs & essential product goals",
      "Identify technical constraints & dependency limits",
      "Establish scope & measurable engineering criteria",
    ],
    icon: "search",
  },
  {
    step: "02",
    title: "Design",
    subtitle: "Plan architecture, schemas & user flows",
    description:
      "A great system starts with intentional design. I map out component hierarchies, API contracts, database schemas, and state transitions to ensure a solid foundation.",
    details: [
      "Define database schemas, relationships & RLS policies",
      "Architect REST/WebSocket contracts and payload shapes",
      "Draft clean component hierarchies and responsive UX layouts",
    ],
    icon: "layout",
  },
  {
    step: "03",
    title: "Build",
    subtitle: "Implement interface, backend & integrations",
    description:
      "Bringing the design to life with clean, modular code. I connect user interfaces to robust backends, integrate external APIs (like Gemini Live or Twilio), and build type-safe features.",
    details: [
      "Implement typed frontend components and responsive styling",
      "Build secure backend endpoints, middleware & auth flows",
      "Integrate third-party APIs, real-time streams, or AI models",
    ],
    icon: "cpu",
  },
  {
    step: "04",
    title: "Test & Improve",
    subtitle: "Validate safety, responsiveness & performance",
    description:
      "Software isn't finished when it runs once—it's finished when it's resilient. I test responsive layouts, check TypeScript errors, eliminate console warnings, and refine UX details.",
    details: [
      "Run TypeScript strict checks and automated linting",
      "Inspect responsive behavior across mobile, tablet & desktop",
      "Optimize rendering performance, accessibility & error handling",
    ],
    icon: "check-circle",
  },
];
