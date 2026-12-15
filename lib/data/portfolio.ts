export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tech_stack: string[];
  github_url?: string;
  demo_url?: string;
  order_index: number;
  is_featured: boolean;
  is_published: boolean;
  architecture_summary?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  type: "work" | "education" | "organization";
  description_bullets: string[];
  summary?: string;
  credential_url?: string;
}

export interface Profile {
  name: string;
  nickname: string;
  title: string;
  headline: string;
  bio: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  status: string;
  availability: string;
  education: {
    institution: string;
    degree: string;
    gpa: string;
    period: string;
  };
  skills: {
    core: string[];
    ai_ml: string[];
    web_backend: string[];
    tools: string[];
  };
}

export const profileData: Profile = {
  name: "Sultan Abdul Fatah",
  nickname: "Sultan",
  title: "AI Engineer & Data",
  headline:
    "Mahasiswa Informatika ITTS. Membangun sistem AI yang dipakai orang, bukan hanya demo.",
  bio: "Mahasiswa Informatika semester lima di Institut Teknologi Tangerang Selatan dengan IPK 3,90 dari 4,00. Sebagian besar pekerjaannya ada di dua sisi: membuat model dan data benar-benar terpakai di produk, lalu menjaga bagian teknisnya tetap bisa dibaca orang lain. Magang terakhir di Studio Yoga meMULAi sebagai AI Engineer Intern, membangun asisten dukungan pelanggan berbasis RAG yang terhubung ke WhatsApp.",
  location: "Tangerang, Indonesia",
  email: "sultan.fatahhh@gmail.com",
  github: "https://github.com/Sultvnnnn",
  linkedin: "https://linkedin.com/in/sultan-fatahhh",
  status: "Terbuka untuk magang AI dan software",
  availability: "Tersedia untuk magang, proyek kolaborasi AI/Software Engineering, dan riset terapan.",
  education: {
    institution: "Institut Teknologi Tangerang Selatan",
    degree: "Bachelor of Informatics",
    gpa: "3.90 / 4.00",
    period: "Sep 2024 - Sep 2028 (Expected)",
  },
  skills: {
    core: [
      "Artificial Intelligence",
      "Data Science",
      "Machine Learning",
      "Software Engineering",
      "Web Development",
      "Data Engineering",
    ],
    ai_ml: [
      "Retrieval-Augmented Generation (RAG)",
      "Large Language Models (LLM)",
      "Prompt Engineering",
      "Vector Embeddings",
      "pgvector",
      "NLP",
      "SMOTE",
      "Scikit-Learn",
    ],
    web_backend: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript",
      "Node.js",
      "FastAPI",
      "Tailwind CSS v4",
      "Supabase",
      "PostgreSQL",
      "REST API",
    ],
    tools: ["Git", "GitHub", "Vercel", "Streamlit", "Jupyter", "Docker", "Bun"],
  },
};

export const experiencesData: Experience[] = [
  {
    id: "exp-studio-yoga-memulai",
    role: "Software Engineer Intern",
    company: "Studio Yoga meMULAi",
    location: "Jakarta, Indonesia (Remote)",
    period: "Feb 2026 - May 2026",
    type: "work",
    description_bullets: [
      "Membangun pipeline Retrieval-Augmented Generation (RAG) menggunakan Supabase dengan ekstensi pgvector, mengintegrasikan vector similarity search dan full-text search untuk meningkatkan akurasi pencarian data pada sistem knowledge base.",
      "Merancang dan mengelola struktur data pada Content Management System (CMS) internal untuk menyimpan, memperbarui, dan mengorganisir data Q&A berbasis embedding secara dinamis.",
      "Mengembangkan backend service mandiri berbasis Node.js (Baileys) untuk memproses dan menyalurkan data secara real-time dari WhatsApp ke sistem chatbot, termasuk logika eskalasi otomatis ke staf admin.",
      "Mengintegrasikan Large Language Model (LLM) Anthropic Claude ke dalam arsitektur backend menggunakan prompt engineering terstruktur untuk menghasilkan output data yang konsisten dan aman.",
      "Berkolaborasi dalam pengembangan arsitektur sistem end-to-end menggunakan ekosistem Next.js dan Vercel, memastikan integrasi antar komponen data berjalan lancar dari sisi backend ke frontend.",
    ],
  },
  {
    id: "exp-coding-camp-dbs-dicoding",
    role: "Data Science Awardee & Capstone Data Scientist",
    company: "Coding Camp by DBS Foundation x Dicoding Indonesia",
    location: "Remote",
    period: "Feb 2026 - Jul 2026",
    type: "organization",
    summary:
      "Program bootcamp intensif untuk mencetak talenta digital melalui pembelajaran end-to-end dan proyek kolaboratif.",
    description_bullets: [
      "Menyelesaikan bootcamp intensif Data Science dan meraih sertifikat kompetensi teknis.",
      "Berkolaborasi dalam tim untuk merancang sistem rekomendasi berbasis kecerdasan buatan (context-aware) secara end-to-end, mengeksekusi pra-pemrosesan data mentah hingga pemodelan algoritma Machine Learning, dan meraih Skor Akhir 92.",
      "Meraih skor Peer Review sempurna (100) atas kontribusi teknis dan kolaborasi tim yang konsisten sepanjang proyek.",
    ],
  },
  {
    id: "exp-itts-education",
    role: "Undergraduate Student",
    company: "Institut Teknologi Tangerang Selatan (ITTS)",
    location: "Tangerang Selatan, Indonesia",
    period: "Sep 2024 - Sep 2028 (Expected)",
    type: "education",
    summary: "Program Studi S1 Informatika dengan fokus Kecerdasan Buatan dan Sains Data.",
    description_bullets: [
      "Meraih Indeks Prestasi Kumulatif (IPK) 3.90 / 4.00.",
      "Aktif mengeksplorasi implementasi sistem AI terapan, Machine Learning, dan rekayasa perangkat lunak web modern.",
    ],
  },
];

