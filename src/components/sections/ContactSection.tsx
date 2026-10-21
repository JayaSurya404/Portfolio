"use client";

import { useState } from "react";
import { Linkedin, Github, ArrowUpRight, MessageSquare, Mail, Copy, Check, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/site";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  // If email is configured in siteConfig, allow quick copying or mailto
  const handleCopyEmail = () => {
    if (siteConfig.socials.email) {
      navigator.clipboard.writeText(siteConfig.socials.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 relative border-t border-surface-border/60 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-radial-gradient pointer-events-none blur-3xl -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-14 rounded-3xl border border-surface-border bg-surface-elevated/80 backdrop-blur-xl shadow-2xl relative overflow-hidden text-center flex flex-col items-center">
          {/* Subtle gradient border line at top */}
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent-cyan via-accent-violet to-accent-cyan" />

          {/* Section Indicator */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan text-xs font-mono mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>05 / GET IN TOUCH</span>
          </div>

          {/* Main Headline */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-foreground max-w-2xl leading-tight">
            Have an idea <span className="text-gradient">worth building?</span>
          </h2>

          {/* Supporting Text */}
          <p className="mt-4 text-base sm:text-lg text-muted max-w-xl leading-relaxed">
            I&apos;m interested in building useful products, solving engineering problems, and connecting with people who enjoy creating meaningful software.
          </p>

          {/* Verified Contact Channels */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4 w-full sm:w-auto">
            {/* LinkedIn CTA */}
            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-xl bg-accent-cyan text-[#080B12] hover:bg-accent-cyan/90 font-semibold text-sm shadow-[0_0_20px_rgba(99,230,255,0.3)] hover:shadow-[0_0_30px_rgba(99,230,255,0.5)] transition-all"
            >
              <Linkedin className="w-4 h-4" />
              <span>Connect on LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            {/* GitHub CTA */}
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl border border-surface-border bg-surface-secondary hover:bg-surface-elevated text-foreground hover:text-accent-cyan font-medium text-sm transition-all"
            >
              <Github className="w-4 h-4" />
              <span>View GitHub Code</span>
            </a>

            {/* Email (If configured) */}
            {siteConfig.socials.email && (
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl border border-surface-border bg-surface-secondary hover:bg-surface-elevated text-foreground font-medium text-sm transition-all"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-emerald-400">Email Copied!</span>
                  </>
                ) : (
                  <>
                    <Mail className="w-4 h-4 text-accent-cyan" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Verified Identity Stamp */}
          <div className="mt-10 pt-6 border-t border-surface-border/60 flex items-center gap-2 text-xs font-mono text-muted/70">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span>Direct contact links verified to Jaya Surya’s official profiles</span>
          </div>
        </div>
      </div>
    </section>
  );
}
