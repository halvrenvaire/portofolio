import type { SkillGroup } from "@/lib/types";

/**
 * Technologies listed here appear in the owner's own public repositories
 * (AMIGA Robot Admin, KelanaAI). Confirm each one, remove anything you do not
 * want to show, and fill the empty groups. No proficiency scores by design.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Bahasa Pemrograman",
    description: "Bahasa yang digunakan dalam proyek-proyek saya.",
    items: [{ name: "Python" }, { name: "TypeScript" }, { name: "JavaScript" }, { name: "SQL" }],
  },
  {
    id: "frontend",
    title: "Pengembangan Frontend",
    description: "Antarmuka dan aplikasi sisi klien.",
    items: [{ name: "React" }, { name: "Next.js" }, { name: "Vite" }, { name: "Tailwind CSS" }, { name: "HTML & CSS" }],
  },
  {
    id: "backend",
    title: "Pengembangan Backend",
    description: "API, layanan, dan logika bisnis.",
    items: [{ name: "FastAPI" }, { name: "Perancangan REST API" }, { name: "SQLAlchemy" }, { name: "Autentikasi JWT" }],
  },
  {
    id: "database",
    title: "Basis Data",
    description: "Pemodelan dan penyimpanan data.",
    items: [{ name: "PostgreSQL" }, { name: "Migrasi Alembic" }],
  },
  {
    id: "networking",
    title: "Jaringan",
    description: "Bekal dari SMK (TKJ), terus dipelajari.",
    items: [{ name: "Teknik Komputer dan Jaringan (TKJ)" }, { name: "IT support" }],
  },
  {
    id: "devops",
    title: "Infrastruktur & DevOps",
    description: "Deployment dan pengelolaan lingkungan.",
    items: [{ name: "Docker" }, { name: "AWS EC2" }, { name: "Deployment VPS Linux" }, { name: "Vercel" }],
  },
  {
    id: "ai",
    title: "AI & Machine Learning",
    description: "Integrasi layanan AI ke dalam aplikasi.",
    items: [
      { name: "Amazon Bedrock" },
      { name: "OpenAI API" },
      { name: "RAG" },
      { name: "FAISS" },
    ],
  },
  {
    id: "tools",
    title: "Perangkat Pengembangan",
    description: "Alur kerja, pengujian, dan kolaborasi.",
    items: [{ name: "Git & GitHub" }, { name: "pytest" }, { name: "Cypress" }, { name: "Telegram Bot API" }],
  },
];
