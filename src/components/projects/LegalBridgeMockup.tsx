"use client";

import { FileSearch, CheckCircle2, AlertCircle, Link2, Scale } from "lucide-react";

export function LegalBridgeMockup() {
  return (
    <div className="w-full h-full min-h-[220px] rounded-lg p-4 bg-surface-secondary/70 border border-surface-border flex flex-col justify-between font-mono text-xs select-none">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-surface-border/60 pb-2.5">
        <div className="flex items-center gap-1.5">
          <Scale className="w-3.5 h-3.5 text-accent-cyan" />
          <span className="text-foreground font-semibold">LegalBridge Workbench</span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] bg-amber-500/10 text-amber-500 dark:text-amber-400 border border-amber-500/20">
          Synthetic Demo Dataset
        </span>
      </div>

      {/* Analysis & Citation Inspector */}
      <div className="my-2.5 p-3 rounded-lg bg-surface-elevated/80 border border-surface-border/50 flex flex-col gap-2 font-sans">
        <div className="flex items-center justify-between text-xs">
          <span className="text-muted flex items-center gap-1">
            <FileSearch className="w-3 h-3 text-accent-violet" />
            Clause Extraction #082
          </span>
          <span className="text-[10px] font-mono text-accent-cyan flex items-center gap-1">
            <Link2 className="w-3 h-3" /> Traceable Citation
          </span>
        </div>

        <div className="p-2 rounded bg-surface-secondary/80 border border-surface-border/40 text-[11px] text-foreground/80 leading-relaxed font-mono">
          <span className="text-accent-cyan font-semibold">Section 14(b):</span> &quot;Indemnity limit capped at aggregate fees paid over 12 mo...&quot;
        </div>

        <div className="flex items-center gap-2 pt-1 text-[11px]">
          <span className="flex items-center gap-1 text-emerald-400 font-medium">
            <CheckCircle2 className="w-3 h-3" /> Attorney Verified
          </span>
          <span className="text-muted">·</span>
          <span className="text-muted text-[10px]">FastAPI + Supabase backend</span>
        </div>
      </div>

      {/* Footer Disclaimer */}
      <div className="flex items-center justify-between pt-2 border-t border-surface-border/50 text-[10px] text-muted">
        <span className="flex items-center gap-1 text-muted">
          <AlertCircle className="w-3 h-3 text-muted" /> Supervised workflow prototype
        </span>
        <span className="text-accent-violet font-mono">Python / Next.js</span>
      </div>
    </div>
  );
}