export const projectsData: Project[] = [
  {
    id: "proj-deepwell",
    slug: "deepwell",
    title: "DeepWell - Mental Health & Lifestyle Correlation Analysis System",
    category: "Data Science & Machine Learning",
    year: "2026",
    description:
      "Membangun pipeline data end-to-end (data wrangling, cleaning, SMOTE untuk class imbalance) menggunakan Python, serta men-deploy dashboard analitik interaktif ke Streamlit Cloud untuk visualisasi data ke stakeholder.",
    tech_stack: ["Python", "Pandas", "Scikit-Learn", "Streamlit", "SMOTE", "Data Visualization"],
    github_url: "https://github.com/Sultvnnnn",
    demo_url: "https://github.com/Sultvnnnn",
    order_index: 1,
    is_featured: true,
    is_published: true,
    architecture_summary:
      "Data pipeline berbasis Python dengan penanganan data imbalance menggunakan SMOTE, dilanjutkan analisis multivariat dan deployment dashboard visual interaktif di Streamlit Cloud.",
  },
  {
    id: "proj-skybite",
    slug: "skybite",
    title: "SkyBite - Weather-Based Food Recommendation System",
    category: "Web Application & REST API",
    year: "2026",
    description:
      "Merancang arsitektur client-server dengan FastAPI (backend) dan Next.js (frontend) yang mengintegrasikan data cuaca real-time via API eksternal, dengan waktu respons sistem di bawah 300ms.",
    tech_stack: ["FastAPI", "Python", "Next.js", "React", "REST API", "Tailwind CSS"],
    github_url: "https://github.com/Sultvnnnn",
    demo_url: "https://github.com/Sultvnnnn",
    order_index: 2,
    is_featured: true,
    is_published: true,
    architecture_summary:
      "Arsitektur decoupled micro-service dengan FastAPI berkemampuan asynchronous processing dan caching cuaca real-time, dihubungkan ke antarmuka Next.js yang responsif.",
  },
  {
    id: "proj-imdb-nolan-sentiment",
    slug: "imdb-nolan-sentiment",
    title: "Public Perception Analysis of Christopher Nolan - IMDB 50K Sentiment Analysis",
    category: "NLP & Large Language Models",
    year: "2025",
    description:
      "Mengolah dan membersihkan dataset IMDB 50K, menerapkan LLM IBM Granite untuk klasifikasi opini, serta menyusun output reproducible berupa notebook dan dokumentasi metodologi.",
    tech_stack: ["Python", "NLP", "LLM", "IBM Granite", "Jupyter", "Sentiment Analysis"],
    github_url: "https://github.com/Sultvnnnn",
    demo_url: "https://github.com/Sultvnnnn",
    order_index: 3,
    is_featured: true,
    is_published: true,
    architecture_summary:
      "Pipeline NLP komparatif yang menguji akurasi zero-shot dan few-shot prompting model IBM Granite pada sentimen ulasan film berskala besar.",
  },
];

export const promptSuggestions = [
  "Ringkas keahlian utama Sultan",
  "Tampilkan proyek AI unggulan",
  "Apa pengalaman Sultan di bidang RAG & LLM?",
  "Bagaimana riwayat pendidikan Sultan di ITTS?",
  "Bagaimana cara menghubungi Sultan?",
  "Unduh berkas resume / CV Sultan",
];
