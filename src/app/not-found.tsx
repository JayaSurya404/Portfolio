import Link from "next/link";
import { ArrowLeft, Terminal } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-engineering-grid">
      <div className="max-w-md w-full p-8 rounded-2xl border border-surface-border bg-surface-elevated/90 backdrop-blur-xl text-center shadow-2xl">
        <div className="w-12 h-12 rounded-xl bg-accent-cyan/10 text-accent-cyan flex items-center justify-center mx-auto mb-4 border border-accent-cyan/20">
          <Terminal className="w-6 h-6" />
        </div>

        <span className="text-xs font-mono text-accent-cyan tracking-widest uppercase">
          Error 404
        </span>

        <h1 className="text-2xl font-bold text-foreground mt-2 mb-3">
          Page Not Found
        </h1>

        <p className="text-sm text-muted mb-6 leading-relaxed">
          The requested route or project does not exist in this portfolio. Check the URL or return to the project showcase.
        </p>

        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 h-10 px-5 rounded-lg bg-accent-cyan text-[#080B12] hover:bg-accent-cyan/90 font-semibold text-xs transition-colors shadow-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Portfolio</span>
        </Link>
      </div>
    </div>
  );
}
