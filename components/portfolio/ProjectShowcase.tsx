"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Sparkles } from "lucide-react";
import type { Project } from "@/lib/data/portfolio";

const hairline =
  "border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))]";
const muted = "text-[var(--color-text-muted,#8c8c95)]";
const secondary =
  "text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)]";
const primary =
  "text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]";

/** "DeepWell - Mental Health ..." -> "DeepWell" */
function shortTitle(title: string) {
  const [head] = title.split(" - ");
  return head;
}

export default function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = projects[activeIndex];

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-0">
      {/* Register: one compact row per project */}
      <ul className={`lg:self-start lg:border-r ${hairline}`} aria-label="Daftar proyek">
        {projects.map((project, index) => {
          const selected = index === activeIndex;
          return (
            <li key={project.id} className={`border-b first:border-t lg:first:border-t-0 ${hairline}`}>
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-pressed={selected}
                aria-controls="project-detail"
                className={`group relative flex w-full items-baseline gap-3 px-1 py-5 text-left transition-colors lg:pr-6 ${
                  selected
                    ? "bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))]"
                    : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-y-0 left-0 w-[2px] bg-[var(--color-text-primary,#0d0d0d)] dark:bg-[var(--color-text-primary,#f4f4f5)] transition-opacity ${
                    selected ? "opacity-100" : "opacity-0 group-hover:opacity-30"
                  }`}
                />
                <span
                  className={`w-7 shrink-0 pl-2 font-mono text-[12px] tabular-nums ${selected ? primary : muted}`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`line-clamp-2 block text-[14px] font-medium leading-snug tracking-[-0.01em] ${
                      selected ? primary : secondary
                    }`}
                  >
                    {shortTitle(project.title)}
                  </span>
                  <span
                    className={`mt-1 block font-mono text-[10px] uppercase tracking-[0.12em] ${secondary}`}
                  >
                    {project.category}
                  </span>
                </span>
                <span className={`shrink-0 font-mono text-[11px] tabular-nums ${muted}`}>{project.year}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* Detail sheet for the selected project */}
      <section
        id="project-detail"
        aria-live="polite"
        className="min-w-0 lg:sticky lg:top-8 lg:self-start lg:pl-10"
      >
        <div key={active.id} className="project-sheet">
          <p className={`font-mono text-[10px] uppercase tracking-[0.18em] ${secondary}`}>
            Proyek {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            <span className="mx-2 opacity-40">·</span>
            {active.category}
          </p>

          <h2
            className={`mt-3 text-[22px] md:text-[30px] font-semibold leading-[1.15] tracking-[-0.025em] ${primary}`}
          >
            {active.title}
          </h2>

          <p className={`mt-4 text-[14px] leading-[1.75] ${secondary}`}>{active.description}</p>

          {active.architecture_summary && (
            <div className={`mt-6 border-l-2 pl-4 ${hairline}`}>
              <p className={`font-mono text-[10px] uppercase tracking-[0.16em] ${secondary}`}>
                Catatan arsitektur
              </p>
              <p className={`mt-1.5 text-[13px] leading-[1.7] ${secondary}`}>
                {active.architecture_summary}
              </p>
            </div>
          )}

          <dl className="mt-7">
            <div className={`flex flex-wrap items-baseline gap-x-2 gap-y-1 border-t pt-4 ${hairline}`}>
              <dt className={`w-16 shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] ${secondary}`}>
                Stack
              </dt>
              <dd className={`font-mono text-[12px] leading-[1.9] ${secondary}`}>
                {active.tech_stack.join(" · ")}
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3">
            {active.github_url && (
              <a
                href={active.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 border px-3 py-2 font-mono text-[11px] transition-colors hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] ${hairline} ${primary}`}
              >
                Repository <ArrowUpRight size={12} />
              </a>
            )}
            {active.demo_url && active.demo_url !== active.github_url && (
              <a
                href={active.demo_url}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 border px-3 py-2 font-mono text-[11px] transition-colors hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] ${hairline} ${primary}`}
              >
                Demo <ArrowUpRight size={12} />
              </a>
            )}
            <Link
              href={`/?q=${encodeURIComponent(
                `Ceritakan lebih detail tentang arsitektur dan tantangan teknis proyek ${active.title}`
              )}`}
              className={`inline-flex items-center gap-1.5 border px-3 py-2 font-mono text-[11px] transition-colors hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] ${hairline} ${primary}`}
            >
              <Sparkles size={12} />
              Tanya Jocasta
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        .project-sheet {
          animation: sheet-in 220ms cubic-bezier(0.4, 0, 0.2, 1);
        }
        @keyframes sheet-in {
          from {
            opacity: 0;
            transform: translateY(4px);
          }
          to {
            opacity: 1;
            transform: none;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .project-sheet {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
