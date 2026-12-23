import type { Achievement, Experience, ProjectStatus } from "@/lib/types";

/** Label tampilan (bahasa Indonesia) untuk nilai enum di data. */
export const statusLabel: Record<ProjectStatus, string> = {
  Completed: "Selesai",
  "In progress": "Dalam pengerjaan",
  "Proof of concept": "Proof of concept",
  Prototype: "Prototipe",
  "Documentation pending": "Dokumentasi menyusul",
};

export const experienceTypeLabel: Record<Experience["type"], string> = {
  Internship: "Magang",
  Organization: "Organisasi",
  Work: "Kerja",
  Volunteer: "Relawan",
};

export const achievementTypeLabel: Record<Achievement["type"], string> = {
  Certification: "Sertifikasi",
  Training: "Pelatihan",
  Bootcamp: "Bootcamp",
  Competition: "Kompetisi",
  Award: "Penghargaan",
  Academic: "Akademik",
};
