<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

# Agent Instructions — BetterCallSull Portfolio

## Project Context

BetterCallSull adalah website portofolio hybrid milik Sultan Abdul Fatah. Website ini menggabungkan antarmuka percakapan AI Concierge (RAG) di halaman utama (`/`) untuk pengunjung yang menginginkan rangkuman instan, serta halaman portofolio konvensional terstruktur (`/about`, `/projects`, `/experience`, `/contact`)[cite: 6, 9]. Proyek ini dibangun di atas Next.js App Router dengan runtime Bun dan basis data Supabase[cite: 6, 9].

---

## Before You Start

1. Baca `PRD.md` (atau `docs/PRD.md`) untuk memahami lingkup fitur, target persona, dan batasan produk.
2. Baca `DESIGN_SYSTEM.md` (atau `docs/DESIGN_SYSTEM.md`) untuk memahami token warna monokromatik, tipografi, dan hierarki komponen UI[cite: 4].
3. Baca `ARCHITECTURE.md` (atau `docs/ARCHITECTURE.md`) untuk memahami skema database Supabase, route handler `/api/chat`, dan alur data RAG.
4. Periksa komponen yang sudah ada di folder `components/` sebelum membuat komponen baru[cite: 4].
5. Perhatikan bahwa proyek ini menggunakan Next.js App Router versi terbaru (Next.js 16) dengan React 19; selalu perhatikan breaking changes dan konvensi Server/Client Components.

---

## General Rules

- Gunakan TypeScript secara ketat (`strict: true`), hindari penggunaan tipe `any` tanpa alasan yang jelas[cite: 4, 9].
- Gunakan **Bun** sebagai package manager dan runtime utama (`bun install`, `bun dev`, `bun run build`)[cite: 9]. Dilarang menggunakan atau membuat `package-lock.json` / `yarn.lock`.
- Gunakan Server Components secara default; tambahkan direktif `"use client"` hanya pada komponen yang membutuhkan state interaktif, event listeners, atau browser API[cite: 9].
- Standar pesan sistem: Semua output `console.log`, pesan error, peringatan, dan alert di dalam kode wajib menggunakan bahasa Inggris atau bahasa Indonesia formal yang profesional.
- Jaga kode tetap bersih, modular, dan terstruktur rapi sesuai panduan Next.js App Router[cite: 4, 9].

---

## Code Guidelines

- **Struktur Komponen**: Pisahkan komponen AI Chat ke dalam `components/chat/` dan komponen portofolio ke dalam `components/portfolio/`.
- **Refaktor Komponen Monolitik**: Dekonstruksi isi `components/ArticleContent.tsx` lama menjadi data terstruktur dan komponen kartu/timeline yang dapat digunakan ulang[cite: 9].
- **Styling**: Gunakan Tailwind CSS v4[cite: 9]. Gabungkan class utilitas menggunakan fungsi pembantu `cn()` dari `@/lib/utils`[cite: 9].
- **Pemberian Nama**: Gunakan format PascalCase untuk komponen (`ProjectCard.tsx`), camelCase untuk fungsi/helper (`matchKnowledge.ts`), dan kebab-case untuk nama folder atau rute.

---

## Design Rules

- Terapkan sistem visual minimalis monokromatik sesuai `DESIGN_SYSTEM.md`: palet Light Theme (`#ffffff`, `#f9f9fb`, `#0d0d0d`) dan Dark Theme (`#09090b`, `#141417`, `#f4f4f5`)[cite: 2, 5].
- Terapkan elevasi murni berbasis hairline border 1px (`rgba(0, 0, 0, 0.08)` pada mode terang dan `rgba(255, 255, 255, 0.09)` pada mode gelap) tanpa drop-shadow tebal[cite: 2, 5].
- Gunakan font sistem sans-serif untuk teks antarmuka umum dan font monospace untuk prompt chips, tech stack badges, serta metadata teknis[cite: 2, 5].
- Pertahankan border-radius konsisten: 10px untuk tombol dan kartu, serta pill/badge untuk tag kategori[cite: 2, 5].

---

## Protected Boundaries (Do Not Break)

> **CRITICAL PROTECTION**:
> Dilarang menghapus, merombak ulang, atau mengganti logika circular theme transition yang terdapat pada `components/ThemeTransitionStyles.tsx` dan `components/theme-provider.tsx`[cite: 9].
>
> **Aturan Optimasi Performa**:
>
> 1. Animasi transisi tema Telegram wajib mempertahankan native **View Transitions API** (`document.startViewTransition`)[cite: 9].
> 2. Properti animasi lingkaran harus tetap memanfaatkan `clip-path` pada GPU layer (`will-change: clip-path`) agar berjalan lancar di 60 FPS tanpa lag.
> 3. Hindari memicu re-render state React yang berat di tengah transisi (durasi ideal: 350ms–400ms dengan timing `cubic-bezier(0.4, 0, 0.2, 1)`).

---

## Security & Secrets

- Jangan pernah mengekspos API key LLM pihak ketiga atau `SUPABASE_SERVICE_ROLE_KEY` ke sisi klien (client bundle)[cite: 4].
- Variabel rahasia hanya boleh diakses di sisi server (Server Components atau Route Handlers di `app/api/`)[cite: 4].
- Validasi dan bersihkan input pengguna pada endpoint chat sebelum memproses query ke embedding atau database vektor[cite: 4].
- Terapkan guardrail persona pada system prompt agar AI asisten menolak menjawab topik di luar lingkup profil profesional Sultan secara sopan.

---

## Git Workflow

- **Setiap commit wajib lewat branch baru**, termasuk perubahan kecil, perbaikan, dokumentasi, atau fitur. Jangan pernah commit langsung ke `main` atau `staging`.
- Format nama branch: `Sultan/<kebab-case-ringkas>` yang menyatakan pekerjaannya, contoh `Sultan/port-dev-3000`, `Sultan/fix-chat-streaming`, `Sultan/feat-rag-rerank`. Prefiks `Sultan/` ditulis dengan huruf kapital, mengikuti branch yang sudah ada di remote.
- Jangan membuat prefiks kedua seperti `sultan/`; nama ref Git case-sensitive di sisi server sehingga dua varian akan muncul sebagai dua namespace berbeda.
- Buat branch dari `main` terbaru (`git switch -c Sultan/<nama> origin/main`), bukan dari branch kerja yang belum di-merge.
- Satu branch satu tujuan. Bila pekerjaan berbeda, pisahkan branch dan pisahkan commit.
- Pesan commit memakai Conventional Commits (`fix:`, `feat:`, `docs:`, `refactor:`, `chore:`), ringkas dan berbahasa Inggris.
- Setelah pekerjaan selesai, buka Pull Request ke `main`; jangan push langsung ke `main`.
- Setelah branch di-merge, hapus branch tersebut (lokal dan remote). Remote hanya menyimpan dua branch: `main` sebagai utama dan `staging` sebagai integrasi.

---

## Commands

```bash
# Instalasi dependencies
bun install

# Menjalankan server development
bun dev

# Melakukan linting kode
bun run lint

# Membangun aplikasi untuk produksi
bun run build
```
