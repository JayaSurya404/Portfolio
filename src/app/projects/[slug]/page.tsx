import { notFound } from "next/navigation";
import Link from "next/link";
import { Metadata } from "next";
import { ArrowLeft, Github, ArrowUpRight, CheckCircle2, Layers, Cpu, Database, ShieldAlert } from "lucide-react";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { Badge } from "@/components/ui/Badge";
import { ProjectMockup } from "@/components/projects/ProjectMockup";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.title} — Case Study | ${siteConfig.name}`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  // Get other related projects
  const relatedProjects = projects.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <div className="min-h-screen pt-28 pb-24 bg-engineering-grid">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-muted hover:text-accent-cyan transition-colors px-3 py-1.5 rounded-lg border border-surface-border bg-surface-elevated/80"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Projects</span>
          </Link>
        </div>

        {/* Project Header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <Badge variant="cyan" size="md">
              {project.category}
            </Badge>
            <span className="text-xs font-mono text-muted bg-surface-secondary px-2.5 py-1 rounded-md border border-surface-border">
              {project.statusBadge}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground mb-3">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg font-mono text-accent-violet mb-6">
            {project.tagline}
          </p>

          <p className="text-base sm:text-lg text-muted leading-relaxed max-w-3xl">
            {project.summary}
          </p>

          {/* Action Links */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={project.repository}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 h-11 px-5 rounded-xl bg-accent-cyan text-[#080B12] hover:bg-accent-cyan/90 font-semibold text-sm shadow-[0_0_20px_rgba(99,230,255,0.3)] transition-all"
            >
              <Github className="w-4 h-4" />
              <span>View Source on GitHub</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>

            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-xl border border-surface-border bg-surface-elevated hover:bg-surface-secondary text-foreground hover:text-accent-cyan text-sm font-medium transition-all"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        </header>

        {/* Visual Architecture Preview */}
        <div className="mb-14 rounded-2xl border border-surface-border bg-surface-elevated/90 p-4 sm:p-6 shadow-2xl backdrop-blur-md">
          <div className="text-xs font-mono text-muted mb-3 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
              <span>Interactive Architecture Illustration</span>
            </span>
            <span className="text-foreground/60">Portfolio Demonstration Spec</span>
          </div>
          <ProjectMockup previewType={project.previewType} />
        </div>

        {/* Problem & Solution Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
          <div className="p-6 sm:p-8 rounded-2xl border border-surface-border bg-surface-elevated/70 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-rose-400 font-mono text-xs uppercase tracking-wider mb-3">
              <ShieldAlert className="w-4 h-4" />
              <span>The Problem</span>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">
              Why this was built
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              {project.problem}
            </p>
          </div>

          <div className="p-6 sm:p-8 rounded-2xl border border-surface-border bg-surface-elevated/70 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-wider mb-3">
              <CheckCircle2 className="w-4 h-4" />
              <span>The Solution</span>
            </div>
            <h3 className="text-xl font-bold text-foreground mb-3">
              How it works
            </h3>
            <p className="text-sm text-muted leading-relaxed">
              {project.solution}
            </p>
          </div>
        </div>

        {/* Technical Architecture Details */}
        <div className="p-8 rounded-2xl border border-surface-border bg-surface-elevated/70 backdrop-blur-sm mb-14">
          <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Layers className="w-5 h-5 text-accent-cyan" />
            <span>Architecture &amp; Data Flow</span>
          </h3>

          <div className="space-y-3">
            {project.architecture.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3 text-sm text-foreground/90">
                <span className="font-mono text-accent-cyan font-bold mt-0.5">›</span>
                <span className="leading-relaxed">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Highlights */}
        <div className="p-8 rounded-2xl border border-surface-border bg-surface-elevated/70 backdrop-blur-sm mb-14">
          <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-accent-violet" />
            <span>Key Engineering Highlights</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {project.engineeringHighlights.map((highlight, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl border border-surface-border/60 bg-surface-secondary/50 flex items-start gap-2.5"
              >
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-xs text-foreground/90 leading-relaxed">
                  {highlight}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Full Tech Stack */}
        <div className="p-8 rounded-2xl border border-surface-border bg-surface-elevated/70 backdrop-blur-sm mb-16">
          <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Database className="w-5 h-5 text-emerald-400" />
            <span>Technologies &amp; Tools Used</span>
          </h3>

          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-3 py-1.5 rounded-lg bg-surface-secondary text-foreground border border-surface-border"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Related Projects Navigation */}
        <div className="pt-10 border-t border-surface-border/60">
          <h4 className="text-xs font-mono uppercase tracking-wider text-muted mb-6">
            Other Projects
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {relatedProjects.map((rel) => (
              <Link
                key={rel.slug}
                href={`/projects/${rel.slug}`}
                className="group p-5 rounded-xl border border-surface-border bg-surface-elevated hover:bg-surface-secondary hover:border-accent-cyan/30 transition-all flex items-center justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono text-accent-cyan block">
                    {rel.category}
                  </span>
                  <span className="text-sm font-bold text-foreground group-hover:text-accent-cyan transition-colors">
                    {rel.title}
                  </span>
                  <p className="text-xs text-muted truncate max-w-[280px]">
                    {rel.tagline}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-accent-cyan transition-colors shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
