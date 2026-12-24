import type { Profile } from "@/lib/types";

/**
 * Personal profile.
 * Values wrapped in [square brackets] are placeholders: replace them with
 * verified information. They render with a dashed "to be completed" style.
 */
export const profile: Profile = {
  fullName: "Ishak Halawa",
  shortName: "ishak",
  initials: "IH",
  role: "Calon Profesional AI",
  positioning: ["Calon Profesional AI", "Mahasiswa Informatika", "Pembangun Aplikasi AI"],
  headline: "Mahasiswa Informatika yang Membangun Solusi Berbasis AI.",
  intro: "Mahasiswa Informatika yang fokus menjadi profesional AI. Saya membangun aplikasi web yang memanfaatkan AI untuk menyelesaikan masalah nyata.",
  location: "Medan, Indonesia",
  availability: "Terbuka untuk kesempatan magang",
  // Hero images: hovering reveals `tech` in a circle under the cursor; Tech mode shows all of it.
  heroVisual: {
    photo: { src: "/images/hero-photo-v2.jpg", alt: "Ishak Halawa sedang bekerja dengan laptop di tangga" },
    tech: { src: "/images/hero-hologram-v3.jpg", alt: "Ilustrasi bergaya teknologi dari potret yang sama, dikelilingi panel kode" },
    figure: { src: "/images/hero-hologram-figure.png", base: "/images/hero-hologram-base.png" },
    focus: "50% 22%",
  },
  cv: {
    // Put your CV at public/documents/cv.pdf, then set available to true.
    href: "/documents/cv.pdf",
    available: false,
  },
  about: {
    lead: "Saya belajar AI dengan cara membangun: dari ide, jadi aplikasi yang benar-benar berjalan.",
    paragraphs: [
      "Saya Ishak, mahasiswa tahun pertama Informatika di Universitas Satya Terra Bhinneka, Medan. Latar belakang saya TKJ di SMK Methodist 8 Medan dan magang IT Support di Pelindo Multi Terminal.",
      "Kini saya fokus pada AI: membangun aplikasi dengan chatbot, RAG, dan layanan seperti Amazon Bedrock lewat hackathon, bootcamp, dan proyek pribadi.",
    ],
    education: [
      {
        institution: "Universitas Satya Terra Bhinneka",
        program: "S1 Informatika",
        period: "2026 – Sekarang",
        note: "Mahasiswa tahun pertama.",
      },
      {
        institution: "SMK Methodist 8 Medan",
        program: "Teknik Komputer dan Jaringan (TKJ)",
        period: "2023 – 2026",
      },
    ],
    interests: [
      "Kecerdasan Buatan (AI)",
      "Chatbot & RAG",
      "Pengembangan Web",
      "Infrastruktur TI",
      "Jaringan Komputer",
      "Keamanan Siber",
    ],
    journey: [
      { year: "2025", text: "Magang IT Support di Pelindo Multi Terminal." },
      { year: "2026", text: "Kuliah Informatika di USTB dan bergabung dengan FOIS." },
      { year: "2026", text: "Juara 1 MAIN Hackathon 2026 bersama Tim 11." },
      { year: "2026", text: "Membangun KelanaAI dan Maritime Tech." },
    ],
  },
  // Replace with the final domain after deploying to Vercel.
  siteUrl: "https://halvren.my.id",
};
