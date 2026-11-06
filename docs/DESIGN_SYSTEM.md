# Design System — BetterCallSull Portfolio

## Brand Direction
Minimalist Utilitarian & Developer-Grade UI. Terinspirasi dari estetika perkakas engineer modern (Linear, Raycast, Vercel) yang mengutamakan fungsi, keterbacaan, dan tipografi presisi tanpa ornamen dekoratif berlebihan.

---

## Protected Component: Telegram-Style Theme Transition
> **CRITICAL INSTRUCTION FOR AI AGENTS**:
> Dilarang menghapus, merombak, atau mengganti logika transisi circular dark/light mode yang ada pada `ThemeTransitionStyles.tsx` dan `theme-provider.tsx`. Komponen ini merupakan fitur identitas utama.
>
> **Aturan Optimasi Performa (Anti-Lag / 60 FPS):**
> 1. Gunakan native **View Transitions API** (`document.startViewTransition`) saat didukung browser.
> 2. Animasi lingkaran reveal wajib memanfaatkan CSS `clip-path` yang diproses langsung pada GPU layer (`will-change: clip-path`).
> 3. Hindari memicu re-render state React yang berat di tengah transisi (durasi ideal: 350ms–400ms dengan timing `cubic-bezier(0.4, 0, 0.2, 1)`).

---

## Color Tokens

### Light Theme
- `--color-canvas`: `#ffffff` (Area baca utama dan canvas chat)
- `--color-surface`: `#f9f9fb` (Latar sidebar, input bar, elevated panel)
- `--color-text-primary`: `#0d0d0d` (Heading, body text, ikon aktif)
- `--color-text-secondary`: `#5d5d65` (Deskripsi, metadata, sublabel)
- `--color-text-muted`: `#8c8c95` (Placeholder, timestamp, state nonaktif)
- `--color-border-hairline`: `rgba(0, 0, 0, 0.08)` (Divider dan border 1px)
- `--color-hover-veil`: `rgba(0, 0, 0, 0.04)` (Hover wash pada button/card)

### Dark Theme
- `--color-canvas`: `#09090b` (Area baca utama dan canvas chat)
- `--color-surface`: `#141417` (Latar sidebar, input bar, elevated panel)
- `--color-text-primary`: `#f4f4f5` (Heading, body text, ikon aktif)
- `--color-text-secondary`: `#a1a1aa` (Deskripsi, metadata, sublabel)
- `--color-text-muted`: `#71717a` (Placeholder, timestamp, state nonaktif)
- `--color-border-hairline`: `rgba(255, 255, 255, 0.09)` (Divider dan border 1px)
- `--color-hover-veil`: `rgba(255, 255, 255, 0.05)` (Hover wash pada button/card)

### Functional Accents
- `--accent-status-active`: `#22c55e` (Indikator status ketersediaan kolaborasi)
- `--accent-code-bg`: `rgba(125, 125, 125, 0.12)` (Inline code snippet background)

---

## Typography

### Font Families
- **Interface / Body**: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
- **Monospace / Technical**: `ui-monospace, "JetBrains Mono", "Geist Mono", monospace` (Digunakan pada tag keahlian, prompt chips, tanggal, dan metadata teknis)

### Scale & Hierarchy
- **Display / Welcome**: `24px` | Weight: `600` | Line Height: `1.33`
- **Section Heading (H2)**: `20px` | Weight: `600` | Line Height: `1.4`
- **Card Title (H3)**: `16px` | Weight: `600` | Line Height: `1.45`
- **Body Regular**: `15px` | Weight: `400` | Line Height: `1.55`
- **Caption / Mono Meta**: `13px` | Weight: `400` | Line Height: `1.4`

---

## Spacing & Elevation
- **Spacing Scale**: `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`
- **Border Radius**:
  - Buttons, Inputs, Cards: `10px`
  - Tech Badges & Prompt Chips: `6px` atau `9999px` (Pill)
  - Floating Panels: `12px`
- **Elevation Principle**: Flat-by-design. Tidak menggunakan drop-shadow tebal; pemisahan bidang murni menggunakan 1px hairline border (`--color-border-hairline`).

---

## Components

### 1. Conversational Interface (Home)
- **Chat Canvas**: Terpusat dengan `max-width: 768px`.
- **Suggested Prompt Chips**: Muncul saat chat kosong di atas input bar. Menggunakan font mono 13px, border hairline tipis, dan efek hover subtle wash.
- **Message Bubbles**: Rata kiri untuk AI (tanpa bubble tebal, render markdown bersih), rata kanan dengan surface lembut untuk prompt pengguna.
- **Chat Input Bar**: Melayang di bagian bawah dengan border hairline 1px, latar `--color-surface`, serta action button terintegrasi di pojok kanan.

### 2. Standard Portfolio Elements
- **Project Showcase Card (`/projects`)**: Latar `--color-surface`, border hairline 1px, memuat thumbnail, deskripsi ringkas, deretan badge teknologi (mono), serta tombol tautan demo/repo.
- **Experience Timeline (`/experience`)**: Border divider vertikal tipis di sisi kiri dengan penanda milestone minimalis.
- **Direct Action Buttons**: Tombol "Download Resume" dan link profil profesional (GitHub, LinkedIn) berupa ghost button atau pill border button.

### 3. Sidebar Navigation
- Lebar tetap `260px` pada layar desktop.
- Memuat navigasi utama (`Home / Chat`, `About`, `Projects`, `Experience`, `Contact`).
- State aktif ditandai dengan latar `--color-hover-veil` dan teks berbobot medium (`500`).
- Footer sidebar memuat toggle tema animasi Telegram dan ringkasan link eksternal.

---

## States
- **Hover**: Mengisi background dengan `--color-hover-veil` tanpa mengubah posisi elemen.
- **Focus**: Border berganti menjadi kontras 1px solid tanpa outline offset berwarna mencolok.
- **Streaming State**: Kursor berkedip (*blinking cursor*) monokromatis di ujung teks respons AI.
- **Disabled**: Opacity `0.4` dengan pointer events dinonaktifkan.

---

## Responsive Rules
- **Desktop (`>= 768px`)**: Layout dua kolom (Sidebar statis 260px + Konten utama terpusat).
- **Mobile (`< 768px`)**: Sidebar berubah menjadi collapsible slide-over drawer yang dipicu dari ikon header. Chat input bar dan kartu portofolio menyesuaikan lebar layar dengan margin horizontal `16px`.

---

## Accessibility
- Kontras rasio teks terhadap background minimal `4.5:1` pada mode terang dan gelap.
- Semua elemen interaktif memiliki label `aria-label` yang jelas (terutama tombol icon-only pada chat bar dan switcher tema).
- Mendukung navigasi keyboard penuh (`Tab`, `Shift+Tab`, `Enter`).