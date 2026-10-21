export interface NavItem {
  name: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  monogram: string;
  role: string;
  tagline: string;
  eyebrow: string;
  description: string;
  intro: string;
  mindset: string;
  status: {
    available: boolean;
    label: string;
  };
  socials: {
    github: string;
    linkedin: string;
    email?: string;
  };
  avatar: string;
  navItems: NavItem[];
}

export const siteConfig: SiteConfig = {
  name: "Jaya Surya",
  monogram: "JS",
  role: "Full-Stack Developer | Software Engineering | AI-Powered Products",
  eyebrow: "FULL-STACK DEVELOPMENT · AI-POWERED PRODUCTS",
  tagline: "Building ideas into real software.",
  description:
    "I build thoughtful digital experiences, full-stack applications, and AI-powered products—with a focus on clean interfaces, reliable engineering, and useful solutions.",
  intro:
    "I'm a developer who enjoys turning ideas into practical software. I work across frontend development, backend APIs, authentication, database design, testing, and AI integrations. I enjoy understanding a problem, designing a solution, building the complete product, and continuously improving the engineering behind it.",
  mindset: "Understand → Design → Build → Test → Improve",
  status: {
    available: true,
    label: "Open to software engineering opportunities",
  },
  socials: {
    github: "https://github.com/JayaSurya404",
    linkedin: "https://www.linkedin.com/in/jayasurya404/",
    // Email is optional and can be configured here once verified
    email: undefined,
  },
  avatar: "https://github.com/JayaSurya404.png",
  navItems: [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Process", href: "#process" },
    { name: "Contact", href: "#contact" },
  ],
};
