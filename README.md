# Jaya Surya — Digital Engineering Portfolio

A modern, production-ready developer portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Motion**.

Personal branding, technical architecture, and project showcases are verified against Jaya Surya's real GitHub repositories and public profiles.

---

## 🌟 Highlights & Features

- **Personal Brand & Positioning**: Full-Stack Developer | Software Engineering | AI-Powered Products.
- **Strictly Verified Information**: No fabricated jobs, fake metrics, or unverified claims. All projects link directly to real GitHub source repositories.
- **Custom Interactive Architecture Mockups**: Beautiful, purpose-built UI/CSS mockups illustrating each project's architecture:
  - **VoiceNexus**: Twilio ⇄ Gemini Live bidirectional audio stream with real-time waveform.
  - **ClassMate AI**: Manifest V3 Chrome side-panel study copilot with local-first privacy.
  - **LegalBridge India**: Structured multi-agent legal review workbench with citation traceability (synthetic dataset prototype).
  - **LeadNexus**: Full-stack CRM lead pipeline with UTM attribution and automated scoring.
  - **SkyNav**: Drone mission planning & simulated telemetry stream over WebSockets.
  - **Surya Tex**: High-performance B2B digital textile catalog & inquiry portal.
- **Dedicated Case Study Pages (`/projects/[slug]`)**: In-depth problem, solution, architecture notes, and engineering highlights for each project with static pre-rendering (`generateStaticParams`).
- **Dark-First Theme with Light Mode**: Fully-crafted dark theme (`#080B12`) and intentional light theme with `next-themes` and zero hydration mismatches.
- **Engineering Mindset Section**: Editorial breakdown of the 4-stage process: *Understand → Design → Build → Test & Improve*.
- **Responsive & Accessible**: Mobile-first navigation with keyboard Escape-key support, semantic HTML, and `prefers-reduced-motion` compliance.
- **Zero Environment Variables Required**: Runs completely out of the box with no paid APIs, database setup, or secret keys needed to render.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/) (Strict Mode)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Animations**: [Motion for React](https://motion.dev/)
- **Theme**: [next-themes](https://github.com/pacocoursey/next-themes)
- **Deployment**: [Vercel](https://vercel.com/)

---

## 📂 Project Architecture

```
src/
├── app/
│   ├── globals.css              # Custom tokens, engineering grid & theme variables
│   ├── layout.tsx               # Root layout, fonts, ThemeProvider & metadata
│   ├── page.tsx                 # Unified homepage aggregating all sections
│   ├── not-found.tsx            # Custom 404 page
│   └── projects/
│       └── [slug]/
│           └── page.tsx         # Static pre-rendered case study detail page
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx           # Sticky nav, active indicator, mobile menu
│   │   ├── Footer.tsx           # Editorial footer with quick links & dynamic year
│   │   ├── ScrollProgress.tsx   # Top scroll percentage indicator
│   │   ├── ThemeProvider.tsx    # Next-themes client wrapper
│   │   └── ThemeToggle.tsx      # Smooth dark/light mode toggle
│   ├── projects/
│   │   ├── ProjectCard.tsx      # Card with tech chips, source link & case study
│   │   ├── ProjectMockup.tsx    # Mockup renderer dispatcher
│   │   ├── VoiceNexusMockup.tsx # Voice streaming & waveform preview
│   │   ├── ClassMateAIMockup.tsx# Chrome extension side-panel preview
│   │   ├── LegalBridgeMockup.tsx# Legal citation review preview
│   │   ├── LeadNexusMockup.tsx  # CRM attribution & pipeline preview
│   │   ├── SkyNavMockup.tsx     # Drone telemetry preview
│   │   └── SuryaTexMockup.tsx   # Textile catalog spec preview
│   ├── sections/
│   │   ├── HeroSection.tsx      # Memorable first viewport & interactive code card
│   │   ├── AboutSection.tsx     # Engineering values & problem-solving philosophy
│   │   ├── ProjectsSection.tsx  # Filterable project showcase
│   │   ├── SkillsSection.tsx    # Categorized technical competencies
│   │   ├── WorkflowSection.tsx  # 4-stage engineering lifecycle
│   │   └── ContactSection.tsx   # Verified contact channels (LinkedIn, GitHub)
│   └── ui/
│       ├── Badge.tsx            # Reusable pill badge
│       ├── Button.tsx           # Button primitives with variants
│       └── CodeCard.tsx         # Interactive TypeScript profile snippet
└── data/
    ├── site.ts                  # Centralized profile, status, socials & nav data
    ├── projects.ts              # Verified project repository information & specs
    ├── skills.ts                # Technical competencies grouped by domain
    └── workflow.ts              # Engineering approach steps
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (tested on Node v24)
- npm, pnpm, or yarn

### Installation & Local Development

1. Clone or navigate to the repository directory:
   ```bash
   cd Portfolio
   ```

2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🧪 Build & Type Validation

To validate the production bundle and type safety locally:

```bash
# Type check & production bundle build
npm run build

# Start production server locally
npm run start
```

---

## 🌐 Deploying to Vercel

This portfolio is configured to deploy directly to Vercel with zero extra infrastructure:

1. Push this repository to your GitHub account (`https://github.com/JayaSurya404/portfolio`).
2. Log in to [Vercel](https://vercel.com/) and click **"Add New Project"**.
3. Select and import the repository.
4. Keep the default settings:
   - **Framework Preset**: Next.js
   - **Root Directory**: `./`
   - **Build Command**: `next build`
   - **Output Directory**: `.next`
   - **Environment Variables**: *None needed*
5. Click **"Deploy"**. Your portfolio will be live in under a minute with global CDN edge performance, automatic SSL, and instant preview branches!

---

## ✏️ Customization

All personal details, socials, and project entries are centralized in `src/data/`:
- **Personal Bio & Status**: Edit `src/data/site.ts`
- **Projects & Repositories**: Edit `src/data/projects.ts`
- **Technical Skills**: Edit `src/data/skills.ts`
- **Process Steps**: Edit `src/data/workflow.ts`
