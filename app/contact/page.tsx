import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Sparkles, ExternalLink } from "lucide-react";
import ContactForm from "@/components/portfolio/ContactForm";
import { profileData } from "@/lib/data/portfolio";

export const metadata: Metadata = {
  title: "Contact — Sultan Abdul Fatah",
  description:
    "Hubungi Sultan Abdul Fatah melalui email, LinkedIn, atau kirim pesan langsung terkait kolaborasi AI dan rekayasa software.",
};

export default function ContactPage() {
  return (
    <main className="max-w-3xl mx-auto px-5 md:px-8 py-8 md:py-12 w-full">
      {/* Page Header */}
      <div className="pb-6 mb-8 border-b border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))]">
        <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-text-muted,#8c8c95)] font-semibold block mb-1">
          Channels & Inquiries
        </span>
        <h1 className="text-2xl md:text-3xl font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] tracking-tight">
          Get in Touch
        </h1>
        <p className="text-sm md:text-base text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] mt-1.5">
          Terbuka untuk diskusi proyek rekayasa AI, peluang magang, dan inisiatif riset terapan.
        </p>
      </div>

      {/* Direct Communication Channels */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
        <a
          href={`mailto:${profileData.email}`}
          className="rounded-[10px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] p-4 hover:border-black/25 dark:hover:border-white/25 transition-all flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-md bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]">
              <Mail size={16} />
            </span>
            <div>
              <span className="text-[10px] font-mono text-[var(--color-text-muted,#8c8c95)] block uppercase">
                Email Utama
              </span>
              <span className="text-sm font-medium text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]">
                {profileData.email}
              </span>
            </div>
          </div>
          <ExternalLink size={13} className="text-[var(--color-text-muted,#8c8c95)] group-hover:text-[var(--color-text-primary,#0d0d0d)] dark:group-hover:text-[var(--color-text-primary,#f4f4f5)]" />
        </a>

        <div className="rounded-[10px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] p-4 flex items-center gap-3">
          <span className="p-2 rounded-md bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]">
            <MapPin size={16} />
          </span>
          <div>
            <span className="text-[10px] font-mono text-[var(--color-text-muted,#8c8c95)] block uppercase">
              Lokasi Domisili
            </span>
            <span className="text-sm font-medium text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]">
              {profileData.location}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Form */}
      <section className="mb-10">
        <div className="mb-4">
          <h2 className="text-lg md:text-xl font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] tracking-tight">
            Kirim Pesan Langsung
          </h2>
          <p className="text-xs text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] mt-1">
            Formulir ini akan mengarahkan teks pesan Anda langsung ke klien email default.
          </p>
        </div>
        <ContactForm />
      </section>

      {/* AI Assistance Alternative */}
      <div className="pt-6 border-t border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] flex items-center justify-between">
        <Link
          href="/?q=Bagaimana%20cara%20tercepat%20menghubungi%20Sultan%3F"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] transition-colors"
        >
          <Sparkles size={14} className="text-[var(--accent-status-active,#22c55e)]" />
          <span>Tanya AI opsi kolaborasi</span>
        </Link>
      </div>
    </main>
  );
}
