# BetterCallSull — Hybrid AI Conversational Portfolio

Portofolio pribadi **Sultan Abdul Fatah** yang menggabungkan dua cara menelusuri profil dalam satu situs: **AI concierge berbasis RAG** di beranda untuk jawaban instan, dan **halaman portofolio konvensional** (`/about`, `/projects`, `/experience`, `/contact`) untuk pembacaan terstruktur.

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-FTS-4169e1?logo=postgresql&logoColor=white)
![Bun](https://img.shields.io/badge/Runtime-Bun-f472b6?logo=bun&logoColor=black)

---

## Kenapa hibrida?

Perekrut biasanya hanya punya 30–60 detik sebelum menutup tab. Membaca _wall of text_ untuk memverifikasi satu skill itu melelahkan. Karena itu beranda dibuat sebagai kanal tanya-jawab, sementara halaman statis tetap ada untuk pengunjung yang ingin memindai katalog proyek atau riwayat kerja secara visual.

| Kebutuhan pengunjung                      | Jawaban di situs ini                                 |
| ----------------------------------------- | ---------------------------------------------------- |
| "Apakah Sultan berpengalaman dengan RAG?" | Tanya langsung ke **Jocasta** di `/`                 |
| "Tunjukkan proyek AI-nya"                 | `/projects` dengan kartu proyek + tech stack         |
| "Minta CV-nya"                            | Tombol unduh `Resume.pdf` di sidebar / `/experience` |
| "Hubungi Sultan"                          | `/contact`                                           |

---

## Fitur

### AI Concierge (Jocasta) — `/`

- **Streaming token** via Vercel AI SDK (`useChat` + `toUIMessageStreamResponse`), jawaban tampil bertahap tanpa menunggu selesai.
- **RAG retrieval** ke tabel `knowledge_base` menggunakan PostgreSQL **full-text search** (`websearch_to_tsquery` + `ts_rank`) dengan GIN index, lalu potongan konteks disuntikkan ke system prompt.
- **Fallback retrieval** ke chunk `bio` / `project` / `skill` bila query tidak menghasilkan match, supaya bot tidak pernah menjawab kosong.
- **Model fallback berlapis** — model utama di-probe dulu; jika gateway/model gagal, request otomatis dialihkan ke model cadangan.
- **Guardrail persona** — bot hanya menjawab seputar profil profesional Sultan, menolak topik di luar lingkup, dan dilarang mengarang fakta di luar konteks hasil retrieval.
- **Sanitasi input** — payload divalidasi dengan Zod, query dibersihkan dari karakter non-alfanumerik dan dipotong 200 karakter sebelum menyentuh database.
- **Deep-link hybrid** — jawaban menyematkan tautan Markdown ke `/projects`, `/experience`, `/contact`, atau `/Resume.pdf`.
- **Prompt chips** untuk pertanyaan cepat, plus dukungan URL `/?q=...` sehingga halaman proyek bisa melempar pertanyaan langsung ke chat ("Ask AI about this project").

### Halaman portofolio

- **`/about`** — biografi, pendidikan (S1 Informatika ITTS, IPK 3.90), fokus riset, dan skill matrix berjalan.
- **`/projects`** — katalog proyek dengan kartu, ringkasan arsitektur, tech stack, link GitHub/demo, dan tombol tanya AI per proyek.
- **`/experience`** — timeline pengalaman kerja, pelatihan (DBS Foundation × Dicoding), organisasi, serta unduh/preview resume.
- **`/contact`** — kanal kontak + form yang menyusun pesan dan membuka mail client (`mailto:`), tanpa backend tambahan.

### UI & tema

- **Desain monokromatik** hairline 1px (`rgba(0,0,0,0.08)` terang / `rgba(255,255,255,0.09)` gelap), tanpa drop-shadow tebal, radius 10px.
- **Theme toggle circular transition** memakai native **View Transitions API** (`document.startViewTransition`) dengan `clip-path` pada GPU layer — dijaga tetap 60 FPS.
- **Responsif** — sidebar berubah menjadi drawer pada viewport kecil; layout chat dibatasi `max-width: 768px`.
- Aksesibilitas dasar: label `aria-label`, `title`, dan navigasi keyboard pada kontrol interaktif.

---

## Tech Stack

| Kategori         | Teknologi                                                                                 |
| ---------------- | ----------------------------------------------------------------------------------------- |
| Framework        | Next.js 16 (App Router, Server & Client Components), React 19                             |
| Bahasa & runtime | TypeScript `strict`, Bun                                                                  |
| Styling          | Tailwind CSS v4, PostCSS, `class-variance-authority`, `tailwind-merge`                    |
| UI primitives    | Base UI (`@base-ui/react`), Lucide React, framer-motion                                   |
| Tema             | `next-themes` + native View Transitions API                                               |
| AI               | Vercel AI SDK (`ai`, `@ai-sdk/openai`, `@ai-sdk/react`) dengan provider OpenAI-compatible |
| Database         | PostgreSQL (Supabase) via Drizzle ORM + `postgres` driver, full-text search               |
| Validasi         | Zod                                                                                       |
| Deployment       | Vercel                                                                                    |

---

## Arsitektur

```mermaid
flowchart TD
    U[Pengunjung] --> H[Beranda / — Chat Jocasta]
    U --> P[Halaman /about /projects /experience /contact]

    H -->|POST /api/chat| R[Route Handler app/api/chat/route.ts]
    R --> V[Validasi Zod + sanitasi query]
    V --> F[Postgres FTS: knowledge_base]
    F -->|tidak ada match| FB[Fallback chunk bio/project/skill]
    F --> C[Konteks terambil]
    FB --> C
    C --> S[System prompt + guardrail]
    S --> L[LLM provider - model utama]
    L -->|gagal| L2[Model fallback]
    L --> ST[Streaming SSE]
    L2 --> ST
    ST --> H

    P --> D[lib/data/portfolio.ts]
```

Alur singkat `/api/chat`:

1. Body divalidasi, pesan diekstrak (`content` maupun `parts`).
2. Query pengguna disanitasi, lalu dicari di `knowledge_base` via full-text search (maks. 4 chunk).
3. Konteks digabung dan dipasang ke system prompt persona Jocasta.
4. Model utama di-stream; bila gagal saat inisialisasi, model fallback dipakai.
5. Respons dikirim ke klien sebagai UI message stream.

> Catatan: skema database menyertakan index GIN untuk `to_tsvector` pada `knowledge_base`. Dokumen di `docs/ARCHITECTURE.md` masih memuat rencana awal berbasis `pgvector`; implementasi saat ini memakai full-text search agar tidak memerlukan embedding API tambahan.

---

## Struktur Proyek

```text
├── app/
│   ├── api/chat/route.ts        # Endpoint streaming RAG
│   ├── about/page.tsx           # Profil, pendidikan, skill
│   ├── projects/page.tsx        # Katalog proyek
│   ├── experience/page.tsx      # Timeline kerja & pelatihan
│   ├── contact/page.tsx         # Kontak + form mailto
│   ├── page.tsx                 # Beranda: chat concierge
│   ├── layout.tsx               # Root shell, font, metadata
│   └── globals.css              # Token tema light/dark
├── components/
│   ├── chat/                    # ChatInput, ChatMessages, PromptChips, Ascii*
│   ├── portfolio/               # ProjectCard, TimelineItem, ContactForm
│   ├── ui/                      # Primitif UI
│   ├── AppShell.tsx             # Layout sidebar + navbar
│   ├── theme-provider.tsx       # Provider next-themes (JANGAN diubah)
│   └── ThemeTransitionStyles.tsx# Keyframe circular transition (JANGAN diubah)
├── lib/
│   ├── ai/prompts.ts            # System prompt persona & guardrail
│   ├── data/portfolio.ts        # Sumber data statis halaman portofolio
│   ├── db/{index,schema}.ts     # Koneksi Drizzle + skema tabel
│   └── utils.ts                 # Helper cn()
├── docs/                        # PRD, DESIGN_SYSTEM, ARCHITECTURE
├── scripts/seed-knowledge.ts    # Seeder proyek, pengalaman, knowledge base
└── public/                      # Photo_Profile.webp, Resume.pdf
```

---

## Menjalankan Secara Lokal

### Prasyarat

- [Bun](https://bun.sh) (project ini tidak memakai npm/yarn — jangan membuat `package-lock.json`)
- Database PostgreSQL (Supabase atau Postgres lokal)

### Langkah

```bash
# 1. Install dependencies
bun install

# 2. Siapkan environment variables
#    buat file .env.local lalu isi nilainya (lihat tabel di bawah)

# 3. Buat tabel dari skema Drizzle
bunx drizzle-kit push

# 4. Seed data proyek, pengalaman, dan knowledge base
bun run scripts/seed-knowledge.ts

# 5. Jalankan dev server (http://localhost:3001)
bun dev
```

Dev server memakai port **3001** (lihat `package.json`).

### Environment Variables

| Variabel            | Wajib    | Keterangan                                                                    |
| ------------------- | -------- | ----------------------------------------------------------------------------- |
| `DATABASE_URL`      | Ya       | Connection string Postgres (pooler Supabase; driver memakai `prepare: false`) |
| `DIRECT_URL`        | Opsional | Koneksi langsung untuk `drizzle-kit`; fallback ke `DATABASE_URL`              |
| `AI_API_KEY`        | Ya       | API key provider OpenAI-compatible (fallback: `API_KEY`)                      |
| `AI_BASE_URL`       | Opsional | Base URL endpoint provider (fallback: `BASE_URL`)                             |
| `AI_MODEL_PRIMARY`  | Opsional | Model utama, default `deepseek-v4.1-flash:paid`                               |
| `AI_MODEL_FALLBACK` | Opsional | Model cadangan, default `nemotron-3.5-lightning`                              |

Semua variabel rahasia dibaca hanya di sisi server (route handler, `lib/db`, script). File `.env*` sudah di-ignore oleh Git.

### Scripts

```bash
bun dev     # next dev -p 3001
bun run build
bun start   # next start
bun run lint
```

---

## Database

Tiga tabel dikelola Drizzle (`lib/db/schema.ts`):

| Tabel            | Isi                                                                                                                                                  |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `knowledge_base` | Chunk pengetahuan untuk RAG: `title`, `category` (`bio`/`skill`/`education`/`experience`/`project`), `content`, `metadata`, plus GIN index full-text |
| `projects`       | Katalog proyek: `slug`, `tech_stack`, `github_url`, `demo_url`, `is_featured`, dsb.                                                                  |
| `experiences`    | Pengalaman kerja/pendidikan/organisasi: `role`, `company`, `period`, `description_bullets`, `credential_url`                                         |

`scripts/seed-knowledge.ts` melakukan upsert untuk `projects` & `experiences`, lalu menghapus dan menanam ulang chunk `knowledge_base` dari `lib/data/portfolio.ts` — jalankan ulang setiap kali data profil berubah.

---

## Design System Ringkas

| Token           | Light              | Dark                     |
| --------------- | ------------------ | ------------------------ |
| Canvas          | `#ffffff`          | `#09090b`                |
| Surface         | `#f9f9fb`          | `#141417`                |
| Text primary    | `#0d0d0d`          | `#f4f4f5`                |
| Border hairline | `rgba(0,0,0,0.08)` | `rgba(255,255,255,0.09)` |

- Radius: 10px untuk tombol/kartu, pill untuk badge.
- Tipografi: Geist/Inter untuk antarmuka, monospace untuk prompt chip, badge tech stack, dan metadata teknis.

Detail lengkap: [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md).

---

## Deployment

1. Import repo ini ke Vercel.
2. Tambahkan environment variables di atas pada Project Settings.
3. Build command `bun run build` (atau default Next.js), runtime Bun didukung.
4. Setelah deploy pertama, jalankan `bunx drizzle-kit push` dan seeder sekali dari mesin lokal yang menunjuk ke database produksi.

Route `/api/chat` dibatasi `maxDuration = 30` detik.

---

## Dokumentasi

- [`docs/PRD.md`](docs/PRD.md) — lingkup produk, persona target, requirement.
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) — alur data, skema, integrasi layanan.
- [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) — token warna, tipografi, hierarki komponen.
- [`AGENTS.md`](AGENTS.md) — konvensi kontribusi kode untuk agen & kontributor.

---

## Kontak

**Sultan Abdul Fatah** — AI & Software Engineer, Data Enthusiast

- Email: [sultan.fatahhh@gmail.com](mailto:sultan.fatahhh@gmail.com)
- GitHub: [@Sultvnnnn](https://github.com/Sultvnnnn)
- LinkedIn: [sultan-fatahhh](https://linkedin.com/in/sultan-fatahhh)
- Lokasi: Tangerang, Indonesia

---

Proyek ini bersifat personal. Seluruh data profil, teks, dan persona Jocasta adalah milik Sultan Abdul Fatah.
