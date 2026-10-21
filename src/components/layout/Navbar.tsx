"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Github, Linkedin, Menu, X, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Active section detection
      const sections = ["hero", "about", "projects", "skills", "process", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle Escape key to close mobile menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled
          ? "glass-panel py-3 shadow-lg shadow-black/5"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo / Monogram */}
          <Link
            href="/#hero"
            className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan rounded-lg"
          >
            <div className="w-9 h-9 rounded-lg bg-surface-elevated border border-surface-border flex items-center justify-center font-mono font-bold text-sm tracking-wider text-accent-cyan group-hover:border-accent-cyan/50 shadow-sm transition-colors">
              {siteConfig.monogram}
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight text-foreground group-hover:text-accent-cyan transition-colors">
                {siteConfig.name}
              </span>
              <span className="text-[10px] font-mono text-muted -mt-0.5">
                Digital Engineering
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1 bg-surface-elevated/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-surface-border/70 shadow-sm">
            {siteConfig.navItems.map((item) => {
              const sectionId = item.href.replace("#", "");
              const isActive = activeSection === sectionId;
              return (
                <Link
                  key={item.name}
                  href={`/${item.href}`}
                  className={cn(
                    "text-xs font-medium px-3 py-1.5 rounded-full transition-all duration-200",
                    isActive
                      ? "bg-accent-cyan/15 text-accent-cyan font-semibold"
                      : "text-muted hover:text-foreground hover:bg-surface-secondary/60"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right Action Controls */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-surface-border bg-surface-elevated/70 hover:bg-surface-secondary text-foreground hover:text-accent-cyan transition-colors"
              aria-label="GitHub Profile"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={siteConfig.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-surface-border bg-surface-elevated/70 hover:bg-surface-secondary text-foreground hover:text-accent-cyan transition-colors"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <ThemeToggle />

            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 h-9 px-3.5 text-xs font-semibold rounded-lg bg-accent-cyan text-[#080B12] hover:bg-accent-cyan/90 shadow-[0_0_15px_rgba(99,230,255,0.25)] transition-all"
            >
              <span>Connect</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-surface-border bg-surface-elevated text-foreground hover:text-accent-cyan focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 top-[61px] z-50 bg-background/95 backdrop-blur-xl md:hidden flex flex-col p-6 animate-in fade-in duration-200"
          role="dialog"
          aria-modal="true"
        >
          <div className="flex flex-col gap-2 py-4">
            {siteConfig.navItems.map((item) => (
              <Link
                key={item.name}
                href={`/${item.href}`}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-medium py-3 px-4 rounded-xl border border-surface-border/50 bg-surface-elevated/50 hover:bg-surface-secondary text-foreground hover:text-accent-cyan transition-colors"
              >
                <span>{item.name}</span>
                <ArrowUpRight className="w-4 h-4 text-muted" />
              </Link>
            ))}
          </div>

          <div className="mt-auto pt-6 border-t border-surface-border/60 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-xl border border-surface-border bg-surface-elevated text-foreground hover:text-accent-cyan font-medium text-sm"
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </a>
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 h-11 rounded-xl border border-surface-border bg-surface-elevated text-foreground hover:text-accent-cyan font-medium text-sm"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>

            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-xl bg-accent-cyan text-[#080B12] font-semibold text-sm shadow-[0_0_20px_rgba(99,230,255,0.3)]"
            >
              <span>Have an idea worth building?</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
