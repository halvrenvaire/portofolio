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
  role: "Mahasiswa Informatika",
  positioning: ["Mahasiswa Informatika", "Calon Profesional IT", "Penggiat Teknologi"],
  headline: "Mahasiswa Informatika yang Membangun Solusi Berbasis Teknologi.",
  intro:
    "Saya mahasiswa Informatika yang antusias pada teknologi dan pengembangan perangkat lunak, serta senang membangun solusi digital yang bermanfaat melalui pembelajaran berkelanjutan dan pengalaman praktis.",
  location: "Medan, Indonesia",
  availability: "Terbuka untuk kesempatan magang",
  // Hero images: hovering reveals `tech` in a circle under the cursor; Tech mode shows all of it.
  heroVisual: {
    photo: { src: "/images/hero-photo-v2.jpg", alt: "Ishak Halawa sedang bekerja dengan laptop di tangga" },
    tech: { src: "/images/hero-hologram-v3.jpg", alt: "Ilustrasi bergaya teknologi dari potret yang sama, dikelilingi panel kode" },
    focus: "50% 22%",
  },
  cv: {
    // Put your CV at public/documents/cv.pdf, then set available to true.
    href: "/documents/cv.pdf",
    available: false,
  },
  about: {
    lead: "Saya senang mengubah masalah nyata menjadi perangkat lunak yang berfungsi, dan saya belajar paling baik dengan membangun, menguji, serta mendokumentasikan hasil karya saya.",
    paragraphs: [
      "Saya Ishak, mahasiswa tahun pertama Program Studi Informatika di Universitas Satya Terra Bhinneka, Medan. Sebelumnya, saya menempuh pendidikan Teknik Komputer dan Jaringan (TKJ) di SMK Methodist 8 Medan dan menyelesaikan magang di bidang IT Support di Pelindo Multi Terminal.",
      "Sejak itu, saya membangun aplikasi full-stack yang memadukan pengembangan web dengan layanan AI, melalui hackathon, bootcamp, dan proyek pribadi, sekaligus mendokumentasikan cara aplikasi tersebut dirancang dan diuji.",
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
      "Pengembangan Perangkat Lunak",
      "Pengembangan Web",
      "Infrastruktur TI & Administrasi Sistem",
      "Jaringan Komputer",
      "Keamanan Siber",
      "Integrasi AI",
    ],
    journey: [
      { year: "2025", text: "Magang IT Support di Pelindo Multi Terminal (SPMT), Januari hingga Maret." },
      { year: "2026", text: "Memulai studi S1 Informatika di Universitas Satya Terra Bhinneka dan bergabung dengan FOIS." },
      { year: "2026", text: "Meraih Juara 1 MAIN Hackathon 2026 bersama Tim 11 melalui AMIGA Robot Admin." },
      { year: "2026", text: "Membangun KelanaAI dalam MAIN Bootcamp Fase 2, serta Maritime Tech sebagai proyek mandiri." },
    ],
  },
  // Replace with the final domain after deploying to Vercel.
  siteUrl: "https://portfolio.example.com",
};
