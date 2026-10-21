"use client";

import { Mic, Radio, Volume2, Activity, PhoneCall } from "lucide-react";

export function VoiceNexusMockup() {
  return (
    <div className="w-full h-full min-h-[220px] rounded-lg p-4 bg-surface-secondary/70 border border-surface-border flex flex-col justify-between font-mono text-xs overflow-hidden select-none">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-surface-border/60 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-foreground font-semibold flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-accent-cyan" />
            Twilio ⇄ Gemini Live Stream
          </span>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20">
          Latency: ~48ms
        </span>
      </div>

      {/* Waveform Visualizer */}
      <div className="my-3 py-3 px-3 rounded-lg bg-surface-elevated/80 border border-surface-border/50 flex flex-col gap-2">
        <div className="flex items-center justify-between text-[11px] text-muted">
          <span className="flex items-center gap-1 text-foreground/80">
            <Mic className="w-3.5 h-3.5 text-accent-cyan" /> Bi-directional Audio Stream
          </span>
          <span className="text-accent-cyan font-mono">16kHz PCM / μ-law</span>
        </div>

        {/* Dynamic Waveform Bars */}
        <div className="flex items-center justify-center gap-1 sm:gap-1.5 h-12 pt-1">
          {[
            "h-4", "h-7", "h-10", "h-6", "h-11", "h-8", "h-12", "h-9", "h-11", "h-5", "h-10",
            "h-8", "h-12", "h-7", "h-10", "h-5", "h-9", "h-11", "h-6", "h-8", "h-4"
          ].map((h, i) => (
            <div
              key={i}
              className={`w-1 sm:w-1.5 rounded-full bg-gradient-to-t from-accent-cyan via-accent-violet to-accent-cyan ${h} animate-pulse`}
              style={{ animationDelay: `${(i * 90) % 800}ms` }}
            />
          ))}
        </div>
      </div>

      {/* Transcript & State Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-surface-border/50 text-[11px] text-muted">
        <div className="flex items-center gap-1.5 text-foreground/75 truncate max-w-[70%]">
          <Volume2 className="w-3.5 h-3.5 text-accent-violet shrink-0" />
          <span className="truncate">&quot;Connecting to requested inquiry regarding enterprise rollout...&quot;</span>
        </div>
        <span className="flex items-center gap-1 text-emerald-400 font-sans text-[11px]">
          <Activity className="w-3 h-3" /> Active Call
        </span>
      </div>
    </div>
  );
}
