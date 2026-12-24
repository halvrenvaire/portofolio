import type { Project } from "@/lib/types";

/**
 * Dokumentasi proyek.
 *
 * Disusun dari deskripsi pemilik dan README setiap repositori. Kontribusi
 * individu pada proyek tim tetap berupa placeholder sampai dikonfirmasi
 * pemilik (PRD memisahkan kontribusi individu dan tim).
 */
export const projects: Project[] = [
  {
    slug: "amiga-robot-admin",
    title: "AMIGA Robot Admin",
    tagline: "Invoice vendor jadi voucher pembayaran dengan bantuan AI.",
    category: "AI · Otomasi Keuangan",
    year: "2026",
    status: "Proof of concept",
    context: "MAIN Hackathon 2026 · Juara 1 · Tim 11",
    team: "Tim",
    summary:
      "Dashboard keuangan yang mengubah invoice vendor menjadi voucher pembayaran dengan AI, plus chatbot yang terhubung ke Telegram.",
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "OpenAI API", "Amazon Bedrock", "FAISS"],
    cover: { src: "/images/projects/amiga-robot-admin/cover.jpg", alt: "AMIGA Robot Admin: dashboard antrean invoice dan layar ekstraksi AI" },
    coverVariant: "invoice",
    featured: true,
    // Demo dan repositori milik perusahaan AMIGA, jadi tidak ditampilkan.
    links: [],
    caseStudy: {
      overview: [
        "Dashboard untuk AMIGA, perusahaan back office keuangan. Dibangun Tim 11 sebagai proof of concept di MAIN Hackathon 2026 dengan layanan AWS.",
        "Prinsip utamanya: AI hanya membaca invoice. Angka diverifikasi oleh aturan sistem, dan setiap voucher tetap disetujui manusia.",
      ],
      problem: [
        "Invoice diketik ulang manual: 5–10 menit per invoice, ditambah 5–15 menit per voucher.",
        "Rawan salah ketik, salah hitung, dan pembayaran ganda.",
        "Perubahan dan persetujuan tidak tercatat.",
      ],
      objectives: [
        "Mengisi data invoice otomatis dengan AI.",
        "Mendeteksi kesalahan sebelum pembayaran.",
        "Pengunggah tidak bisa menyetujui dokumennya sendiri.",
        "Mencatat setiap perubahan di jejak audit.",
      ],
      role: {
        individual: ["Mengembangkan dashboard AMIGA Robot Admin."],
        team: [
          "Membangun produk secara utuh sebagai Tim 11.",
          "Menyusun BRD, PRD, BPMN, SOP, dan panduan pengguna.",
        ],
      },
      features: [
        { title: "Ekstraksi invoice AI", text: "Membaca invoice dari PDF atau foto." },
        { title: "Verifikasi sistem", text: "Cek angka, kelengkapan, dan duplikasi." },
        { title: "Saran pajak", text: "Saran PPN dan PPh, keputusan tetap di PIC." },
        { title: "Alur reviewer", text: "Koreksi, setujui, atau kembalikan dokumen." },
        { title: "PDF voucher", text: "Voucher resmi siap cetak." },
        { title: "Asisten AI (RAG)", text: "Menjawab pertanyaan dari SOP dan data antrean." },
        { title: "Bot Telegram", text: "Unggah invoice dan tanya asisten lewat Telegram." },
        { title: "Jejak audit", text: "Log permanen yang tidak bisa diubah." },
      ],
      stackGroups: [
        { label: "Backend", items: ["Python", "FastAPI", "SQLAlchemy", "Alembic"] },
        { label: "Basis data", items: ["PostgreSQL"] },
        { label: "Frontend", items: ["React 19", "Vite", "TypeScript", "React Router", "lucide-react"] },
        { label: "AI", items: ["OpenAI API (bawaan)", "Amazon Bedrock Nova Lite (alternatif)", "FAISS"] },
        { label: "Pengujian", items: ["pytest", "Cypress (8 skenario UAT)"] },
        { label: "Deployment", items: ["Docker Compose", "VPS Linux", "AWS EC2"] },
      ],
      architecture: [
        "Backend FastAPI dengan otorisasi per peran di server.",
        "PostgreSQL untuk dokumen, pengguna, dan log audit.",
        "AI bisa memakai OpenAI atau Amazon Bedrock, dengan input manual sebagai cadangan.",
        "Asisten SOP memakai RAG dengan indeks FAISS.",
        "Frontend React + Vite, bot Telegram dengan aturan akses yang sama.",
      ],
      process: [
        { step: "Kebutuhan", text: "BRD, PRD, dan BPMN." },
        { step: "Alur inti", text: "Login, unggah, ekstraksi AI, verifikasi." },
        { step: "Review & voucher", text: "Persetujuan, PDF voucher, dan audit." },
        { step: "Asisten & dashboard", text: "Asisten AI dan dashboard antrean." },
        { step: "Pengujian", text: "8 skenario UAT otomatis dengan Cypress." },
      ],
      challenges: [
        {
          challenge: "Mencegah AI mengambil keputusan keuangan.",
          solution: "AI hanya membaca dan memberi saran. Keputusan tetap di tangan reviewer.",
        },
        {
          challenge: "Mencegah orang menyetujui dokumennya sendiri.",
          solution: "Server menolak persetujuan itu dan mengalihkan dokumen ke reviewer lain.",
        },
        {
          challenge: "Tetap berjalan saat AI gagal.",
          solution: "Otomatis beralih ke input manual dengan pesan yang jelas.",
        },
      ],
      results: ["Meraih Juara 1 MAIN Hackathon 2026 sebagai Tim 11."],
      learning: [
        "Membangun dashboard yang menjawab kebutuhan nyata perusahaan.",
        "Bekerja sama dalam tim di bawah tenggat hackathon.",
        "Berkomunikasi dengan klien dan mempresentasikan solusi di depan juri.",
      ],
      gallery: [
        { src: "/images/projects/amiga-robot-admin/team-winners.jpg", alt: "Tim 11 berfoto bersama dengan piala dan sertifikat MAIN Hackathon 2026", caption: "Tim 11 setelah meraih Juara 1 MAIN Hackathon 2026." },
        { src: "/images/projects/amiga-robot-admin/team-presentation.jpg", alt: "Anggota tim mempresentasikan dashboard AMIGA Robot Admin di layar besar", caption: "Mempresentasikan AMIGA Robot Admin." },
        { src: "/images/projects/amiga-robot-admin/team-discussion.jpg", alt: "Anggota tim berdiskusi di depan laptop", caption: "Diskusi tim saat mengerjakan proyek." },
      ],
    },
  },
  {
    slug: "kelana-ai",
    title: "KelanaAI",
    tagline: "Perencana perjalanan dengan AI.",
    category: "AI · Aplikasi Web Full-stack",
    year: "2026",
    status: "Prototype",
    context: "MAIN Bootcamp Fase 2",
    team: "Individu",
    summary:
      "Masukkan tujuan, durasi, dan anggaran, lalu AI (Amazon Bedrock) membuat itinerary harian. Dilengkapi chatbot perjalanan.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "PostgreSQL", "Amazon Bedrock"],
    cover: { src: "/images/projects/kelana-ai/screens.jpg", alt: "Tiga layar KelanaAI: perencana perjalanan, itinerary AI, dan riwayat perjalanan" },
    coverVariant: "travel",
    featured: true,
    links: [{ label: "Repositori GitHub", href: "https://github.com/halvrenvaire/kelana-ai", kind: "repo" }],
    source: "https://github.com/halvrenvaire/kelana-ai",
    caseStudy: {
      overview: [
        "Aplikasi perencana perjalanan berbasis AI, dibuat di MAIN Bootcamp Fase 2.",
        "Dibangun bertahap per sesi dengan arsitektur berlapis.",
      ],
      problem: [],
      objectives: [
        "Menambah satu fitur per sesi tanpa menulis ulang kode lama.",
        "Membuat itinerary harian dengan AI.",
        "Menyimpan kredensial di luar kode sumber.",
      ],
      role: {
        individual: ["Membangun seluruh website sendiri: frontend, backend, basis data, dan chatbot AI."],
        team: [],
      },
      features: [
        { title: "Perencanaan perjalanan", text: "Dari tujuan, jumlah hari, dan anggaran." },
        { title: "Itinerary AI", text: "Rencana pagi, siang, malam lewat Amazon Bedrock." },
        { title: "Riwayat perjalanan", text: "Dashboard perjalanan yang tersimpan." },
        { title: "Autentikasi", text: "Login JWT dan rute terlindungi." },
        { title: "Asisten perjalanan", text: "Chatbot RAG dari dokumen perjalanan." },
      ],
      stackGroups: [
        { label: "Frontend", items: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS v4"] },
        { label: "Backend", items: ["Python", "FastAPI", "Uvicorn"] },
        { label: "Basis data", items: ["PostgreSQL", "SQLAlchemy"] },
        { label: "AI", items: ["Amazon Bedrock (Nova Lite)"] },
      ],
      architecture: [
        "Logika bisnis terpisah dan dipakai ulang di setiap lapisan.",
        "Basis data terpisah dari API FastAPI.",
        "Frontend Next.js terhubung lewat REST API.",
      ],
      process: [
        { step: "Sesi 1–2", text: "Program konsol dan mesin rekomendasi." },
        { step: "Sesi 3–4", text: "REST API FastAPI dan PostgreSQL." },
        { step: "Sesi 5", text: "Itinerary AI dengan Amazon Bedrock." },
        { step: "Sesi 6–7", text: "Frontend Next.js dan dashboard." },
        { step: "Sesi 8–10", text: "Login JWT, RAG, dan chat." },
      ],
      challenges: [
        {
          challenge: "Menambah fitur tanpa merusak yang sudah jalan.",
          solution: "Setiap lapisan baru memakai ulang logika yang sama.",
        },
      ],
      results: ["Prototipe website perencana perjalanan dengan chatbot AI."],
      learning: [
        "Membangun website full-stack dari awal sampai akhir.",
        "Mengintegrasikan chatbot AI ke aplikasi web.",
      ],
      gallery: [
        { src: "/images/projects/kelana-ai/screens.jpg", alt: "Layar perencana, itinerary AI, dan riwayat perjalanan KelanaAI", caption: "Desain UI versi mobile." },
      ],
    },
  },
  {
    slug: "maritime-tech",
    title: "Maritime Tech",
    tagline: "Pantau pasang surut dan peringatan banjir rob di pelabuhan Indonesia.",
    category: "Pemantauan · Aplikasi Web Full-stack",
    year: "2026",
    status: "Completed",
    context: "Proyek pribadi",
    team: "Proyek mandiri",
    summary:
      "Pemantauan pasang surut 24 jam dengan peringatan banjir rob di 67 pelabuhan, lengkap dengan peta, jadwal kapal, dan laporan warga.",
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Fastify", "PostgreSQL", "PostGIS", "Docker"],
    cover: { src: "/images/projects/maritime-tech/cover.jpg", alt: "Thumbnail Maritime Tech: peta 67 pelabuhan dan dashboard pemantauan" },
    coverVariant: "maritime",
    featured: true,
    links: [
      { label: "Demo Langsung", href: "https://maritime-tech.vercel.app/", kind: "demo" },
      { label: "Repositori GitHub", href: "https://github.com/babadoyosky-cmd/Maritime-tech", kind: "repo" },
    ],
    source: "https://github.com/babadoyosky-cmd/Maritime-tech",
    caseStudy: {
      overview: [
        "Platform pemantauan pasang surut dan peringatan dini banjir rob untuk pelabuhan Indonesia, berjalan 24 jam.",
        "Proyek independen, tidak berafiliasi dengan Pelindo, BMKG, atau instansi pemerintah. Data bersifat prediksi, bukan acuan keselamatan.",
      ],
      problem: [
        "Banjir rob rutin mengganggu permukiman dan aktivitas pelabuhan.",
        "Data pasang surut tersebar dan sulit dipahami warga, peringatan sering terlambat.",
      ],
      objectives: [
        "Satu platform untuk pemantauan, prediksi, dan laporan.",
        "Level peringatan yang jelas dan konsisten.",
        "Menjangkau pelabuhan di seluruh Indonesia.",
      ],
      role: {
        individual: ["Merancang, membangun, dan men-deploy seluruh platform sendiri."],
        team: [],
      },
      features: [
        { title: "Prediksi pasang surut", text: "Perkiraan muka air per pelabuhan." },
        { title: "Peringatan 4 level", text: "Aman, Waspada, Siaga, Awas." },
        { title: "Peta zona banjir", text: "Peta interaktif area rawan." },
        { title: "Jadwal kapal", text: "Jadwal sandar dan berlayar." },
        { title: "Laporan warga", text: "Kondisi lapangan dari masyarakat." },
        { title: "67 titik pantau", text: "Dari Sabang sampai Merauke." },
      ],
      stackGroups: [
        { label: "Frontend", items: ["React", "TypeScript", "Vite", "Tailwind CSS", "lucide-react", "TanStack Query"] },
        { label: "Backend", items: ["Fastify", "TypeScript", "Drizzle ORM"] },
        { label: "Basis data", items: ["PostgreSQL", "PostGIS", "Supabase"] },
        { label: "Peta", items: ["React-Leaflet", "OpenStreetMap"] },
        { label: "Data", items: ["Open-Meteo Marine"] },
        { label: "Deployment", items: ["Vercel", "Hugging Face Spaces (Docker)", "Supabase"] },
      ],
      architecture: [
        "Frontend React di Vercel.",
        "API Fastify di Docker, Hugging Face Spaces.",
        "PostgreSQL + PostGIS di Supabase.",
        "Prediksi Open-Meteo diperbarui otomatis tiap 6 jam.",
      ],
      process: [
        { step: "Pengembangan", text: "Iterasi cepat: bangun, cek, perbaiki, deploy." },
        { step: "Design system", text: "Gaya navy gelap yang seragam." },
        { step: "Peringatan", text: "Istilah dan warna peringatan diseragamkan." },
        { step: "Skala", text: "Dari 10 menjadi 67 pelabuhan." },
      ],
      challenges: [
        {
          challenge: "Label peringatan tidak konsisten.",
          solution: "Disatukan jadi 4 level baku yang sudah dikenal masyarakat.",
        },
        {
          challenge: "Pelabuhan tanpa stasiun diam-diam memakai data Belawan.",
          solution: "Setiap pelabuhan diberi stasiun sendiri dan pesan kosong yang jujur.",
        },
        {
          challenge: "Pemilih pelabuhan tidak cocok untuk 67 item.",
          solution: "Menambah pencarian, filter wilayah, dan peta nasional.",
        },
      ],
      results: ["Live di maritime-tech.vercel.app dengan 67 titik pantau."],
      learning: [
        "Di sistem peringatan, bahasa yang konsisten adalah fitur keselamatan.",
        "Data palsu yang terlihat benar lebih berbahaya daripada error.",
      ],
      gallery: [
        { src: "/images/projects/maritime-tech/live-dashboard.jpg", alt: "Dashboard Maritime Tech", caption: "Dashboard pelabuhan." },
        { src: "/images/projects/maritime-tech/live-peta-nasional.jpg", alt: "Peta nasional 67 pelabuhan di Maritime Tech", caption: "Peta nasional 67 pelabuhan." },
        { src: "/images/projects/maritime-tech/live-pasang-surut.jpg", alt: "Halaman pasang surut Maritime Tech", caption: "Prediksi pasang surut 7 hari." },
        { src: "/images/projects/maritime-tech/live-peta-banjir.jpg", alt: "Peta banjir rob per pelabuhan di Maritime Tech", caption: "Peta banjir rob per pelabuhan." },
        { src: "/images/projects/maritime-tech/live-kapal.jpg", alt: "Halaman kapal Maritime Tech", caption: "Kepadatan dan jadwal kapal." },
        { src: "/images/projects/maritime-tech/live-landing.jpg", alt: "Halaman utama Maritime Tech", caption: "Halaman utama." },
        { src: "/images/projects/maritime-tech/register.jpg", alt: "Halaman pendaftaran Maritime Tech", caption: "Halaman pendaftaran." },
      ],
    },
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getRelatedProjects(slug: string, count = 2) {
  return projects.filter((p) => p.slug !== slug).slice(0, count);
}
