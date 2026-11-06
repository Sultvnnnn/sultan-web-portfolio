import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileText, Sparkles, Mail } from "lucide-react";
import TimelineItem from "@/components/portfolio/TimelineItem";
import { experiencesData } from "@/lib/data/portfolio";

export const metadata: Metadata = {
  title: "Experience & Credentials — Sultan Abdul Fatah",
  description:
    "Riwayat kerja Software Engineer Intern di Studio Yoga meMULAi, Bootcamp Data Science DBS Foundation x Dicoding, dan riwayat akademis.",
};

export default function ExperiencePage() {
  return (
    <main className="max-w-3xl mx-auto px-5 md:px-8 py-8 md:py-12 w-full">
      {/* Page Header */}
      <div className="pb-6 mb-8 border-b border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))]">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-muted,#8c8c95)] font-semibold block mb-1">
          Career & Education
        </span>
        <h1 className="text-2xl md:text-3xl font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] tracking-tight">
          Experience & Credentials
        </h1>
        <p className="text-sm md:text-base text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] mt-1.5">
          Jejak kontribusi rekayasa perangkat lunak, pengembangan model data science, dan perjalanan akademik.
        </p>

        {/* Resume Card Action */}
        <div className="mt-5 p-4 rounded-[10px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-md bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]">
              <FileText size={18} />
            </span>
            <div>
              <h2 className="text-sm font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]">
                Curriculum Vitae / Resume
              </h2>
              <p className="text-xs text-[var(--color-text-muted,#8c8c95)]">
                Format PDF resmi mencakup rangkuman teknis lengkap
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-2 rounded-[8px] bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] transition-colors"
            >
              <span>Preview</span>
            </a>
            <a
              href="/Resume.pdf"
              download
              className="inline-flex items-center gap-1.5 text-xs font-mono px-3.5 py-2 rounded-[8px] bg-black dark:bg-white text-white dark:text-black hover:opacity-90 transition-opacity"
            >
              <Download size={13} />
              <span>Download PDF</span>
            </a>
          </div>
        </div>
      </div>

      {/* Experience Timeline */}
      <section className="mt-8">
        {experiencesData.map((item, index) => (
          <TimelineItem
            key={item.id}
            item={item}
            isLast={index === experiencesData.length - 1}
          />
        ))}
      </section>

      {/* Bottom Footer Actions */}
      <div className="mt-8 pt-6 border-t border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] flex items-center justify-between gap-3">
        <Link
          href="/?q=Ceritakan%20tanggung%20jawab%20Sultan%20di%20Studio%20Yoga%20meMULAi"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] transition-colors"
        >
          <Sparkles size={14} className="text-[var(--accent-status-active,#22c55e)]" />
          <span>Tanya AI tentang pengalaman ini</span>
        </Link>

        <Link
          href="/contact"
          className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-2 rounded-[10px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] transition-colors"
        >
          <Mail size={13} />
          <span>Hubungi Sultan</span>
        </Link>
      </div>
    </main>
  );
}
