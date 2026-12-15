import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import ResumeMenu from "@/components/portfolio/ResumeMenu";
import { profileData, experiencesData, projectsData } from "@/lib/data/portfolio";

export const metadata: Metadata = {
  title: "About — Sultan Abdul Fatah",
  description:
    "Mahasiswa Informatika ITTS. Membangun sistem AI terapan: retrieval-augmented generation, backend Node.js dan FastAPI, serta antarmuka Next.js.",
};

const hairline =
  "border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))]";
const muted = "text-[var(--color-text-muted,#8c8c95)]";
const secondary =
  "text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)]";
const primary =
  "text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]";

const sections = [
  { id: "profil", index: "01", label: "Profil" },
  { id: "sekarang", index: "02", label: "Sekarang" },
  { id: "kerja", index: "03", label: "Kerja" },
  { id: "proyek", index: "04", label: "Proyek" },
  { id: "keahlian", index: "05", label: "Keahlian" },
  { id: "kontak", index: "06", label: "Kontak" },
];

const skills = [
  {
    label: "AI & data",
    items: profileData.skills.ai_ml.map((skill) => skill.replace(/ \(.*\)$/, "")),
  },
  {
    label: "Backend & web",
    items: profileData.skills.web_backend.map((skill) => skill.replace(/ \(.*\)$/, "")),
  },
  { label: "Perkakas", items: profileData.skills.tools },
];

const featured = projectsData
  .filter((project) => project.is_published && project.is_featured)
  .slice(0, 3);

function SectionHead({ index, title }: { index: string; title: string }) {
  return (
    <div className={`flex items-baseline gap-4 pb-3 mb-5 border-b ${hairline}`}>
      <span className={`text-[20px] leading-none font-mono tabular-nums ${muted}`}>{index}</span>
      <h2 className={`text-[11px] font-mono uppercase tracking-[0.16em] ${primary}`}>{title}</h2>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[140px_1fr] sm:gap-5 py-2.5">
      <dt className={`text-[11px] font-mono uppercase tracking-[0.1em] ${muted} sm:pt-[3px]`}>
        {label}
      </dt>
      <dd className={`text-[14px] leading-[1.65] ${secondary}`}>{children}</dd>
    </div>
  );
}

