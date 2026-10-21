"use client";

import { CheckCircle2, Layers, Cpu, Database, Sparkles, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/site";

export function AboutSection() {
  const pillars = [
    {
      icon: <Layers className="w-5 h-5 text-accent-cyan" />,
      title: "Complete Product Engineering",
      description:
        "I don't stop at building pretty mockups. I connect frontend interfaces to real backend services, handle asynchronous lifecycles, and design practical full-stack systems.",
    },
    {
      icon: <Database className="w-5 h-5 text-accent-violet" />,
      title: "APIs, Auth & Data Integrity",
      description:
        "From REST endpoints and WebSocket streams to Supabase PostgreSQL schemas, JWT tokens, and Row-Level Security, I design solid contracts that keep data secure and reliable.",
    },
    {
      icon: <Cpu className="w-5 h-5 text-emerald-400" />,
      title: "Applied AI & Agent Workflows",
      description:
        "I explore how AI can deliver genuine utility—whether that's real-time voice latency bridges with Gemini Live, traceable legal analysis agents, or local-first study tools.",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-accent-cyan" />,
      title: "Test, Type & Refine",
      description:
        "Building practical software means catching edge cases early. Strict TypeScript types, component isolation, responsive checks, and continuous code improvement.",
    },
  ];

  return (
    <section id="about" className="py-24 sm:py-32 relative border-t border-surface-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start max-w-3xl mb-16">
          <span className="text-xs font-mono tracking-widest text-accent-cyan uppercase mb-2">
            01 / ABOUT MY WORK
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            Turning problem statements into <span className="text-gradient">practical software.</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            {siteConfig.intro}
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {pillars.map((pillar, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl border border-surface-border bg-surface-elevated/70 backdrop-blur-sm card-hover flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-xl bg-surface-secondary border border-surface-border flex items-center justify-center mb-5 shadow-sm">
                  {pillar.icon}
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {pillar.description}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-surface-border/50 flex items-center gap-2 text-xs font-mono text-muted/80">
                <CheckCircle2 className="w-3.5 h-3.5 text-accent-cyan" />
                <span>Verified in public repositories</span>
              </div>
            </div>
          ))}
        </div>

        {/* Engineering Philosophy Banner */}
        <div className="p-8 rounded-2xl border border-surface-border bg-gradient-to-r from-surface-elevated via-surface-secondary to-surface-elevated flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-xs font-mono text-accent-cyan uppercase tracking-wider mb-1">
              Engineering Mindset
            </div>
            <div className="text-xl sm:text-2xl font-bold text-foreground">
              {siteConfig.mindset}
            </div>
            <p className="text-sm text-muted mt-1 max-w-xl">
              Every project is an opportunity to clarify constraints, build cleanly, test thoroughly, and refine engineering details.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-surface-elevated border border-surface-border text-foreground/90">
              No Fabricated Experience
            </span>
            <span className="text-xs font-mono px-3 py-1.5 rounded-lg bg-accent-cyan/10 border border-accent-cyan/25 text-accent-cyan">
              Source-Verified Code
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
