"use client";

import { Target, Users, TrendingUp, Filter, CheckCircle } from "lucide-react";

export function LeadNexusMockup() {
  return (
    <div className="w-full h-full min-h-[220px] rounded-lg p-4 bg-surface-secondary/70 border border-surface-border flex flex-col justify-between font-mono text-xs select-none">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-surface-border/60 pb-2.5">
        <div className="flex items-center gap-1.5">
          <Target className="w-3.5 h-3.5 text-accent-cyan" />
          <span className="text-foreground font-semibold">LeadNexus Pipeline</span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20">
          utm_source=direct_api
        </span>
      </div>

      {/* Pipeline Cards */}
      <div className="my-2.5 grid grid-cols-3 gap-2">
        <div className="p-2 rounded bg-surface-elevated/90 border border-surface-border/50 flex flex-col gap-1">
          <span className="text-[10px] text-muted">Captured</span>
          <span className="text-sm font-semibold text-foreground">Inbound</span>
          <span className="text-[10px] text-accent-cyan">Form embed</span>
        </div>
        <div className="p-2 rounded bg-surface-elevated/90 border border-accent-cyan/30 flex flex-col gap-1">
          <span className="text-[10px] text-accent-cyan font-semibold">Qualified</span>
          <span className="text-sm font-semibold text-foreground">High Intent</span>
          <span className="text-[10px] text-emerald-400">Score: 92/100</span>
        </div>
        <div className="p-2 rounded bg-surface-elevated/90 border border-surface-border/50 flex flex-col gap-1">
          <span className="text-[10px] text-muted">Recovery</span>
          <span className="text-sm font-semibold text-foreground">Auto-Seq</span>
          <span className="text-[10px] text-accent-violet">Scheduled</span>
        </div>
      </div>

      {/* Attribution & RLS Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-surface-border/50 text-[11px] text-muted">
        <span className="flex items-center gap-1 text-foreground/80">
          <TrendingUp className="w-3.5 h-3.5 text-accent-cyan" /> Next.js App Router + Supabase RLS
        </span>
        <span className="text-emerald-400 font-sans flex items-center gap-1">
          <CheckCircle className="w-3 h-3" /> Multi-tenant
        </span>
      </div>
    </div>
  );
}
