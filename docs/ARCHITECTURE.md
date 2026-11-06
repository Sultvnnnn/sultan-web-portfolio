# System Architecture — BetterCallSull Portfolio

## System Overview

Sistem menggunakan arsitektur **Fullstack Hybrid Monolith** berbasis Next.js App Router dengan runtime Bun. Sistem menjalankan dua fungsi utama:

1. **AI Concierge Canvas (Home: `/`)** — Antarmuka percakapan interaktif dengan pipeline Retrieval-Augmented Generation (RAG) berbasis vector similarity search.
2. **Conventional Portfolio Routes (`/about`, `/projects`, `/experience`, `/contact`)** — Halaman portofolio terstruktur yang terhubung dengan Supabase sebagai fondasi CMS masa depan.

```text
[ Visitor / Client ]
  │
  ├── 1. Halaman Tradisional (/about, /projects, /experience, /contact)
  │      └── Server Components (Fetch data dari tabel Supabase)
  │
  └── 2. AI Concierge Interface (Home: /)
         └── Client Chat Component (useChat / Streaming UI)
                 │
                 ▼ (POST /api/chat)
         [ Next.js API Route Handler: /api/chat ]
                 │
         ┌───────┴───────────────────────────────┐
         ▼                                       ▼
  [ Guardrail & Limiter ]                 [ Embedding API ]
  (Validasi scope & IP limit)             (Query Vectorization)
         │                                       │
         └───────────────────┬───────────────────┘
                             ▼
              [ Supabase PostgreSQL + pgvector ]
              (Eksekusi RPC: match_knowledge)
                             │
                             ▼ (Relevant Profile Chunks)
              [ 3rd-Party LLM Provider ]
              (Context Injection + Streaming SSE)
                             │
                             ▼
              [ Client Streaming Render ]
```

---

## Tech Stack

| Kategori               | Teknologi                                                               |
| ---------------------- | ----------------------------------------------------------------------- |
| **Framework Core**     | Next.js (App Router, Server & Client Components)                        |
| **Language & Runtime** | TypeScript, Bun                                                         |
| **Styling**            | Tailwind CSS v4, PostCSS, Lucide React                                  |
| **UI Primitives**      | Base UI (`@base-ui/react`), Class Variance Authority (`cva`)            |
| **State & Theme**      | `next-themes` + native View Transitions API (animasi circular Telegram) |
| **AI & RAG Engine**    | Vercel AI SDK (`ai`), 3rd-party LLM Provider API                        |
| **Database & Storage** | Supabase (PostgreSQL, `pgvector`, Auth, Storage)                        |
| **Deployment**         | Vercel (Edge & Serverless Network)                                      |

---

## Project Structure

```text
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts              # Route handler streaming RAG (Vercel AI SDK)
│   ├── about/
│   │   └── page.tsx                  # Profil biografi, edukasi, organisasi
│   ├── projects/
│   │   └── page.tsx                  # Katalog proyek & filter tech stack
│   ├── experience/
│   │   └── page.tsx                  # Riwayat kerja & Resume viewer
│   ├── contact/
│   │   └── page.tsx                  # Kanal kontak & form pesan
│   ├── globals.css                   # Token tema CSS (Light/Dark)
│   ├── layout.tsx                    # Root shell layout & provider pembungkus
│   └── page.tsx                      # Halaman Home: Conversational AI Canvas
├── components/
│   ├── chat/                         # Komponen AI Chat
│   │   ├── ChatInput.tsx             # Input bar melayang & action buttons
│   │   ├── ChatMessages.tsx          # Balon percakapan pengguna & bot
│   │   └── PromptChips.tsx           # Rekomendasi pertanyaan cepat
│   ├── portfolio/                    # Komponen Portofolio Modular
│   │   ├── ProjectCard.tsx           # Kartu proyek (DeepWell, SkyBite, dll.)
│   │   └── TimelineItem.tsx          # Milestone riwayat kerja & edukasi
│   ├── ui/                           # Primitif UI (tooltip, button, badge)
│   ├── Navbar.tsx                    # Header bar atas + toggle tema Telegram
│   ├── Sidebar.tsx                   # Navigasi utama ala ChatGPT + quick links
│   ├── theme-provider.tsx            # Provider tema next-themes (PROTECTED)
│   └── ThemeTransitionStyles.tsx     # Keyframe circular transition (PROTECTED)
├── lib/
│   ├── ai/
│   │   ├── embedding.ts              # Utilitas pembuatan vektor teks
│   │   └── prompts.ts                # System prompt persona & guardrail Sultan
│   ├── supabase/
│   │   ├── client.ts                 # Supabase browser client
│   │   └── server.ts                 # Supabase server client (Service Role)
│   └── utils.ts                      # Class merger helper (cn)
├── docs/                             # Dokumentasi living context
│   ├── PRD.md
│   ├── DESIGN_SYSTEM.md
│   └── ARCHITECTURE.md
└── public/                           # Aset statis (Photo_Profile.webp, Resume.pdf)
```

---

## Data Flow

### 1. Alur Percakapan RAG (Home Chat)

