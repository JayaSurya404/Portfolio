"use client";

import { useState } from "react";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Filter, Layers } from "lucide-react";

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<string>("All");

  const categories = ["All", "AI Products", "Full-Stack", "Prototypes"];

  const filteredProjects = projects.filter((project) => {
    if (activeFilter === "All") return true;
    if (project.category === activeFilter) return true;
    if (project.secondaryCategories?.includes(activeFilter)) return true;
    return false;
  });

  return (
    <section id="projects" className="py-24 sm:py-32 relative border-t border-surface-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <span className="text-xs font-mono tracking-widest text-accent-cyan uppercase mb-2 block">
              02 / FEATURED PROJECTS
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">
              Work backed by <span className="text-gradient">real source code.</span>
            </h2>
            <p className="mt-3 text-base text-muted">
              Inspect architectures, live prototypes, and repository implementations across AI integrations, full-stack systems, and extension development.
            </p>
          </div>

          {/* Interactive Filter Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-surface-elevated border border-surface-border overflow-x-auto self-start md:self-auto">
            {categories.map((category) => {
              const count =
                category === "All"
                  ? projects.length
                  : projects.filter(
                      (p) =>
                        p.category === category ||
                        p.secondaryCategories?.includes(category)
                    ).length;

              const isSelected = activeFilter === category;

              return (
                <button
                  key={category}
                  onClick={() => setActiveFilter(category)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isSelected
                      ? "bg-accent-cyan text-[#080B12] font-semibold shadow-sm"
                      : "text-muted hover:text-foreground hover:bg-surface-secondary/70"
                  }`}
                  aria-pressed={isSelected}
                >
                  <span>{category}</span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                      isSelected
                        ? "bg-[#080B12]/20 text-[#080B12]"
                        : "bg-surface-secondary text-muted"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 rounded-2xl border border-dashed border-surface-border bg-surface-elevated/40">
            <Layers className="w-10 h-10 text-muted mx-auto mb-3 opacity-50" />
            <h3 className="text-base font-semibold text-foreground">No projects found</h3>
            <p className="text-xs text-muted mt-1">Try selecting a different category filter above.</p>
          </div>
        )}
      </div>
    </section>
  );
}