export default function AboutPage() {
  const internship = experiencesData.find((item) => item.type === "work");

  return (
    <main className="w-full max-w-5xl mx-auto px-5 md:px-8 py-10 md:py-16">
      <div className="grid gap-10 lg:gap-14 lg:grid-cols-[164px_minmax(0,1fr)]">
        {/* Index rail: reads like a table of contents, not a card stack */}
        <aside className="hidden lg:block">
          <div className="sticky top-8">
            <p className={`text-[10px] font-mono uppercase tracking-[0.18em] ${muted}`}>Isi</p>
            <nav className="mt-4 space-y-1.5" aria-label="Bagian halaman">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className={`group flex items-baseline gap-2 text-[12px] ${secondary} hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] transition-colors`}
                >
                  <span className={`font-mono text-[10px] ${muted}`}>{section.index}</span>
                  <span className="group-hover:underline underline-offset-4 decoration-[var(--color-border-hairline,rgba(0,0,0,0.3))]">
                    {section.label}
                  </span>
                </a>
              ))}
            </nav>
            <div className={`mt-8 pt-4 border-t ${hairline}`}>
              <p className={`text-[11px] leading-[1.6] ${muted}`}>
                {profileData.location}
                <br />
                {profileData.status}
              </p>
            </div>
          </div>
        </aside>

        <div className="min-w-0">
          {/* Masthead */}
          <header className="flex items-start gap-4 md:gap-5">
            <Image
              src="/Photo_Profile.webp"
              alt="Sultan Abdul Fatah"
              width={88}
              height={88}
              priority
              className={`w-[76px] h-[76px] md:w-[88px] md:h-[88px] rounded-[10px] object-cover border ${hairline}`}
            />
            <div className="min-w-0 pt-1">
              <h1
                className={`text-[26px] md:text-[34px] leading-[1.1] font-semibold tracking-[-0.025em] ${primary}`}
              >
                Sultan Abdul Fatah
              </h1>
              <p className={`mt-2 text-[13px] font-mono ${muted}`}>
                AI Engineer &amp; Data · {profileData.location}
              </p>
              <p className="mt-2 flex items-center gap-2 text-[12px]">
                <span className="inline-block w-[6px] h-[6px] rounded-full bg-[#22c55e]" />
                <span className={secondary}>{profileData.status}</span>
              </p>
            </div>
          </header>

          <div className={`mt-6 flex items-center justify-between border-t pt-3 ${hairline}`}>
            <span className={`text-[10px] font-mono uppercase tracking-[0.18em] ${muted}`}>
              Curriculum vitae, versi ringkas
            </span>
            <span className={`text-[10px] font-mono ${muted}`}>Diperbarui Desember 2026</span>
          </div>

          {/* 01 */}
          <section id="profil" className="mt-12 scroll-mt-8">
            <SectionHead index="01" title="Profil" />
            <p className={`text-[15px] leading-[1.8] ${secondary}`}>
              Saya kuliah Informatika di ITTS, sekarang semester lima, dengan IPK 3,90. Sebagian
              besar waktu saya habis di pekerjaan yang jarang kelihatan keren: menyiapkan data
              sampai bisa dipercaya, lalu merapikan kode supaya orang lain bisa melanjutkannya
              tanpa harus bertanya ke saya.
            </p>
            <p className={`mt-5 text-[15px] leading-[1.8] ${secondary}`}>
              Magang terakhir di Studio Yoga meMULAi. Saya membangun asisten layanan pelanggan
              berbasis RAG yang tersambung ke WhatsApp. Memanggil model bahasanya bukan bagian yang
              sulit. Yang sulit adalah membuat pencarian konteksnya tepat, menjaga jawaban tetap di
              dalam basis pengetahuan, dan tahu kapan percakapan harus diserahkan ke admin manusia.
              Dua dari tiga masalah itu baru ketemu saat pengujian, bukan saat menulis kode.
            </p>
          </section>

          {/* 02 */}
          <section id="sekarang" className="mt-12 scroll-mt-8">
            <SectionHead index="02" title="Sekarang" />
            <dl className="divide-y divide-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:divide-[var(--color-border-hairline,rgba(255,255,255,0.09))]">
              <Field label="Studi">
                {profileData.education.degree}, {profileData.education.institution}. IPK{" "}
                {profileData.education.gpa}. {profileData.education.period}.
              </Field>
              {internship && (
                <Field label="Magang">
                  {internship.role} di {internship.company}, {internship.period}. Remote dari
                  Jakarta.
                </Field>
              )}
              <Field label="Pelatihan">
                Coding Camp 2026 Data Scientist dari Dicoding dan DBS Foundation. Lulus dengan skor
                akhir 92 dan peer review 100, masuk 4% teratas dari 70.000 pendaftar.
              </Field>
              <Field label="Sedang dipelajari">
                Mengukur kualitas retrieval di luar angka benchmark, memilih antara full-text search
                Postgres dan pgvector, serta menata API yang tetap enak dipakai saat trafik naik.
              </Field>
            </dl>
          </section>

          {/* 03 */}
          <section id="kerja" className="mt-12 scroll-mt-8">
            <SectionHead index="03" title="Kerja" />
            {internship ? (
              <>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className={`text-[15px] font-medium ${primary}`}>
                    {internship.role} · {internship.company}
                  </h3>
                  <span className={`text-[11px] font-mono ${muted}`}>{internship.period}</span>
                </div>
                <ul className="mt-5 space-y-3">
                  {internship.description_bullets.slice(0, 4).map((bullet) => (
                    <li
                      key={bullet}
                      className={`relative pl-4 text-[14px] leading-[1.7] ${secondary} before:absolute before:left-0 before:top-[0.62em] before:w-[6px] before:h-[1px] before:bg-[var(--color-text-muted,#8c8c95)]`}
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            <p className={`mt-6 text-[13px] leading-[1.7] ${muted}`}>
              Rincian magang dan pelatihan lain ada di{" "}
              <Link href="/experience" className="underline underline-offset-4 hover:opacity-70">
                halaman pengalaman
              </Link>
              .
            </p>
          </section>

          {/* 04 */}
          <section id="proyek" className="mt-12 scroll-mt-8">
            <SectionHead index="04" title="Proyek terpilih" />
            <ul>
              {featured.map((project) => (
                <li key={project.id} className={`border-t ${hairline} first:border-t-0`}>
                  <Link
                    href="/projects"
                    className="group grid gap-1.5 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start sm:gap-5"
                  >
                    <span className="min-w-0">
                      <span
                        className={`block text-[14px] font-medium ${primary} group-hover:underline underline-offset-4 decoration-[var(--color-border-hairline,rgba(0,0,0,0.3))]`}
                      >
                        {project.title}
                      </span>
                      <span className={`mt-1 block text-[12px] font-mono ${muted}`}>
                        {project.tech_stack.slice(0, 4).join(" · ")}
                      </span>
                    </span>
                    <span
                      className={`flex items-center gap-2 text-[11px] font-mono sm:justify-self-end ${muted}`}
                    >
                      {project.category}
                      <span aria-hidden="true">/</span>
                      {project.year}
                      <ArrowUpRight
                        size={13}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>

          {/* 05 */}
          <section id="keahlian" className="mt-12 scroll-mt-8">
            <SectionHead index="05" title="Keahlian" />
            <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-3">
              {skills.map((group) => (
                <div key={group.label} className="border-t pt-2.5 border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))]">
                  <dt className={`text-[10px] font-mono uppercase tracking-[0.14em] ${muted}`}>
                    {group.label}
                  </dt>
                  <dd className={`mt-2 text-[13px] leading-[1.8] ${secondary}`}>
                    {group.items.join(", ")}
                  </dd>
                </div>
              ))}
            </dl>
          </section>

          {/* 06 */}
          <section id="kontak" className="mt-12 scroll-mt-8">
            <SectionHead index="06" title="Kontak" />
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={`mailto:${profileData.email}`}
                className={`text-[14px] underline underline-offset-4 decoration-[var(--color-border-hairline,rgba(0,0,0,0.3))] hover:decoration-current ${primary}`}
              >
                {profileData.email}
              </a>
              <a
                href={profileData.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 text-[13px] ${secondary} hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] transition-colors`}
              >
                GitHub <ArrowUpRight size={12} />
              </a>
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1 text-[13px] ${secondary} hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] transition-colors`}
              >
                LinkedIn <ArrowUpRight size={12} />
              </a>
              <ResumeMenu variant="ghost" />
            </div>
            <p className={`mt-8 text-[11px] font-mono leading-[1.7] ${muted}`}>
              Pertanyaan cepat soal riwayat kerja bisa ditanyakan ke Jocasta di halaman depan.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