1. **User Action** — Pengunjung memilih prompt chip atau mengetik pesan manual di `ChatInput.tsx`.
2. **Request Dispatch** — Hook `useChat` mengirim riwayat percakapan via HTTP POST ke `/api/chat`.
3. **Guardrail Check** — Server mengecek rate limit per IP dan memastikan topik relevan dengan portofolio.
4. **Vector Retrieval** — Pertanyaan diubah menjadi vektor via embedding model, lalu dicari di Supabase lewat RPC `match_knowledge` (cosine similarity tertinggi).
5. **Prompt Augmentation** — Potongan data profil disuntikkan ke system prompt beserta batasan persona bot.
6. **Streaming Generation** — LLM pihak ketiga menghasilkan jawaban yang dialirkan ke browser via SSE.
7. **Client Render** — Jawaban tampil bertahap (streaming typewriter) di layar chat.

### 2. Alur Halaman Portofolio & Kesiapan CMS

1. Pengunjung membuka `/projects` atau `/about`.
2. Halaman mengambil data terstruktur dari tabel Supabase (`projects`, `experiences`).
3. Data dirender ke grid kartu proyek dan timeline pengalaman.
4. **Peluang CMS** — Saat data baru ditambahkan/diubah lewat antarmuka admin, trigger database otomatis meng-update entri tabel sekaligus generate embedding baru ke tabel `knowledge_base`.

---

## Database & Storage (Supabase)

### 1. Skema Ekstensi & Tabel Vektor

```sql
-- Aktifkan ekstensi pgvector
CREATE EXTENSION IF NOT EXISTS vector;

-- Tabel Penyimpanan Pengetahuan RAG
CREATE TABLE knowledge_base (
    id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title      TEXT NOT NULL,
    category   TEXT NOT NULL,  -- 'project', 'experience', 'education', 'bio', 'skill'
    content    TEXT NOT NULL,
    metadata   JSONB DEFAULT '{}'::jsonb,
    embedding  VECTOR(1536),  -- Disesuaikan dengan model embedding
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Fungsi Pencarian Kemiripan Vektor (Cosine Similarity)
CREATE OR REPLACE FUNCTION match_knowledge(
    query_embedding VECTOR(1536),
    match_threshold FLOAT,
    match_count     INT
)
RETURNS TABLE (
    id         UUID,
    title      TEXT,
    category   TEXT,
    content    TEXT,
    similarity FLOAT
)
LANGUAGE plpgsql STABLE
AS $$
BEGIN
    RETURN QUERY
    SELECT
        kb.id,
        kb.title,
        kb.category,
        kb.content,
        1 - (kb.embedding <=> query_embedding) AS similarity
    FROM knowledge_base kb
    WHERE 1 - (kb.embedding <=> query_embedding) > match_threshold
    ORDER BY similarity DESC
    LIMIT match_count;
END;
$$;
```

### 2. Skema Tabel Portofolio (Persiapan CMS)

| Tabel             | Kolom                                                                                                                               |
| ----------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| **`projects`**    | `id`, `slug`, `title`, `description`, `tech_stack` (text[]), `github_url`, `demo_url`, `order_index`, `is_featured`, `is_published` |
| **`experiences`** | `id`, `role`, `company`, `location`, `period`, `description_bullets` (text[]), `type` ('work' \| 'education' \| 'organization')     |

---

## External Services & Integrasi

| Layanan                    | Fungsi                                                   |
| -------------------------- | -------------------------------------------------------- |
| **3rd-Party LLM Provider** | Inferensi LLM via Vercel AI SDK (API key aman di server) |
| **Supabase Cloud**         | PostgreSQL, `pgvector`, autentikasi CMS, storage aset    |
| **Vercel Platform**        | Hosting frontend, DNS, serverless backend handler        |

---

## Deployment & Environment Variables

Proyek dideploy di Vercel dengan integrasi Git CI/CD.

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key   # Khusus server-side

# LLM Provider
AI_GATEWAY_API_KEY=your-api-key
AI_MODEL_NAME=your-preferred-model
AI_EMBEDDING_MODEL=text-embedding-3-small
```

---

## Scalability & Security Notes

1. **Server-Side Key Isolation** — API key LLM dan Supabase Service Role Key tidak boleh bocor ke client bundle (`NEXT_PUBLIC_`).
2. **In-Memory Rate Limiting** — Batasi endpoint `/api/chat` maksimal **15 request/IP/menit** untuk menjaga kuota API.
3. **Session Caching** — Pertanyaan umum dari prompt chips dapat di-cache di level edge untuk menghemat token LLM.
4. **CMS Administration Scope** — Struktur data dipisah ke skema relasional agar rute `/admin` mudah diproteksi dengan Supabase Auth.

---

**Perubahan yang dilakukan:**

- Tech Stack, skema tabel, dan external services diubah dari list menjadi **tabel** agar lebih mudah dibaca.
- Spasi berlebih dan inkonsistensi indentasi dirapikan.
- SQL di-format ulang agar kolom sejajar.
- Bahasa informal (_pake, jalanin, ngirim, ngecek, dll._) dinormalisasi ke bahasa baku.
- Penomoran dan pemisah antar section dikonsistenkan.
