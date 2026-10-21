"use client";

import { ShieldCheck, BookOpen, Layers, Sparkles, Pin } from "lucide-react";

export function ClassMateAIMockup() {
  return (
    <div className="w-full h-full min-h-[220px] rounded-lg p-4 bg-surface-secondary/70 border border-surface-border flex flex-col justify-between font-mono text-xs select-none">
      {/* Extension Browser Chrome */}
      <div className="flex items-center justify-between border-b border-surface-border/60 pb-2.5">
        <div className="flex items-center gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-accent-violet" />
          <span className="text-foreground font-semibold flex items-center gap-1">
            <Layers className="w-3.5 h-3.5 text-accent-violet" />
            ClassMate SidePanel
          </span>
          <span className="text-[10px] px-1.5 py-0.2 rounded bg-surface-elevated text-muted border border-surface-border">
            Manifest V3
          </span>
        </div>
        <span className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          <ShieldCheck className="w-3 h-3" /> Local-First Storage
        </span>
      </div>

      {/* Copilot Active Workspace */}
      <div className="my-2.5 p-3 rounded-lg bg-surface-elevated/80 border border-surface-border/50 flex flex-col gap-2 font-sans">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-foreground/90 font-medium">
            <BookOpen className="w-3.5 h-3.5 text-accent-cyan" />
            <span>Active Doc: Distributed Systems Ch. 4</span>
          </div>
          <span className="text-[10px] font-mono text-accent-violet flex items-center gap-0.5">
            <Pin className="w-2.5 h-2.5" /> Pinned
          </span>
        </div>

        <div className="p-2 rounded bg-surface-secondary/80 border border-surface-border/40 text-[11px] text-foreground/80 leading-relaxed">
          <div className="flex items-center gap-1 text-accent-cyan font-mono text-[10px] mb-1 font-semibold">
            <Sparkles className="w-3 h-3" /> Real-time Synthesis
          </div>
          Vector clocks resolve concurrent state updates without centralized wall clocks.
        </div>
      </div>

      {/* Extension Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-surface-border/50 text-[11px] text-muted font-mono">
        <span>Monorepo: shared-types · ui · worker</span>
        <span className="text-accent-cyan">0 cloud syncs needed</span>
      </div>
    </div>
  );
}
