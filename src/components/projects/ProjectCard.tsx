"use client";

import Link from "next/link";
import { Github, ArrowUpRight, Code2 } from "lucide-react";
import { Project } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { ProjectMockup } from "./ProjectMockup";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group relative rounded-2xl border border-surface-border bg-surface-elevated/70 backdrop-blur-md overflow-hidden flex flex-col justify-between card-hover">
      {/* Top Banner & Status */}
      <div className="p-6 pb-4">
        <div className="flex items-center justify-between gap-3 mb-3">
          <Badge variant="cyan" size="sm">
            {project.category}
          </Badge>
          <span className="text-[11px] font-mono text-muted/80 bg-surface-secondary/80 px-2 py-0.5 rounded border border-surface-border">
            {project.statusBadge}
          </span>
        </div>

        <h3 className="text-xl font-bold tracking-tight text-foreground group-hover:text-accent-cyan transition-colors">
          <Link href={`/projects/${project.slug}`} className="hover:underline focus:outline-none">
            {project.title}
          </Link>
        </h3>

        <p className="mt-1 text-xs font-mono text-accent-violet">
          {project.tagline}
        </p>

        <p className="mt-3 text-sm text-muted leading-relaxed line-clamp-3">
          {project.summary}
        </p>
      </div>

      {/* Visual Mockup Illustration Preview */}
      <div className="px-6 py-2">
        <div className="relative rounded-xl border border-surface-border/60 bg-surface-secondary/40 p-2 overflow-hidden shadow-inner">
          <div className="text-[10px] font-mono text-muted/60 mb-1 flex items-center justify-between px-1">
            <span>PORTFOLIO SYSTEM ARCHITECTURE</span>
            <span className="flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
              Verified Spec
            </span>
          </div>
          <ProjectMockup previewType={project.previewType} />
        </div>
      </div>

      {/* Tech Tags & Bottom Actions */}
      <div className="p-6 pt-4 mt-auto">
        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2 py-0.5 rounded bg-surface-secondary text-foreground/80 border border-surface-border"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 5 && (
            <span className="text-[11px] font-mono px-1.5 py-0.5 text-muted">
              +{project.techStack.length - 5}
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 pt-3 border-t border-surface-border/60">
          <a
            href={project.repository}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 text-xs font-medium rounded-lg border border-surface-border bg-surface-secondary hover:bg-surface-elevated text-foreground hover:text-accent-cyan transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>Source Code</span>
          </a>

          <Link
            href={`/projects/${project.slug}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 h-9 px-3 text-xs font-semibold rounded-lg bg-accent-cyan/10 hover:bg-accent-cyan/20 text-accent-cyan border border-accent-cyan/20 transition-colors"
          >
            <span>Case Study</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
