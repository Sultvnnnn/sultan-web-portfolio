import type { Metadata } from "next";
import Link from "next/link";
import { Download, Sparkles, FolderGit2 } from "lucide-react";
import AuthorProfile from "@/components/AuthorProfile";
import ScrollingTags from "@/components/ScrollingTags";
import { profileData } from "@/lib/data/portfolio";

export const metadata: Metadata = {
  title: "About Me — Sultan Abdul Fatah",
  description:
    "Profil profesional, latar belakang pendidikan di ITTS, fokus riset AI, RAG, dan rekayasa perangkat lunak Sultan Abdul Fatah.",
};

export default function AboutPage() {
  return (
    <main className="max-w-3xl mx-auto px-5 md:px-8 py-8 md:py-12 w-full">
      {/* Page Header */}
      <div className="pb-6 border-b border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))]">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-xs font-mono text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] mb-3">
          <span className="w-2 h-2 rounded-full bg-[var(--accent-status-active,#22c55e)]" />
          <span>{profileData.status}</span>
        </div>
        <h1 className="text-2xl md:text-3xl font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] tracking-tight">
          About Me
        </h1>
        <p className="text-sm md:text-base text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] mt-1.5">
          {profileData.headline}
        </p>
      </div>

      {/* Author Profile Card & Interactive Zoom */}
      <AuthorProfile />

      {/* Dynamic Skill Tags Marquee */}
      <div className="mt-4 mb-8">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-muted,#8c8c95)] block mb-2 font-semibold">
          Core Focus & Technologies
        </span>
        <ScrollingTags />
      </div>

      {/* Narrative Biography */}
      <section className="mb-10 space-y-4 text-sm md:text-base text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] leading-relaxed">
        <h2 className="text-lg md:text-xl font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] tracking-tight">
          Latar Belakang & Motivasi
        </h2>
        <p>{profileData.bio}</p>
        <p>
          Memiliki ketertarikan mendalam pada persimpangan antara rekayasa perangkat lunak modern
          dan penerapan model kecerdasan buatan terapan, khususnya arsitektur Retrieval-Augmented
          Generation (RAG), vector similarity search dengan pgvector, serta perancangan REST API
          berkecepatan tinggi.
        </p>
      </section>

      {/* Formal Education Card */}
      <section className="mb-10">
        <h2 className="text-lg md:text-xl font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] tracking-tight mb-4">
          Pendidikan Formal
        </h2>
        <div className="rounded-[10px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] p-5 md:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
            <h3 className="text-base font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]">
              {profileData.education.institution}
            </h3>
            <span className="text-xs font-mono text-[var(--color-text-muted,#8c8c95)]">
              {profileData.education.period}
            </span>
          </div>
          <p className="text-sm text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] mb-2">
            {profileData.education.degree}
          </p>
          <div className="inline-block px-2.5 py-1 rounded-md bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-xs font-mono font-medium text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]">
            Cumulative GPA: {profileData.education.gpa}
          </div>
        </div>
      </section>

      {/* Skill Breakdown Grid */}
      <section className="mb-10">
        <h2 className="text-lg md:text-xl font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] tracking-tight mb-4">
          Tech Stack Matrix
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-[10px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] p-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-muted,#8c8c95)] font-semibold mb-3">
              AI, ML & Vector Retrieval
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {profileData.skills.ai_ml.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-[10px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] p-4">
            <h3 className="text-xs font-mono uppercase tracking-wider text-[var(--color-text-muted,#8c8c95)] font-semibold mb-3">
              Web & Distributed Backend
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {profileData.skills.web_backend.map((skill) => (
                <span
                  key={skill}
                  className="text-xs font-mono px-2 py-0.5 rounded bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quick Action Navigation Bar */}
      <div className="pt-6 border-t border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-mono px-3.5 py-2 rounded-[10px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] transition-colors"
        >
          <Sparkles size={14} className="text-[var(--accent-status-active,#22c55e)]" />
          <span>Ask AI about Sultan</span>
        </Link>

        <div className="flex items-center gap-2">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono px-3 py-2 rounded-[10px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] transition-colors"
          >
            <FolderGit2 size={14} />
            <span>Showcase</span>
          </Link>

          <a
            href="/Resume.pdf"
            download
            className="inline-flex items-center gap-2 text-xs font-mono px-3 py-2 rounded-[10px] bg-black dark:bg-white text-white dark:text-black hover:opacity-90 transition-opacity"
          >
            <Download size={14} />
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </main>
  );
}
