export const navItems = [
  { id: "home", label: "Beranda" },
  { id: "about", label: "Tentang" },
  { id: "experience", label: "Pengalaman" },
  { id: "projects", label: "Proyek" },
  { id: "skills", label: "Keahlian" },
  { id: "contact", label: "Kontak" },
] as const;

export type NavId = (typeof navItems)[number]["id"];
