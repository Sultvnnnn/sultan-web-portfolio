import Link from "next/link";
import { FolderGit2, ExternalLink, Sparkles } from "lucide-react";
import { Project } from "@/lib/data/portfolio";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const askAiQuery = encodeURIComponent(
    `Ceritakan lebih detail tentang arsitektur dan tantangan teknis proyek ${project.title}`
  );

  return (
    <div className="group relative rounded-[10px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] p-5 md:p-6 transition-all duration-200 hover:border-black/20 dark:hover:border-white/25 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-3 mb-2.5">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-md bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)]">
              <FolderGit2 size={16} />
            </span>
            <span className="text-[11px] font-mono text-[var(--color-text-muted,#8c8c95)] uppercase tracking-wider">
              {project.category}
            </span>
          </div>
          <span className="text-xs font-mono text-[var(--color-text-muted,#8c8c95)]">
            {project.year}
          </span>
        </div>

        <h3 className="text-base md:text-lg font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] tracking-tight mb-2.5">
          {project.title}
        </h3>

        <p className="text-sm text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] leading-relaxed mb-4">
          {project.description}
        </p>

        {project.architecture_summary && (
          <div className="mb-4 p-3 rounded-md bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-xs text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)]">
            <span className="font-mono text-[10px] text-[var(--color-text-muted,#8c8c95)] block uppercase font-semibold mb-1">
              Architecture Note:
            </span>
            {project.architecture_summary}
          </div>
        )}
      </div>

      <div>
        {/* Tech Stack Chips */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech_stack.map((tech) => (
            <span
              key={tech}
              className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between pt-3 border-t border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] gap-2">
          <div className="flex items-center gap-2">
            {project.github_url && (
              <a
                href={project.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1.5 rounded-[8px] bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] transition-colors"
              >
                <span>Code</span>
                <ExternalLink size={11} className="text-[var(--color-text-muted,#8c8c95)]" />
              </a>
            )}
            {project.demo_url && project.demo_url !== project.github_url && (
              <a
                href={project.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono px-2.5 py-1.5 rounded-[8px] bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] transition-colors"
              >
                <span>Live Demo</span>
                <ExternalLink size={11} className="text-[var(--color-text-muted,#8c8c95)]" />
              </a>
            )}
          </div>

          <Link
            href={`/?q=${askAiQuery}`}
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] transition-colors"
            title="Ask AI Concierge about this project"
          >
            <Sparkles size={12} className="text-[var(--accent-status-active,#22c55e)]" />
            <span className="hidden sm:inline">Ask AI</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
