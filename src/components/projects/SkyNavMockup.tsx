"use client";

import { Navigation, Compass, BatteryCharging, Wifi } from "lucide-react";

export function SkyNavMockup() {
  return (
    <div className="w-full h-full min-h-[220px] rounded-lg p-4 bg-surface-secondary/70 border border-surface-border flex flex-col justify-between font-mono text-xs select-none">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-surface-border/60 pb-2.5">
        <div className="flex items-center gap-1.5">
          <Navigation className="w-3.5 h-3.5 text-accent-cyan rotate-45" />
          <span className="text-foreground font-semibold">SkyNav Mission Telemetry</span>
        </div>
        <span className="flex items-center gap-1 text-[10px] text-emerald-400">
          <Wifi className="w-3 h-3" /> WebSocket Live
        </span>
      </div>

      {/* Telemetry Visualizer */}
      <div className="my-2.5 p-3 rounded-lg bg-surface-elevated/80 border border-surface-border/50 flex flex-col gap-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="text-muted flex items-center gap-1">
            <Compass className="w-3.5 h-3.5 text-accent-cyan" /> Drone Fleet ID: #UAV-07
          </span>
          <span className="text-accent-violet">Corridor: CLEAR</span>
        </div>

        <div className="flex items-center justify-between py-1 px-2 rounded bg-surface-secondary/70 text-[11px]">
          <div>
            <div className="text-muted text-[10px]">COORDINATES</div>
            <div className="text-foreground font-semibold">12.9716° N, 77.5946° E</div>
          </div>
          <div className="text-right">
            <div className="text-muted text-[10px]">ALTITUDE / VELOCITY</div>
            <div className="text-accent-cyan font-semibold">118m · 14.2 m/s</div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-surface-border/50 text-[11px] text-muted">
        <span className="flex items-center gap-1 text-emerald-400">
          <BatteryCharging className="w-3.5 h-3.5" /> Battery: 86%
        </span>
        <span className="text-muted">FastAPI + GeoJSON</span>
      </div>
    </div>
  );
}
