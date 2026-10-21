"use client";

import { Code2, Layout, Server, Database, Sparkles, Wrench, CheckCircle } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { Badge } from "@/components/ui/Badge";

export function SkillsSection() {
  const getCategoryIcon = (id: string) => {
    switch (id) {
      case "languages":
        return <Code2 className="w-4 h-4 text-accent-cyan" />;
      case "frontend":
        return <Layout className="w-4 h-4 text-accent-violet" />;
      case "backend":
        return <Server className="w-4 h-4 text-accent-cyan" />;
      case "databases":
        return <Database className="w-4 h-4 text-emerald-400" />;
      case "concepts":
        return <Sparkles className="w-4 h-4 text-accent-violet" />;
      case "tools":
        return <Wrench className="w-4 h-4 text-accent-cyan" />;
      default:
        return <CheckCircle className="w-4 h-4 text-accent-cyan" />;
    }
  };

  return (
    <section id="skills" className="py-24 sm:py-32 relative border-t border-surface-border/60 bg-surface-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-xs font-mono tracking-widest text-accent-cyan uppercase mb-2 block">
            03 / SKILLS &amp; TECHNOLOGIES
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
            A practical, <span className="text-gradient">production-focused</span> stack.
          </h2>
          <p className="mt-3 text-base text-muted">
            Organized by functional domains. No inflated percentages or progress bars—just verified tools and engineering competencies applied across my projects.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div
              key={category.id}
              className="p-6 rounded-2xl border border-surface-border bg-surface-elevated/70 backdrop-blur-sm card-hover flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-surface-secondary border border-surface-border flex items-center justify-center shrink-0">
                    {getCategoryIcon(category.id)}
                  </div>
                  <h3 className="text-base font-bold text-foreground">
                    {category.title}
                  </h3>
                </div>

                <p className="text-xs text-muted leading-relaxed mb-5">
                  {category.description}
                </p>

                {/* Skill Items List */}
                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group/item p-2.5 rounded-xl border border-surface-border/50 bg-surface-secondary/50 hover:bg-surface-secondary hover:border-accent-cyan/30 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-foreground group-hover/item:text-accent-cyan transition-colors">
                          {skill.name}
                        </span>
                      </div>
                      {skill.description && (
                        <p className="text-[11px] text-muted mt-0.5 leading-normal">
                          {skill.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Count */}
              <div className="mt-6 pt-3 border-t border-surface-border/50 flex items-center justify-between text-[11px] font-mono text-muted">
                <span>{category.skills.length} verified technologies</span>
                <span className="text-emerald-400">active</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
