"use client";

import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    // Buka email client bawaan via mailto
    const mailtoLink = `mailto:sultan.fatahhh@gmail.com?subject=${encodeURIComponent(
      formData.subject || `Message from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoLink;

    setTimeout(() => {
      setIsSending(false);
      setIsSubmitted(true);
    }, 600);
  };

  if (isSubmitted) {
    return (
      <div className="rounded-[10px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] p-6 text-center">
        <div className="w-10 h-10 rounded-full bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--accent-status-active,#22c55e)] flex items-center justify-center mx-auto mb-3">
          <CheckCircle2 size={20} />
        </div>
        <h3 className="text-base font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] mb-1">
          Pesan Terkirim
        </h3>
        <p className="text-xs md:text-sm text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] mb-4">
          Aplikasi email Anda telah dibuka dengan draf pesan. Terima kasih atas ketertarikan Anda!
        </p>
        <button
          onClick={() => {
            setIsSubmitted(false);
            setFormData({ name: "", email: "", subject: "", message: "" });
          }}
          className="text-xs font-mono px-3 py-1.5 rounded-[8px] bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))]"
        >
          Kirim Pesan Lain
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[10px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] p-5 md:p-6 space-y-4"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="name"
            className="block text-xs font-mono uppercase tracking-wider text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] mb-1.5 font-medium"
          >
            Nama Lengkap
          </label>
          <input
            id="name"
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
            className="w-full px-3 py-2 rounded-[8px] text-sm bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] focus:outline-none focus:border-black/40 dark:focus:border-white/40"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-xs font-mono uppercase tracking-wider text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] mb-1.5 font-medium"
          >
            Alamat Email
          </label>
          <input
            id="email"
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="john@example.com"
            className="w-full px-3 py-2 rounded-[8px] text-sm bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] focus:outline-none focus:border-black/40 dark:focus:border-white/40"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="subject"
          className="block text-xs font-mono uppercase tracking-wider text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] mb-1.5 font-medium"
        >
          Topik / Subjek
        </label>
        <input
          id="subject"
          type="text"
          required
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          placeholder="Kolaborasi Proyek AI / Peluang Magang"
          className="w-full px-3 py-2 rounded-[8px] text-sm bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] focus:outline-none focus:border-black/40 dark:focus:border-white/40"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-xs font-mono uppercase tracking-wider text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] mb-1.5 font-medium"
        >
          Isi Pesan
        </label>
        <textarea
          id="message"
          rows={4}
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tulis pesan Anda di sini..."
          className="w-full px-3 py-2 rounded-[8px] text-sm bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] focus:outline-none focus:border-black/40 dark:focus:border-white/40 resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={isSending}
        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-[10px] bg-black dark:bg-white text-white dark:text-black text-xs font-mono font-medium hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer"
      >
        <Send size={14} />
        <span>{isSending ? "Membuka Email..." : "Kirim Pesan Langsung"}</span>
      </button>
    </form>
  );
}
