# Product Requirements Document (PRD)

## Product Overview
- **Product Name**: BetterCallSull — Hybrid AI Conversational Portfolio
- **One-line Description**: Website portofolio profesional Sultan Abdul Fatah dengan arsitektur hibrida: antarmuka percakapan AI berbasis RAG di beranda (Home) untuk eksplorasi kilat tanpa membaca teks panjang, serta halaman portofolio konvensional (About, Projects, Experience, Contact) untuk navigasi terstruktur.
- **Product Vision**: Membuktikan kompetensi teknis di bidang AI/Software Engineering secara langsung (live proof-of-work) melalui AI Concierge yang interaktif, sekaligus menyediakan akses terstruktur dan cepat bagi recruiter maupun calon klien untuk meninjau riwayat, karya, dan kontak profesional.

---

## Problem
1. **Recruiter Fatigue & Time Constraints**: Perekrut atau tech lead sering kali hanya memiliki waktu 30–60 detik untuk meninjau portofolio. Membaca teks panjang (*wall of text*) terasa melelahkan saat mereka hanya mencari verifikasi keahlian tertentu (misal: "Apakah Sultan berpengalaman dengan RAG dan Next.js?").
2. **Keterbatasan Portofolio Statis**: Portofolio statis konvensional bersifat pasif dan tidak secara langsung mendemonstrasikan kapabilitas implementasi AI modern.
3. **Kebutuhan Format yang Berbeda Antara Pengunjung**: 
   - Sebagian pengunjung menyukai interaksi langsung via tanya-jawab (interactive exploration).
   - Sebagian pengunjung tetap menginginkan halaman portofolio visual standar (katalog proyek, daftar riwayat kerja/pendidikan, halaman kontak) yang mudah ditelusuri tanpa mengetik.

---

## Goal
1. Menyediakan **AI Chat Concierge di Home** bergaya ChatGPT/Gemini berbasis RAG yang dapat menjawab pertanyaan seputar keahlian, pengalaman, dan latar belakang Sultan secara akurat dan instan.
2. Mempertahankan **Halaman Portofolio Konvensional** (`/about`, `/projects`, `/experience`, `/contact`) agar pengunjung yang ingin membaca secara manual tetap memiliki akses visual yang terstruktur.
3. Menghubungkan respon AI dengan navigasi website (*hybrid deep-linking*): AI dapat merekomendasikan dan menyematkan kartu/link langsung ke halaman proyek atau kontak terkait.
4. Menerapkan sistem desain monokromatik utilitarian (*graphite ink on warm paper*, border hairline 1px) yang cepat dimuat dan bebas distraksi visual.

---

## Target Users
1. **Tech Recruiters & HR Generalists**: Mencari ringkasan profil, verifikasi tech stack, dan akses cepat untuk mengunduh Resume PDF.
2. **Engineering Managers & Tech Leads**: Ingin menguji pemahaman teknis Sultan secara langsung melalui implementasi chatbot RAG, serta meninjau studi kasus proyek di halaman `/projects`.
3. **Calon Klien & Mitra Kolaborasi**: Mencari layanan atau kolaborasi pembuatan aplikasi/model AI dan membutuhkan kontak langsung via formulir atau media sosial.

---

## Core Features

### 1. Home — AI Chatbot Concierge (RAG Interface)
- **ChatGPT-Style Layout**: Layar percakapan bersih terpusat (max-width 720–768px) dengan kolom input teks di bagian bawah.
- **RAG Knowledge Base**: Sistem penelusuran fakta yang hanya memuat basis pengetahuan resmi tentang profil, proyek, sertifikasi, tech stack, dan edukasi Sultan.
- **Strict Guardrails**: Chatbot menolak secara sopan pertanyaan di luar profil Sultan (contoh: pertanyaan umum, resep, kode acak) dan tahan terhadap teknik *prompt injection*.
- **Suggested Prompt Chips**: Chip rekomendasi pertanyaan di halaman awal untuk pengunjung yang enggan mengetik (misal: *"Ringkas keahlian utama Sultan"*, *"Tampilkan proyek AI unggulan"*, *"Unduh resume"*).
- **Token Streaming**: Animasi streaming token secara real-time untuk meminimalkan persepsi waktu tunggu (TTFT rendah).

### 2. Standard Portfolio Pages
- **About (`/about`)**: Profil lengkap, biografi profesional, latar belakang pendidikan (S1 Informatika ITTS), sertifikasi, dan minat riset (Data Science, Machine Learning, Web Dev).
- **Projects (`/projects`)**: Katalog proyek showcase (misal: LaporPohon, implementasi RAG, dsb.) lengkap dengan ringkasan masalah, arsitektur, tech stack, live demo, dan link repositori GitHub.
- **Experience & Resume (`/experience` atau `/resume`)**: Riwayat pengalaman organisasi/magang, program pelatihan intensif (DBS Foundation Coding Camp, Hacktiv8, Dicoding), serta tombol unduh dan preview berkas `Resume.pdf`.
- **Contact (`/contact`)**: Jalur kontak langsung (Email, LinkedIn, GitHub, WhatsApp/Telegram opsional) dan formulir pesan cepat.

### 3. Unified Sidebar Navigation
- **Navigation Menu**: Akses cepat ke halaman utama dan sekunder:
  - *New Chat / AI Home*
  - *About Me*
  - *Projects Showcase*
  - *Experience & Credentials*
  - *Get in Touch*
- **Persistent Utilities (Footer)**: Tombol unduh Resume (`Resume.pdf`), tautan GitHub, dan profil LinkedIn yang selalu terlihat tanpa harus masuk ke percakapan chat.
- **Responsive Drawer**: Sidebar dapat disembunyikan/dimunculkan melalui hamburger button pada layar perangkat bergerak (mobile/tablet).

