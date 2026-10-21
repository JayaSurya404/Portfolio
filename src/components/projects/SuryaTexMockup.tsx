"use client";

import { Sparkles, ShoppingBag, CheckCircle, Tag } from "lucide-react";

export function SuryaTexMockup() {
  return (
    <div className="w-full h-full min-h-[220px] rounded-lg p-4 bg-surface-secondary/70 border border-surface-border flex flex-col justify-between font-mono text-xs select-none">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-surface-border/60 pb-2.5">
        <div className="flex items-center gap-1.5">
          <Tag className="w-3.5 h-3.5 text-accent-cyan" />
          <span className="text-foreground font-semibold">Surya Tex Catalog Spec</span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20">
          B2B Portal
        </span>
      </div>

      {/* Fabric Spec Card */}
      <div className="my-2.5 p-3 rounded-lg bg-surface-elevated/80 border border-surface-border/50 flex flex-col gap-2 font-sans">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-foreground">Combed Cotton Ring-Spun 40s</span>
          <span className="text-emerald-400 font-mono text-[10px] flex items-center gap-1">
            <CheckCircle className="w-3 h-3" /> In Production
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
          <div className="p-1.5 rounded bg-surface-secondary/70">
            <span className="text-muted block text-[10px]">GSM & WEAVE</span>
            <span className="text-foreground/90 font-medium">180 GSM · Single Jersey</span>
          </div>
          <div className="p-1.5 rounded bg-surface-secondary/70">
            <span className="text-muted block text-[10px]">EXPORT COMPLIANCE</span>
            <span className="text-accent-cyan font-medium">OEKO-TEX Standard</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-surface-border/50 text-[11px] text-muted">
        <span className="flex items-center gap-1 text-foreground/80">
          <ShoppingBag className="w-3.5 h-3.5 text-accent-violet" /> Wholesale Inquiry Pipeline
        </span>
        <span className="text-muted">Next.js · SEO Optimized</span>
      </div>
    </div>
  );
}
