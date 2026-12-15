import { profileData } from "@/lib/data/portfolio";

export function generateLocalResponse(query: string): {
  content: string;
  links: Array<{ label: string; href: string }>;
} {
  const q = query.toLowerCase();

  // 1. Resume / CV
  if (q.includes("resume") || q.includes("cv") || q.includes("unduh") || q.includes("download")) {
    return {
      content: `Anda dapat mengunduh berkas Curriculum Vitae resmi Sultan Abdul Fatah (format PDF) langsung melalui tautan di bawah ini. Tersedia dua versi: Bahasa Indonesia dan English. Dokumen tersebut merangkum riwayat pendidikan, pengalaman kerja magang di Studio Yoga meMULAi, penghargaan bootcamp Data Science DBS Foundation, serta daftar proyek teknis secara lengkap.`,
      links: [
        { label: "Unduh CV (Bahasa Indonesia)", href: "/Resume.pdf" },
        { label: "Unduh CV (English)", href: "/Resume-EN.pdf" },
        { label: "Lihat Halaman Kredensial", href: "/experience" },
      ],
    };
  }

  // 2. Keahlian & Tech Stack
  if (
    q.includes("keahlian") ||
    q.includes("skill") ||
    q.includes("tech") ||
    q.includes("stack") ||
    q.includes("kemampuan")
  ) {
    const aiSkills = profileData.skills.ai_data.join(", ");
    const webSkills = profileData.skills.languages_db.join(", ");
    const toolSkills = profileData.skills.frameworks_tools.join(", ");
    return {
      content: `Keahlian teknis utama Sultan Abdul Fatah terbagi menjadi dua pilar utama:\n\n1. **AI, LLM & Data Science**: ${aiSkills}.\n2. **Pemrograman & basis data**: ${webSkills}.\n3. **Framework & alat**: ${toolSkills}.\n\nSultan memiliki pengalaman nyata membangun pipeline RAG berbasis Supabase pgvector dan backend real-time.`,
      links: [
        { label: "Lihat Profil Lengkap di About", href: "/about" },
        { label: "Eksplorasi Proyek", href: "/projects" },
      ],
    };
  }

  // 3. Proyek Unggulan (DeepWell, SkyBite, IMDB)
  if (
    q.includes("proyek") ||
    q.includes("project") ||
    q.includes("deepwell") ||
    q.includes("skybite") ||
    q.includes("imdb") ||
    q.includes("nolan") ||
    q.includes("karya")
  ) {
    return {
      content: `Berikut adalah proyek unggulan yang telah dikembangkan oleh Sultan Abdul Fatah:\n\n• **DeepWell (2026)**: Sistem analisis korelasi kesehatan mental & gaya hidup menggunakan Python, SMOTE untuk data imbalance, dan dashboard interaktif di Streamlit Cloud.\n• **SkyBite (2026)**: Sistem rekomendasi makanan berbasis cuaca real-time dengan arsitektur decoupled FastAPI (backend) dan Next.js (frontend) berlatensi di bawah 300ms.\n• **IMDB Sentiment Analysis (2025)**: Analisis persepsi publik terhadap karya Christopher Nolan mengintegrasikan LLM IBM Granite untuk klasifikasi opini dari 50K ulasan film.`,
      links: [
        { label: "Katalog Proyek & Arsitektur", href: "/projects" },
        { label: "Hubungi Sultan", href: "/contact" },
      ],
    };
  }

  // 4. Pengalaman Kerja & Bootcamp
  if (
    q.includes("pengalaman") ||
    q.includes("kerja") ||
    q.includes("experience") ||
    q.includes("magang") ||
    q.includes("intern") ||
    q.includes("yoga") ||
    q.includes("dicoding") ||
    q.includes("dbs") ||
    q.includes("bootcamp")
  ) {
    return {
      content: `Riwayat pengalaman profesional dan program intensif Sultan Abdul Fatah meliputi:\n\n1. **Studio Yoga meMULAi — AI Engineer magang (Feb 2026 - Mei 2026)**:\n   Membangun pipeline RAG menggunakan Supabase pgvector, CMS internal untuk data Q&A embedding, backend service Node.js (Baileys) untuk chatbot WhatsApp, serta integrasi LLM Anthropic Claude.\n\n2. **Coding Camp by DBS Foundation x Dicoding Indonesia (Jul 2026)**:\n   Sebagai Data Science Awardee & Capstone Data Scientist, lulus dengan nilai rata-rata di atas 90/100 dalam 900 jam kurikulum, dan termasuk 4% terbaik dari 70.000 pendaftar.`,
      links: [
        { label: "Riwayat Pengalaman Detail", href: "/experience" },
        { label: "Unduh Resume.pdf", href: "/Resume.pdf" },
      ],
    };
  }

  // 5. Pendidikan (ITTS)
  if (
    q.includes("pendidikan") ||
    q.includes("kuliah") ||
    q.includes("itts") ||
    q.includes("ipk") ||
    q.includes("education") ||
    q.includes("kampus")
  ) {
    return {
      content: `Sultan Abdul Fatah saat ini menempuh studi S1 Informatika di **Institut Teknologi Tangerang Selatan (ITTS)** (periode Sep 2024 - Sep 2028 Expected), dengan perolehan Indeks Prestasi Kumulatif (IPK) saat ini sebesar **3.90 / 4.00**.\n\nFokus akademik diarahkan pada penerapan kecerdasan buatan, sains data, dan pengembangan aplikasi web skala modern.`,
      links: [
        { label: "Halaman Profil Akademik", href: "/about" },
        { label: "Lihat Riwayat & Kredensial", href: "/experience" },
      ],
    };
  }

  // 6. Kontak & Kolaborasi
  if (
    q.includes("kontak") ||
    q.includes("contact") ||
    q.includes("hubungi") ||
    q.includes("email") ||
    q.includes("linkedin") ||
    q.includes("kolaborasi")
  ) {
    return {
      content: `Anda dapat terhubung langsung dengan Sultan Abdul Fatah melalui kanal resmi berikut:\n\n• **Email**: ${profileData.email}\n• **LinkedIn**: ${profileData.linkedin}\n• **GitHub**: ${profileData.github}\n• **Domisili**: ${profileData.location}\n\nSultan terbuka untuk peluang magang, proyek rekayasa AI, serta kolaborasi riset software.`,
      links: [
        { label: "Kirim Pesan di Halaman Kontak", href: "/contact" },
        { label: "Unduh Resume Sultan", href: "/Resume.pdf" },
      ],
    };
  }

  // 7. General Profile summary
  if (
    q.includes("siapa") ||
    q.includes("profil") ||
    q.includes("sultan") ||
    q.includes("tentang") ||
    q.includes("about")
  ) {
    return {
      content: `**${profileData.name}** adalah ${profileData.title} yang berdomisili di ${profileData.location}.\n\nBeliau merupakan mahasiswa S1 Informatika di ITTS (IPK 3.90) yang aktif merancang pipeline AI terapan, implementasi Retrieval-Augmented Generation (RAG) dengan Supabase pgvector, serta perancangan aplikasi web fullstack berbasis Next.js dan FastAPI.`,
      links: [
        { label: "Halaman Lengkap About", href: "/about" },
        { label: "Daftar Proyek Showcase", href: "/projects" },
        { label: "Riwayat Pengalaman", href: "/experience" },
      ],
    };
  }

  // Strict Guardrail Default for out-of-scope queries
  return {
    content: `Saya adalah AI Concierge yang secara khusus bertugas memberikan informasi resmi seputar keahlian, proyek teknologi, riwayat kerja, dan latar belakang profesional Sultan Abdul Fatah.\n\nPertanyaan Anda tampaknya berada di luar ruang lingkup profil portofolio Sultan. Jika Anda memiliki pertanyaan teknis seputar proyek atau ingin menjalin kerja sama, silakan gunakan menu di bawah atau hubungi Sultan secara langsung.`,
    links: [
      { label: "Lihat Katalog Proyek", href: "/projects" },
      { label: "Kirim Pesan Kerja Sama", href: "/contact" },
      { label: "Unduh Resume (PDF)", href: "/Resume.pdf" },
    ],
  };
}
