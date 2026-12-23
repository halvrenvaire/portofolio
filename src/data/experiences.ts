import type { Experience } from "@/lib/types";

/** Diurutkan dari yang terbaru. Jangan menambahkan detail yang belum terverifikasi. */
export const experiences: Experience[] = [
  {
    id: "fois",
    organization: "FOIS — Family of Informatics Student",
    position: "Anggota",
    division: "Divisi Riset dan Teknologi",
    type: "Organization",
    period: "2026 – Sekarang",
    location: "Universitas Satya Terra Bhinneka",
    description:
      "Saya baru bergabung dengan Divisi Riset dan Teknologi di himpunan mahasiswa Informatika. Sejauh ini, peran saya adalah mengikuti rapat divisi dan pembahasan program kerja.",
    responsibilities: ["Mengikuti rapat divisi.", "Membahas dan merencanakan program kerja divisi."],
    achievements: [],
  },
  {
    id: "pelindo",
    organization: "PT Pelabuhan Indonesia (Persero) — Pelindo Multi Terminal (SPMT)",
    position: "Peserta Magang IT Support",
    division: "IT Support",
    type: "Internship",
    period: "Januari 2025 – Maret 2025",
    location: "Kantor Pusat, Medan",
    description:
      "Magang di divisi IT Support Subholding Pelindo Multi Terminal, subholding Pelindo yang mengelola terminal multipurpose.",
    responsibilities: [
      "Mengoperasikan komputer dan aplikasi perkantoran untuk mendukung operasional kantor sehari-hari.",
      "Mengarsipkan dokumen secara rapi dan teratur.",
      "Membantu pekerjaan administratif di unit kerja.",
    ],
    achievements: ["Menyelesaikan magang dengan predikat \"Baik Sekali\" dan nilai rata-rata 93,5."],
    skills: ["IT Support", "Microsoft Office", "Administrasi dokumen"],
  },
];
