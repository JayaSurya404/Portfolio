"use client";

import { useState } from "react";
import { Check, Copy, Terminal } from "lucide-react";

export function CodeCard() {
  const [copied, setCopied] = useState(false);

  const codeString = `const jayaSurya: DeveloperProfile = {
  focus: "Full-Stack Development",
  interests: [
    "AI-Powered Products",
    "Backend Engineering",
    "Frontend Experiences",
    "Software Architecture"
  ],
  approach: "Understand → Build → Test → Improve",
  status: "Open to engineering opportunities"
};`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(codeString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full rounded-xl overflow-hidden border border-surface-border bg-surface-elevated/90 shadow-2xl backdrop-blur-md font-mono text-xs sm:text-sm">
      {/* Editor Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-surface-secondary/80 border-b border-surface-border">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80" />
          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
          <div className="ml-2 flex items-center gap-1.5 text-muted text-xs">
            <Terminal className="w-3.5 h-3.5 text-accent-cyan" />
            <span className="text-foreground/75 font-sans">jayasurya.profile.ts</span>
          </div>
        </div>
        <button
          onClick={copyToClipboard}
          className="inline-flex items-center gap-1 text-xs text-muted hover:text-accent-cyan transition-colors px-2 py-1 rounded bg-surface-elevated/50 hover:bg-surface-elevated border border-surface-border/50"
          title="Copy code snippet"
          aria-label="Copy code snippet"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-sans">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span className="font-sans">Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Editor Body */}
      <div className="p-4 sm:p-5 overflow-x-auto text-left leading-relaxed">
        <pre className="text-foreground/90">
          <code>
            <span className="text-muted/60 select-none mr-3 sm:mr-4">01</span>
            <span className="text-accent-violet font-semibold">const</span>{" "}
            <span className="text-accent-cyan">jayaSurya</span>
            <span className="text-muted">: </span>
            <span className="text-emerald-400">DeveloperProfile</span>
            <span className="text-muted"> = </span>
            <span className="text-foreground/70">&#123;</span>
            {"\n"}
            <span className="text-muted/60 select-none mr-3 sm:mr-4">02</span>
            {"  "}
            <span className="text-foreground/80">focus</span>
            <span className="text-muted">: </span>
            <span className="text-amber-300">&quot;Full-Stack Development&quot;</span>
            <span className="text-muted">,</span>
            {"\n"}
            <span className="text-muted/60 select-none mr-3 sm:mr-4">03</span>
            {"  "}
            <span className="text-foreground/80">interests</span>
            <span className="text-muted">: [</span>
            {"\n"}
            <span className="text-muted/60 select-none mr-3 sm:mr-4">04</span>
            {"    "}
            <span className="text-amber-300">&quot;AI-Powered Products&quot;</span>
            <span className="text-muted">,</span>
            {"\n"}
            <span className="text-muted/60 select-none mr-3 sm:mr-4">05</span>
            {"    "}
            <span className="text-amber-300">&quot;Backend Engineering&quot;</span>
            <span className="text-muted">,</span>
            {"\n"}
            <span className="text-muted/60 select-none mr-3 sm:mr-4">06</span>
            {"    "}
            <span className="text-amber-300">&quot;Frontend Experiences&quot;</span>
            <span className="text-muted">,</span>
            {"\n"}
            <span className="text-muted/60 select-none mr-3 sm:mr-4">07</span>
            {"    "}
            <span className="text-amber-300">&quot;Software Architecture&quot;</span>
            {"\n"}
            <span className="text-muted/60 select-none mr-3 sm:mr-4">08</span>
            {"  "}
            <span className="text-muted">],</span>
            {"\n"}
            <span className="text-muted/60 select-none mr-3 sm:mr-4">09</span>
            {"  "}
            <span className="text-foreground/80">approach</span>
            <span className="text-muted">: </span>
            <span className="text-emerald-400">&quot;Understand → Build → Test → Improve&quot;</span>
            {"\n"}
            <span className="text-muted/60 select-none mr-3 sm:mr-4">10</span>
            <span className="text-foreground/70">&#125;;</span>
          </code>
        </pre>
      </div>

      {/* Status Bar */}
      <div className="px-4 py-1.5 bg-surface-secondary/40 border-t border-surface-border text-[11px] text-muted flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>TypeScript · strict mode</span>
        </div>
        <span>UTF-8</span>
      </div>
    </div>
  );
}
