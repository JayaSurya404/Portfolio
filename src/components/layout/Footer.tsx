"use client";

import Link from "next/link";
import { Github, Linkedin, ArrowUp } from "lucide-react";
import { siteConfig } from "@/data/site";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full border-t border-surface-border bg-surface-elevated/40 backdrop-blur-sm text-xs font-mono">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand & Tagline */}
          <div className="flex flex-col items-center md:items-start gap-1">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-foreground text-sm tracking-tight font-sans">
                {siteConfig.name}
              </span>
              <span className="text-muted/60">/</span>
              <span className="text-accent-cyan text-xs">Digital Engineering</span>
            </div>
            <p className="text-muted text-[11px] text-center md:text-left">
              Designed with intent. Built with code.
            </p>
          </div>

          {/* Quick Nav Links */}
          <div className="flex flex-wrap items-center justify-center gap-4 text-muted">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.name}
                href={`/${item.href}`}
                className="hover:text-accent-cyan transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Socials & Back To Top */}
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-surface-border bg-surface-elevated hover:bg-surface-secondary text-foreground hover:text-accent-cyan transition-colors"
              aria-label="GitHub Profile"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-surface-border bg-surface-elevated hover:bg-surface-secondary text-foreground hover:text-accent-cyan transition-colors"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <button
              onClick={scrollToTop}
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg border border-surface-border bg-surface-elevated hover:bg-surface-secondary text-muted hover:text-accent-cyan transition-colors ml-1"
              aria-label="Back to top"
              title="Back to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom copyright notice */}
        <div className="mt-8 pt-4 border-t border-surface-border/40 flex flex-col sm:flex-row items-center justify-between text-[11px] text-muted/80 gap-2">
          <span>© {currentYear} {siteConfig.name}. All verified projects linked to source.</span>
          <span className="text-muted/60">Vercel Ready · TypeScript Strict · Next.js App Router</span>
        </div>
      </div>
    </footer>
  );
}
