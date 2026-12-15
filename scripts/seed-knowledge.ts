import { existsSync } from "node:fs";

if (existsSync(".env.local")) {
  process.loadEnvFile(".env.local");
} else if (existsSync(".env")) {
  process.loadEnvFile(".env");
}

import { db } from "../lib/db";
import { knowledgeBase, projects, experiences } from "../lib/db/schema";
import { profileData, experiencesData, projectsData } from "../lib/data/portfolio";

async function seed() {
  console.log("Seeding database via Drizzle ORM...");

  // 1. Seed Projects
  console.log("Seeding projects...");
  for (const proj of projectsData) {
    await db
      .insert(projects)
      .values({
        id: proj.id,
        slug: proj.slug,
        title: proj.title,
        category: proj.category,
        year: proj.year,
        description: proj.description,
        techStack: proj.tech_stack,
        githubUrl: proj.github_url,
        demoUrl: proj.demo_url,
        orderIndex: proj.order_index,
        isFeatured: proj.is_featured,
        isPublished: proj.is_published,
        architectureSummary: proj.architecture_summary,
      })
      .onConflictDoUpdate({
        target: projects.id,
        set: {
          slug: proj.slug,
          title: proj.title,
          category: proj.category,
          year: proj.year,
          description: proj.description,
          techStack: proj.tech_stack,
          githubUrl: proj.github_url,
          demoUrl: proj.demo_url,
          orderIndex: proj.order_index,
          isFeatured: proj.is_featured,
          isPublished: proj.is_published,
          architectureSummary: proj.architecture_summary,
        },
      });
  }

  // 2. Seed Experiences
  console.log("Seeding experiences...");
  for (const exp of experiencesData) {
    await db
      .insert(experiences)
      .values({
        id: exp.id,
        role: exp.role,
        company: exp.company,
        location: exp.location,
        period: exp.period,
        type: exp.type,
        descriptionBullets: exp.description_bullets,
        summary: exp.summary,
        credentialUrl: exp.credential_url,
      })
      .onConflictDoUpdate({
        target: experiences.id,
        set: {
          role: exp.role,
          company: exp.company,
          location: exp.location,
          period: exp.period,
          type: exp.type,
          descriptionBullets: exp.description_bullets,
          summary: exp.summary,
          credentialUrl: exp.credential_url,
        },
      });
  }

  // 3. Clear & Seed Knowledge Base (FTS Chunks)
  console.log("Seeding knowledgeBase chunks...");
  await db.delete(knowledgeBase);

  const knowledgeChunks = [
    {
      title: "Sultan Abdul Fatah - Profil Biografi & Ringkasan Profesional",
      category: "bio",
      content: `${profileData.name} (${profileData.nickname}) adalah seorang ${profileData.title} yang berdomisili di ${profileData.location}. ${profileData.headline} ${profileData.bio} Status saat ini: ${profileData.status}. Ketersediaan: ${profileData.availability}. Mahasiswa S1 Informatika di Institut Teknologi Tangerang Selatan (ITTS) dengan IPK 3.90/4.00. Menguasai pengembangan solusi Kecerdasan Buatan (AI), Large Language Models (LLM), Retrieval-Augmented Generation (RAG), Supabase pgvector, dan sistem web backend modern.`,
      metadata: { slug: "about", links: ["/about", "/contact"] },
    },
    {
      title: "Keahlian Teknis & Tech Stack Sultan Abdul Fatah",
      category: "skill",
      content: `Keahlian teknis utama Sultan Abdul Fatah:\n- AI & Machine Learning: ${profileData.skills.ai_ml.join(", ")}, RAG (Retrieval-Augmented Generation), Prompt Engineering, Vector Embeddings, pgvector, NLP, Scikit-Learn, SMOTE.\n- Web & Backend Development: ${profileData.skills.web_backend.join(", ")}, Next.js (App Router), React 19, TypeScript, Node.js, FastAPI, Supabase, PostgreSQL, REST API, Tailwind CSS v4.\n- Core Disciplines: ${profileData.skills.core.join(", ")}.\n- Tools & DevOps: ${profileData.skills.tools.join(", ")}, Bun, Docker, Git, GitHub, Vercel, Streamlit, Jupyter.`,
      metadata: { slug: "skills", links: ["/about", "/projects"] },
    },
    {
      title: "Pendidikan Formal - S1 Informatika ITTS",
      category: "education",
      content: `Sultan Abdul Fatah menempuh pendidikan tinggi formal di ${profileData.education.institution} (${profileData.education.period}) dengan program studi ${profileData.education.degree}. Meraih Indeks Prestasi Kumulatif (IPK) saat ini sebesar ${profileData.education.gpa}. Fokus studi diarahkan pada penerapan kecerdasan buatan, sains data, rekayasa perangkat lunak web modern, dan sistem terdistribusi.`,
      metadata: { slug: "education", links: ["/about", "/experience"] },
    },
    {
      title: "Pengalaman Kerja - Software Engineer Intern di Studio Yoga meMULAi",
      category: "experience",
      content: `Pengalaman kerja Sultan Abdul Fatah sebagai Software Engineer Intern di Studio Yoga meMULAi (Feb 2026 - May 2026, Remote/Jakarta):\n- Membangun pipeline Retrieval-Augmented Generation (RAG) menggunakan Supabase dengan ekstensi pgvector, mengintegrasikan vector similarity search dan full-text search untuk knowledge base.\n- Merancang dan mengelola Content Management System (CMS) internal untuk data Q&A berbasis embedding.\n- Mengembangkan backend service berbasis Node.js (Baileys) untuk pemrosesan pesan WhatsApp secara real-time ke chatbot AI beserta eskalasi staf admin.\n- Mengintegrasikan Large Language Model (LLM) Anthropic Claude menggunakan prompt engineering terstruktur.\n- Berkolaborasi mengembangkan arsitektur sistem end-to-end dengan ekosistem Next.js dan Vercel.`,
      metadata: { slug: "studio-yoga-memulai", links: ["/experience"] },
    },
    {
      title: "Pelatihan & Penghargaan - Coding Camp by DBS Foundation x Dicoding Indonesia",
      category: "experience",
      content: `Sultan Abdul Fatah terpilih sebagai Data Science Awardee & Capstone Data Scientist di Coding Camp by DBS Foundation x Dicoding Indonesia (Feb 2026 - Jul 2026):\n- Menyelesaikan kurikulum intensif Data Science dan meraih sertifikasi kompetensi teknis resmi.\n- Berkolaborasi dalam tim merancang sistem rekomendasi berbasis AI context-aware secara end-to-end dari data wrangling hingga pemodelan Machine Learning.\n- Meraih Skor Akhir 92 dan skor Peer Review sempurna 100/100 atas kontribusi teknis dan kepemimpinan tim.`,
      metadata: { slug: "dbs-dicoding", links: ["/experience"] },
    },
    {
      title: "Proyek Showcase - DeepWell: Mental Health & Lifestyle Correlation Analysis",
      category: "project",
      content: `Proyek DeepWell (2026) oleh Sultan Abdul Fatah:\n- Kategori: Data Science & Machine Learning.\n- Deskripsi: Pipeline data end-to-end menggunakan Python untuk analisis korelasi gaya hidup dan kesehatan mental, menangani class imbalance menggunakan teknik SMOTE, serta men-deploy dashboard analitik interaktif di Streamlit Cloud.\n- Tech Stack: Python, Pandas, Scikit-Learn, Streamlit, SMOTE, Data Visualization.\n- GitHub & Demo: https://github.com/Sultvnnnn.`,
      metadata: { slug: "deepwell", links: ["/projects"] },
    },
    {
      title: "Proyek Showcase - SkyBite: Weather-Based Food Recommendation System",
      category: "project",
      content: `Proyek SkyBite (2026) oleh Sultan Abdul Fatah:\n- Kategori: Web Application & REST API.\n- Deskripsi: Sistem rekomendasi kuliner berbasis cuaca real-time dengan arsitektur decoupled FastAPI di sisi backend (asynchronous processing, caching cuaca) dan Next.js di sisi frontend. Menghasilkan response time di bawah 300ms.\n- Tech Stack: FastAPI, Python, Next.js, React, REST API, Tailwind CSS.\n- GitHub & Demo: https://github.com/Sultvnnnn.`,
      metadata: { slug: "skybite", links: ["/projects"] },
    },
    {
      title: "Proyek Showcase - Public Perception Analysis of Christopher Nolan (IMDB 50K Sentiment)",
      category: "project",
      content: `Proyek Analisis Sentimen IMDB Christopher Nolan (2025) oleh Sultan Abdul Fatah:\n- Kategori: NLP & Large Language Models.\n- Deskripsi: Mengolah dataset berskala besar IMDB 50K reviews, menerapkan Large Language Model IBM Granite untuk klasifikasi opini dan sentimen ulasan penonton film-film Christopher Nolan secara zero-shot dan few-shot.\n- Tech Stack: Python, NLP, LLM, IBM Granite, Jupyter, Sentiment Analysis.\n- GitHub & Demo: https://github.com/Sultvnnnn.`,
      metadata: { slug: "imdb-nolan-sentiment", links: ["/projects"] },
    },
    {
      title: "Kontak, Kolaborasi & Unduh Resume CV Sultan Abdul Fatah",
      category: "bio",
      content: `Informasi kontak dan peluang kolaborasi bersama Sultan Abdul Fatah:\n- Email resmi: ${profileData.email}\n- LinkedIn: ${profileData.linkedin}\n- GitHub: ${profileData.github}\n- Lokasi: ${profileData.location}\n- Status: Terbuka untuk magang (internship), proyek kolaborasi AI/Software Engineering, dan riset terapan.\n- Unduh Berkas Resume: Berkas Curriculum Vitae resmi Sultan format PDF tersedia dalam dua versi, yaitu Bahasa Indonesia (/Resume.pdf) dan English (/Resume-EN.pdf), serta dapat diakses melalui tombol Resume di sidebar footer.`,
      metadata: { slug: "contact", links: ["/contact", "/Resume.pdf", "/Resume-EN.pdf"] },
    },
  ];

  await db.insert(knowledgeBase).values(knowledgeChunks);
  console.log(`Successfully seeded ${knowledgeChunks.length} knowledge chunks!`);

  process.exit(0);
}

seed().catch((err) => {
  console.error("Seeding failed with error:", err);
  process.exit(1);
});
