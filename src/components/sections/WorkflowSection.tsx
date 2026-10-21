"use client";

import { workflowSteps } from "@/data/workflow";
import { Search, Layout, Cpu, CheckCircle2 } from "lucide-react";

export function WorkflowSection() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "search":
        return <Search className="w-5 h-5 text-accent-cyan" />;
      case "layout":
        return <Layout className="w-5 h-5 text-accent-violet" />;
      case "cpu":
        return <Cpu className="w-5 h-5 text-emerald-400" />;
      case "check-circle":
        return <CheckCircle2 className="w-5 h-5 text-accent-cyan" />;
      default:
        return <CheckCircle2 className="w-5 h-5 text-accent-cyan" />;
    }
  };

  return (
    <section id="process" className="py-24 sm:py-32 relative border-t border-surface-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-mono tracking-widest text-accent-cyan uppercase mb-2 block">
            04 / ENGINEERING PROCESS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            How I build <span className="text-gradient">practical software.</span>
          </h2>
          <p className="mt-3 text-base text-muted">
            Rather than jumping straight to ungrounded code, I follow a disciplined 4-stage engineering lifecycle to deliver reliable, maintainable systems.
          </p>
        </div>

        {/* 4 Connected Cards Process */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {workflowSteps.map((step, idx) => (
            <div
              key={step.step}
              className="relative p-6 rounded-2xl border border-surface-border bg-surface-elevated/70 backdrop-blur-sm card-hover flex flex-col justify-between"
            >
              <div>
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-2xl font-extrabold text-accent-cyan">
                    {step.step}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-surface-secondary border border-surface-border flex items-center justify-center">
                    {getIcon(step.icon)}
                  </div>
                </div>

                <h3 className="text-lg font-bold text-foreground mb-1">
                  {step.title}
                </h3>
                <p className="text-xs font-mono text-accent-violet mb-3">
                  {step.subtitle}
                </p>

                <p className="text-xs text-muted leading-relaxed mb-5">
                  {step.description}
                </p>
              </div>

              {/* Concrete Action Points */}
              <div className="pt-4 border-t border-surface-border/50 space-y-2">
                {step.details.map((detail, dIdx) => (
                  <div key={dIdx} className="flex items-start gap-1.5 text-[11px] text-foreground/80 font-sans">
                    <span className="text-accent-cyan font-bold leading-none mt-0.5">›</span>
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