---

## User Flows

### Flow 1: Fast-track Exploration via AI (Recruiter Malas Baca)
1. Pengunjung masuk ke `www.bettercallsull.space` dan langsung disambut tampilan Home Chat.
2. Pengunjung mengklik salah satu *Prompt Chip* (misal: *"Apa pengalaman Sultan di bidang AI & Data Science?"*).
3. AI mengembalikan ringkasan relevan beserta link ke proyek terkait di `/projects`.
4. Pengunjung mengklik tombol *"Download Resume"* pada footer sidebar atau link di dalam pesan AI untuk menyimpan CV.

### Flow 2: Traditional Browsing (Recruiter Konvensional)
1. Pengunjung masuk ke website dan memilih menu **Projects** di sidebar.
2. Pengunjung memfilter dan melihat detail kartu proyek serta mengecek repositori GitHub/live demo.
3. Pengunjung beralih ke halaman **Experience** untuk melihat riwayat pelatihan/pendidikan.
4. Pengunjung berpindah ke halaman **Contact** untuk mengirim pesan kerja sama.

### Flow 3: Hybrid Inquiry (Dari Halaman Statis ke AI)
1. Pengunjung sedang meninjau proyek di `/projects` dan ingin tahu alasan pemilihan arsitektur tertentu.
2. Pengunjung mengklik tombol *"Ask AI about this project"* atau kembali ke **Home**.
3. Pertanyaan otomatis terisi di chat box, dan AI menjawab detail teknisnya berdasarkan dokumen studi kasus.

---

## Requirements

### 1. Functional Requirements
- **FR-1**: Menyediakan sesi chat peramban yang mempertahankan riwayat percakapan selama sesi berlangsung (tidak hilang saat berpindah antar halaman).
- **FR-2**: RAG retrieval harus menyaring konteks dari dokumen profil internal sebelum memicu respons model bahasa.
- **FR-3**: AI harus menyertakan rujukan internal (deep link) ke halaman `/projects` atau `/contact` jika relevan dengan pertanyaan.
- **FR-4**: Seluruh halaman tradisional (`/about`, `/projects`, `/experience`, `/contact`) harus dapat diakses langsung via URL (SSR / Static Rendering) untuk keperluan SEO dan direct link sharing.

### 2. UX & UI Requirements
- **UR-1 (Design Language)**: Mengadopsi palet monokromatik `DESIGN.md`:
  - Canvas: Pure White (`#ffffff`)
  - Sidebar: Sidebar Mist (`#f9f9f9`)
  - Primary Text: Graphite Ink (`#0d0d0d`)
  - Secondary Text: Mid Ash (`#5d5d5d`)
  - Border: 1px Hairline (`#0000001a`) tanpa drop-shadow tebal.
- **UR-2 (Typography)**: System font stack (`-apple-system`, `system-ui`, `BlinkMacSystemFont`, `Segoe UI`) dengan skala proporsional (Heading 24px/600, Body 16px/400, Caption 14px/400).
- **UR-3 (Interactivity)**: Border radius 10px pada elemen tombol, kartu, dan menu navigasi. Hover state menggunakan efek lembut `Hover Veil` (`rgba(0,0,0,0.05)`).
- **UR-4 (Mobile Support)**: Sidebar otomatis menjadi modal slide-over/drawer pada viewport < 768px.

### 3. Performance & Safety Requirements
- **PR-1 (Latency)**: Time-to-First-Token (TTFT) untuk respons chat di bawah 800 ms.
- **PR-2 (Lightweight Bundle)**: Tidak memuat webfont eksternal yang berat; memanfaatkan native system font stack.
- **PR-3 (Guardrail / Hallucination Rate)**: 0% toleransi halusinasi data profil. Jika informasi tidak tersedia di basis data, bot harus menyatakan bahwa informasi belum tercatat dan mengarahkan ke halaman `/contact`.
- **PR-4 (API Security)**: Kunci API LLM/Embedding wajib diproses di sisi server (Server-Side Route Handlers) dan tidak pernah bocor ke sisi klien.

### 4. Platform & Technology Stack
- **Framework**: Next.js (App Router), React 19, TypeScript.
- **Styling**: Tailwind CSS (menggunakan konfigurasi token dari `DESIGN.md`).
- **AI Integration**: Vercel AI SDK (`ai` & `@ai-sdk`) dengan provider LLM hemat biaya/latensi rendah.
- **Knowledge Base Storage**: Dokumen teks terstruktur (Markdown/JSON) di direktori repositori dengan vector indexing lokal atau serverless vector database.

---

## Success Metrics
- **Engagement Balance**: Minimal 50% pengunjung mencoba fitur chat di Home, dan minimal 40% menelusuri halaman tradisional (`/projects` atau `/about`).
- **Resume Conversion**: Peningkatan unduhan berkas `Resume.pdf` baik via tombol sidebar maupun rekomendasi AI.
- **Akurasi RAG**: Evaluasi kueri menunjukkan bot tidak keluar jalur konteks (*out-of-scope breach rate* < 1%).
- **Kecepatan Akses**: Skor Google Lighthouse Performance di atas 90 untuk seluruh halaman.

---

## Out of Scope (V1)
- Autentikasi akun atau manajemen profil multi-pengguna.
- Voice input / audio output (TTS/STT).
- Dashboard CMS berbasis GUI untuk mengedit artikel/proyek (seluruh data dikelola langsung lewat file Markdown/JSON repositori).
- General AI Assistant mode (bot dilarang mengerjakan tugas umum di luar konteks portofolio Sultan).