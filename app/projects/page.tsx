import type { Metadata } from "next";
import ProjectShowcase from "@/components/portfolio/ProjectShowcase";
import { projectsData } from "@/lib/data/portfolio";

export const metadata: Metadata = {
  title: "Projects — Sultan Abdul Fatah",
  description:
    "Katalog proyek Sultan Abdul Fatah: pipeline data dan machine learning, sistem rekomendasi berbasis cuaca, serta analisis sentimen dengan LLM.",
};

const hairline =
  "border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))]";
const muted = "text-[var(--color-text-muted,#8c8c95)]";
const secondary =
  "text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)]";
const primary =
  "text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]";

export default function ProjectsPage() {
  const projects = projectsData.filter((project) => project.is_published);
  const years = Array.from(new Set(projects.map((project) => project.year))).sort();

  return (
    <main className="mx-auto w-full max-w-5xl px-5 py-10 md:px-8 md:py-16">
      <header className={`flex flex-wrap items-end justify-between gap-4 pb-6 border-b ${hairline}`}>
        <div>
          <span className={`font-mono text-[10px] uppercase tracking-[0.18em] ${secondary}`}>
            Katalog
          </span>
          <h1
            className={`mt-2 text-[28px] md:text-[38px] font-semibold leading-[1.05] tracking-[-0.03em] ${primary}`}
          >
            Proyek
          </h1>
        </div>
        <p className={`font-mono text-[11px] ${muted}`}>
          {projects.length} proyek · {years[0]}–{years[years.length - 1]}
        </p>
      </header>

      <p className={`mt-6 max-w-[64ch] text-[14px] leading-[1.75] ${secondary}`}>
        Tiga proyek yang paling banyak mengajari saya soal data, arsitektur, dan menimbang
        trade-off. Pilih barisnya untuk melihat catatan teknisnya.
      </p>

      <div className="mt-10">
        <ProjectShowcase projects={projects} />
      </div>
    </main>
  );
}
