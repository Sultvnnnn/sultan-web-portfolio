import type { Metadata } from "next";
import Link from "next/link";
import { Sparkles } from "lucide-react";
import ProjectCard from "@/components/portfolio/ProjectCard";
import { projectsData } from "@/lib/data/portfolio";

export const metadata: Metadata = {
  title: "Projects Showcase — Sultan Abdul Fatah",
  description:
    "Koleksi proyek unggulan Sultan Abdul Fatah di bidang Machine Learning, RAG, NLP, dan rekayasa perangkat lunak.",
};

export default function ProjectsPage() {
  return (
    <main className="max-w-3xl mx-auto px-5 md:px-8 py-8 md:py-12 w-full">
      {/* Page Header */}
      <div className="pb-6 mb-8 border-b border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))]">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-muted,#8c8c95)] font-semibold block mb-1">
          Proof of Work
        </span>
        <h1 className="text-2xl md:text-3xl font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] tracking-tight">
          Projects Showcase
        </h1>
        <p className="text-sm md:text-base text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] mt-1.5">
          Studi kasus rekayasa kecerdasan buatan terapan, arsitektur serverless, dan pipeline data end-to-end.
        </p>

        {/* AI Inquiry Banner */}
        <div className="mt-4 p-3.5 rounded-[10px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="p-1.5 rounded-full bg-[var(--accent-code-bg,rgba(125,125,125,0.12))] text-[var(--accent-status-active,#22c55e)]">
              <Sparkles size={15} />
            </span>
            <p className="text-xs text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)]">
              Ingin tahu trade-off teknis atau arsitektur salah satu proyek?
            </p>
          </div>
          <Link
            href="/?q=Bandingkan%20arsitektur%20proyek%20DeepWell%20dan%20SkyBite"
            className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-[8px] bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] shrink-0 transition-colors"
          >
            <span>Tanya AI Concierge</span>
          </Link>
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 gap-6">
        {projectsData.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </main>
  );
}
