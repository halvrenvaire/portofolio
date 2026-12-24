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
      "Anggota Divisi Riset dan Teknologi di himpunan mahasiswa Informatika.",
    responsibilities: ["Mengikuti rapat divisi.", "Merencanakan program kerja divisi."],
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
      "Magang di divisi IT Support Pelindo Multi Terminal.",
    responsibilities: [
      "Mengoperasikan komputer dan aplikasi perkantoran.",
      "Mengarsipkan dokumen.",
      "Membantu pekerjaan administratif.",
    ],
    achievements: ["Predikat \"Baik Sekali\" dengan nilai 93,5."],
    skills: ["IT Support", "Microsoft Office", "Administrasi dokumen"],
  },
];
