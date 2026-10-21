"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Sparkles, Terminal, Code2, Database, Bot } from "lucide-react";
import { siteConfig } from "@/data/site";
import { CodeCard } from "@/components/ui/CodeCard";

export function HeroSection() {
  const [avatarError, setAvatarError] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-[92vh] pt-28 sm:pt-36 pb-16 flex flex-col justify-center overflow-hidden bg-engineering-grid"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-radial-gradient pointer-events-none blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Typography & Intent */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Status Pill */}
            {siteConfig.status.available && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-cyan/25 bg-surface-elevated/80 backdrop-blur-md mb-6 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-cyan opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-cyan" />
                </span>
                <span className="text-xs font-mono text-foreground/90 font-medium">
                  {siteConfig.status.label}
                </span>
              </div>
            )}

            {/* Eyebrow */}
            <div className="text-xs sm:text-sm font-mono tracking-widest text-accent-cyan uppercase mb-3 font-semibold">
              {siteConfig.eyebrow}
            </div>

            {/* Prominent Name */}
            <div className="flex items-center gap-3 mb-2">
              <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-accent-cyan/40 bg-surface-elevated shrink-0 shadow-md">
                {!avatarError ? (
                  <Image
                    src={siteConfig.avatar}
                    alt={siteConfig.name}
                    width={48}
                    height={48}
                    className="object-cover"
                    onError={() => setAvatarError(true)}
                    priority
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-mono font-bold text-accent-cyan bg-surface-secondary">
                    {siteConfig.monogram}
                  </div>
                )}
              </div>
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground">
                {siteConfig.name}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-foreground leading-[1.1] mb-6">
              Building ideas into{" "}
              <span className="text-gradient">real software.</span>
            </h1>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-muted max-w-2xl leading-relaxed mb-8">
              {siteConfig.description}
            </p>

            {/* Call to Actions */}
            <div className="flex flex-wrap items-center gap-3.5 mb-8 w-full sm:w-auto">
              <Link
                href="/#projects"
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-accent-cyan text-[#080B12] hover:bg-accent-cyan/90 font-semibold text-sm shadow-[0_0_20px_rgba(99,230,255,0.3)] hover:shadow-[0_0_30px_rgba(99,230,255,0.45)] transition-all"
              >
                <span>Explore My Work</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl border border-surface-border bg-surface-elevated hover:bg-surface-secondary text-foreground hover:text-accent-cyan font-medium text-sm transition-all"
              >
                <span>Let&apos;s Connect</span>
              </Link>

              {/* Direct Social Links */}
              <div className="flex items-center gap-2 ml-auto sm:ml-2">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-surface-border bg-surface-elevated/70 hover:bg-surface-secondary text-foreground hover:text-accent-cyan transition-colors"
                  aria-label="GitHub Profile"
                  title="GitHub Profile"
                >
                  <Github className="w-4 h-4" />
                </a>

                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-surface-border bg-surface-elevated/70 hover:bg-surface-secondary text-foreground hover:text-accent-cyan transition-colors"
                  aria-label="LinkedIn Profile"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Engineering Stack Chips */}
            <div className="flex items-center gap-2 text-xs font-mono text-muted/80">
              <span className="text-foreground/70 font-semibold">Core Stack:</span>
              <span className="px-2 py-0.5 rounded bg-surface-secondary border border-surface-border">Next.js</span>
              <span className="px-2 py-0.5 rounded bg-surface-secondary border border-surface-border">TypeScript</span>
              <span className="px-2 py-0.5 rounded bg-surface-secondary border border-surface-border">FastAPI / Node</span>
              <span className="px-2 py-0.5 rounded bg-surface-secondary border border-surface-border">Supabase</span>
            </div>
          </div>

          {/* Right Column: Custom Animated Engineering Composition */}
          <div className="lg:col-span-5 relative flex flex-col items-center">
            {/* Ambient Radial Backing */}
            <div className="absolute inset-0 bg-gradient-to-tr from-accent-cyan/10 via-accent-violet/10 to-transparent rounded-2xl filter blur-2xl -z-10" />

            {/* Central Code Editor Card */}
            <CodeCard />

            {/* Floating Architecture Badges */}
            <div className="w-full mt-4 grid grid-cols-3 gap-2.5">
              <div className="p-2.5 rounded-xl border border-surface-border bg-surface-elevated/80 backdrop-blur-sm flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-accent-cyan/10 text-accent-cyan flex items-center justify-center shrink-0">
                  <Code2 className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-muted">FRONTEND</div>
                  <div className="text-xs font-semibold text-foreground">Type-Safe UI</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl border border-surface-border bg-surface-elevated/80 backdrop-blur-sm flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-accent-violet/10 text-accent-violet flex items-center justify-center shrink-0">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-muted">BACKEND</div>
                  <div className="text-xs font-semibold text-foreground">APIs & SQL</div>
                </div>
              </div>

              <div className="p-2.5 rounded-xl border border-surface-border bg-surface-elevated/80 backdrop-blur-sm flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-mono text-muted">AI SYSTEMS</div>
                  <div className="text-xs font-semibold text-foreground">Gemini & Tools</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Scroll Cue */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1.5 text-muted/60 hover:text-accent-cyan transition-colors">
        <span className="text-[10px] font-mono tracking-widest uppercase">Scroll</span>
        <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
      </div>
    </section>
  );
}
