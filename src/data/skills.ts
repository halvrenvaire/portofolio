import type { SkillGroup } from "@/lib/types";

/**
 * Technologies listed here appear in the owner's own public repositories
 * (AMIGA Robot Admin, KelanaAI). Confirm each one, remove anything you do not
 * want to show, and fill the empty groups. No proficiency scores by design.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "ai",
    title: "AI & Machine Learning",
    description: "Fokus utama saya.",
    items: [{ name: "Amazon Bedrock" }, { name: "OpenAI API" }, { name: "RAG" }, { name: "FAISS" }],
  },
  {
    id: "languages",
    title: "Bahasa Pemrograman",
    description: "Dipakai di proyek saya.",
    items: [{ name: "Python" }, { name: "TypeScript" }, { name: "JavaScript" }, { name: "SQL" }],
  },
  {
    id: "frontend",
    title: "Pengembangan Frontend",
    description: "Antarmuka pengguna.",
    items: [{ name: "React" }, { name: "Next.js" }, { name: "Vite" }, { name: "Tailwind CSS" }, { name: "HTML & CSS" }],
  },
  {
    id: "backend",
    title: "Pengembangan Backend",
    description: "API dan logika aplikasi.",
    items: [{ name: "FastAPI" }, { name: "Perancangan REST API" }, { name: "SQLAlchemy" }, { name: "Autentikasi JWT" }],
  },
  {
    id: "database",
    title: "Basis Data",
    description: "Penyimpanan data.",
    items: [{ name: "PostgreSQL" }, { name: "Migrasi Alembic" }],
  },
  {
    id: "networking",
    title: "Jaringan",
    description: "Bekal dari SMK TKJ.",
    items: [{ name: "Teknik Komputer dan Jaringan (TKJ)" }, { name: "IT support" }],
  },
  {
    id: "devops",
    title: "Infrastruktur & DevOps",
    description: "Deployment aplikasi.",
    items: [{ name: "Docker" }, { name: "AWS EC2" }, { name: "Deployment VPS Linux" }, { name: "Vercel" }],
  },
  {
    id: "tools",
    title: "Perangkat Pengembangan",
    description: "Alur kerja dan pengujian.",
    items: [{ name: "Git & GitHub" }, { name: "pytest" }, { name: "Cypress" }, { name: "Telegram Bot API" }],
  },
];
