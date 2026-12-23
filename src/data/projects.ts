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
    tagline: "Pemrosesan invoice vendor menjadi voucher pembayaran secara cerdas.",
    category: "AI · Otomasi Keuangan",
    year: "2026",
    status: "Proof of concept",
    context: "MAIN Hackathon 2026 · Juara 1 · Tim 11",
    team: "Tim",
    summary:
      "Dashboard back office keuangan untuk AMIGA yang mengubah invoice vendor menjadi voucher pembayaran dengan perhitungan uang yang lebih akurat menggunakan layanan AWS, dilengkapi chatbot AI di dalam dashboard yang juga terhubung ke Telegram.",
    stack: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "OpenAI API", "Amazon Bedrock", "FAISS"],
    cover: { src: "/images/projects/amiga-robot-admin/cover.jpg", alt: "AMIGA Robot Admin: dashboard antrean invoice dan layar ekstraksi AI" },
    coverVariant: "invoice",
    featured: true,
    links: [
      { label: "Repositori GitHub", href: "https://github.com/halvrenvaire/AMIGA-ADMIN-ROBOT-TIM11-", kind: "repo" },
    ],
    source: "https://github.com/halvrenvaire/AMIGA-ADMIN-ROBOT-TIM11-",
    caseStudy: {
      overview: [
        "AMIGA Robot Admin adalah dashboard untuk AMIGA, perusahaan yang bergerak di bidang back office keuangan. Tim 11 membangunnya sebagai proof of concept untuk MAIN Hackathon 2026 dengan memanfaatkan layanan AWS.",
        "Solusi ini membuat perhitungan uang lebih akurat: invoice vendor diubah menjadi voucher pembayaran resmi, dan chatbot di dalam dashboard, yang juga terhubung ke Telegram, menjawab pertanyaan tim.",
        "Satu prinsip desain membentuk seluruh produk: AI hanya membaca invoice. Pemeriksaan berbasis aturan memverifikasi angka, kelengkapan, dan duplikasi, lalu seorang Finance Reviewer menyetujui setiap voucher.",
      ],
      problem: [
        "Invoice diketik ulang secara manual, memakan sekitar 5–10 menit per invoice, ditambah 5–15 menit untuk menyiapkan setiap voucher.",
        "Input manual menimbulkan salah ketik pada nominal atau nomor rekening, kesalahan perhitungan total, dan risiko membayar invoice yang sama dua kali.",
        "Perubahan dan persetujuan tidak tercatat, sehingga tidak ada riwayat yang dapat diandalkan tentang siapa yang mengubah atau menyetujui apa.",
      ],
      objectives: [
        "Mengisi data invoice secara otomatis dengan ekstraksi AI.",
        "Mendeteksi kesalahan sebelum pembayaran melalui pemeriksaan perhitungan, kelengkapan, dan duplikasi.",
        "Menerapkan pemisahan tugas: pengunggah tidak dapat menyetujui dokumennya sendiri.",
        "Mencatat setiap perubahan dalam jejak audit permanen.",
        "Target PoC: ekstraksi invoice ≤ 15 detik, layar antrean dan review ≤ 2 detik, pembuatan voucher ≤ 3 detik.",
      ],
      role: {
        individual: ["Mengembangkan dashboard AMIGA Robot Admin."],
        team: [
          "Merancang dan membangun produk secara utuh sebagai Tim 11 (Kelompok 11) untuk MAIN Hackathon 2026.",
          "Menyusun dokumen pendukung: BRD, PRD, model proses BPMN, SOP, dan panduan pengguna.",
        ],
      },
      features: [
        { title: "Ekstraksi invoice dengan AI", text: "Membaca invoice berupa PDF atau foto, termasuk satu PDF yang berisi beberapa invoice." },
        { title: "Verifikasi sistem", text: "Memeriksa angka, kelengkapan, dan duplikasi, disertai alasan yang mudah dipahami untuk setiap pengecualian." },
        { title: "Saran pajak", text: "Menyarankan PPN dan PPh per invoice; PIC tetap harus memilih perlakuan pajaknya." },
        { title: "Alur kerja reviewer", text: "Tampilan review berdampingan untuk mengoreksi, menyetujui, atau mengembalikan dokumen, dengan penugasan ulang otomatis bila terjadi konflik tugas." },
        { title: "PDF voucher", text: "Membuat voucher resmi lengkap dengan logo klien, penanda tangan, dan nilai bersih yang harus dibayar." },
        { title: "Asisten AI (RAG)", text: "Menjawab pertanyaan berdasarkan SOP beserta sumbernya, serta pertanyaan antrean sesuai hak akses pengguna." },
        { title: "Bot Telegram", text: "Mengunggah invoice, memantau progres, dan bertanya ke asisten melalui Telegram dengan hak akses yang sama seperti di dashboard." },
        { title: "Jejak audit permanen", text: "Log audit yang hanya dapat ditambah, dijaga oleh trigger basis data." },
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
        "Backend FastAPI menyediakan endpoint dengan pemeriksaan peran; setiap aksi diotorisasi di server, bukan sekadar disembunyikan di UI.",
        "PostgreSQL menyimpan dokumen, pengguna dengan beberapa peran, penugasan klien, dan log audit yang hanya dapat ditambah.",
        "Penyedia AI dapat dikonfigurasi (OpenAI atau Amazon Bedrock) melalui environment variable, dengan input manual sebagai cadangan saat AI dinonaktifkan atau gagal.",
        "Asisten SOP menggunakan retrieval-augmented generation di atas indeks FAISS yang dibangun ulang saat model embedding berubah.",
        "Frontend React + Vite menyediakan layar khusus untuk setiap peran; bot Telegram memakai aturan akses yang sama.",
      ],
      process: [
        { step: "Kebutuhan", text: "BRD, PRD, dan model BPMN untuk alur invoice menjadi voucher." },
        { step: "Alur inti", text: "Login dan peran, lalu unggah dokumen, ekstraksi AI, dan verifikasi sistem." },
        { step: "Review & voucher", text: "Layar review, setujui/kembalikan, pemeriksaan pemisahan tugas, PDF voucher, dan pencatatan audit." },
        { step: "Asisten & dashboard", text: "Asisten AI berbasis SOP dan data antrean, serta dashboard antrean." },
        { step: "Pengujian", text: "Delapan skenario uji penerimaan pengguna diotomatisasi end-to-end dengan Cypress." },
      ],
      challenges: [
        {
          challenge: "Mencegah AI mengambil keputusan keuangan.",
          solution: "AI dibatasi hanya untuk membaca invoice dan menyarankan pajak; verifikasi berbasis aturan dan persetujuan tetap di tangan reviewer manusia.",
        },
        {
          challenge: "Mencegah persetujuan oleh diri sendiri dalam sistem multiperan.",
          solution: "Pemeriksaan pemisahan tugas di server menolak persetujuan dari pihak yang terlibat dalam pengajuan dan menugaskan ulang dokumen secara otomatis.",
        },
        {
          challenge: "Tetap berjalan tanpa akses AI yang andal.",
          solution: "Sakelar untuk menonaktifkan ekstraksi AI menjadikan setiap unggahan sebagai draf manual, dan kegagalan AI beralih ke input manual dengan pesan yang jelas.",
        },
      ],
      results: ["Meraih Juara 1 MAIN Hackathon 2026 sebagai Tim 11."],
      learning: [
        "Mengembangkan dashboard yang menjawab kebutuhan nyata perusahaan, mulai dari memahami alur kerja back office keuangan hingga menerjemahkannya menjadi fitur yang benar-benar dipakai pengguna.",
        "Bekerja sama dalam tim: membagi peran, menyelaraskan progres, dan saling melengkapi untuk menyelesaikan produk dalam tenggat hackathon.",
        "Berkomunikasi dengan klien untuk menggali kebutuhan, serta mempresentasikan solusi secara jelas dan meyakinkan di hadapan klien dan juri.",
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
    tagline: "Perencana perjalanan berbasis AI, dibangun lapis demi lapis.",
    category: "AI · Aplikasi Web Full-stack",
    year: "2026",
    status: "Prototype",
    context: "MAIN Bootcamp Fase 2",
    team: "Individu",
    summary:
      "Dashboard perjalanan dengan rekomendasi dari AI: masukkan tujuan, durasi, dan anggaran, lalu sistem membuat itinerary harian dengan Amazon Bedrock, dilengkapi chatbot AI untuk pertanyaan seputar perjalanan.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "FastAPI", "PostgreSQL", "Amazon Bedrock"],
    cover: { src: "/images/projects/kelana-ai/screens.jpg", alt: "Tiga layar KelanaAI: perencana perjalanan, itinerary AI, dan riwayat perjalanan" },
    coverVariant: "travel",
    featured: true,
    links: [{ label: "Repositori GitHub", href: "https://github.com/halvrenvaire/kelana-ai", kind: "repo" }],
    source: "https://github.com/halvrenvaire/kelana-ai",
    caseStudy: {
      overview: [
        "KelanaTrip AI adalah aplikasi perencana perjalanan yang dikembangkan selama MAIN Bootcamp Fase 2.",
        "Aplikasi ini dibangun bertahap, sesi demi sesi, dengan arsitektur berlapis yang memisahkan logika bisnis, penyimpanan data, dan tampilan.",
      ],
      problem: [],
      objectives: [
        "Berlatih membangun aplikasi secara berlapis, dengan menambahkan satu kemampuan per sesi tanpa menulis ulang pekerjaan sebelumnya.",
        "Menghasilkan itinerary harian yang terstruktur dengan model AI terkelola.",
        "Menjauhkan kredensial dari kode sumber dengan memakai file environment.",
      ],
      role: {
        individual: ["Mengembangkan seluruh website secara full-stack dan mandiri, mulai dari frontend, backend, basis data, hingga integrasi chatbot AI."],
        team: [],
      },
      features: [
        { title: "Perencanaan perjalanan", text: "Membuat perjalanan dari tujuan, jumlah hari, dan anggaran; sistem menentukan kategori dan anggaran harian." },
        { title: "Itinerary AI", text: "Membuat rencana Pagi / Siang / Malam untuk setiap hari melalui Amazon Bedrock dan menyimpannya ke basis data." },
        { title: "Riwayat perjalanan", text: "Dashboard perjalanan tersimpan dengan kartu, format mata uang, lencana, dan paginasi." },
        { title: "Autentikasi", text: "Registrasi dan login JWT, rute terlindungi, serta pemeriksaan kepemilikan perjalanan." },
        { title: "Asisten perjalanan", text: "Basis pengetahuan RAG dari dokumen perjalanan dengan antarmuka chat." },
      ],
      stackGroups: [
        { label: "Frontend", items: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS v4"] },
        { label: "Backend", items: ["Python", "FastAPI", "Uvicorn"] },
        { label: "Basis data", items: ["PostgreSQL", "SQLAlchemy"] },
        { label: "AI", items: ["Amazon Bedrock (Nova Lite)"] },
      ],
      architecture: [
        "Logika bisnis (trip service) tidak bergantung pada cara data masuk atau keluar dari sistem dan dipakai ulang di setiap lapisan.",
        "Penyimpanan data (basis data dan model) terpisah dari penanganan HTTP di aplikasi FastAPI.",
        "Frontend Next.js memakai REST API: membuat, menampilkan, memperbarui, dan menghapus perjalanan, serta endpoint untuk membuat itinerary.",
      ],
      process: [
        { step: "Sesi 1–2", text: "Generator ringkasan perjalanan berbasis konsol, lalu mesin rekomendasi untuk kategori, musim, dan anggaran harian." },
        { step: "Sesi 3–4", text: "REST API dengan FastAPI, lalu lapisan penyimpanan PostgreSQL dengan CRUD lengkap." },
        { step: "Sesi 5", text: "Integrasi Amazon Bedrock untuk itinerary buatan AI yang disimpan di basis data." },
        { step: "Sesi 6–7", text: "Frontend Next.js dan dashboard riwayat perjalanan." },
        { step: "Sesi 8–10", text: "Autentikasi JWT, basis pengetahuan RAG, dan peningkatan UX chat." },
      ],
      challenges: [
        {
          challenge: "Menambahkan fitur di setiap sesi tanpa merusak yang sudah berjalan.",
          solution: "Pemisahan tanggung jawab: setiap lapisan baru memakai ulang logika bisnis yang sama, bukan mengubahnya.",
        },
      ],
      results: ["Membangun prototipe website perencana perjalanan berbasis chatbot AI yang berjalan dari frontend hingga backend."],
      learning: [
        "Membangun website full-stack secara utuh, dari antarmuka pengguna, REST API, hingga penyimpanan data di basis data.",
        "Mengintegrasikan chatbot AI ke dalam aplikasi web agar dapat memberikan rekomendasi dan menjawab pertanyaan pengguna.",
      ],
      gallery: [
        { src: "/images/projects/kelana-ai/screens.jpg", alt: "Layar perencana, itinerary AI, dan riwayat perjalanan KelanaAI", caption: "Desain UI untuk perencana, itinerary AI, dan riwayat perjalanan (mobile)." },
      ],
    },
  },
  {
    slug: "maritime-tech",
    title: "Maritime Tech",
    tagline: "Pemantauan pasang surut real-time dan peringatan banjir rob untuk pelabuhan Indonesia.",
    category: "Pemantauan · Aplikasi Web Full-stack",
    year: "2026",
    status: "Completed",
    context: "Proyek pribadi",
    team: "Proyek mandiri",
    summary:
      "Memantau pasang surut air di sekitar pelabuhan selama 24 jam dengan peringatan banjir rob secara langsung. Mencakup 67 titik pantau di seluruh Indonesia, dilengkapi peta zona banjir, penjadwalan kapal, dan laporan warga.",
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
        "Maritime Tech adalah platform pemantauan pasang surut dan peringatan dini banjir rob di sekitar pelabuhan Indonesia. Platform ini berjalan 24 jam dan menampilkan peringatan secara langsung.",
        "Proyek ini independen dan tidak berafiliasi dengan Pelindo, BMKG, BIG, Kementerian Perhubungan, maupun instansi pemerintah mana pun. Data pasang surutnya bersifat prediksi dan tidak boleh dijadikan satu-satunya acuan untuk keputusan keselamatan, pelayaran, atau evakuasi.",
      ],
      problem: [
        "Indonesia memiliki garis pantai terpanjang kedua di dunia, dan banjir rob rutin mengganggu permukiman, aktivitas pelabuhan, serta mata pencaharian warga.",
        "Masalah utamanya bukan ketiadaan data, melainkan aksesibilitas: informasi pasang surut tersebar, teknis, dan sulit dipahami warga awam, sementara peringatan sering terlambat atau tidak sampai sama sekali.",
      ],
      objectives: [
        "Menyatukan pemantauan, prediksi, dan pelaporan dalam satu platform yang mudah dipahami operator pelabuhan maupun warga pesisir.",
        "Memberikan level peringatan yang jelas dan konsisten.",
        "Menjangkau pelabuhan di seluruh Indonesia.",
      ],
      role: {
        individual: ["Merancang, membangun, dan men-deploy seluruh platform secara mandiri: frontend, backend, basis data, dan deployment."],
        team: [],
      },
      features: [
        { title: "Prediksi pasang surut", text: "Perkiraan tinggi muka air laut untuk setiap titik pantau pelabuhan." },
        { title: "Peringatan dini 4 level", text: "Aman, Waspada, Siaga, dan Awas, masing-masing dengan satu warna yang konsisten." },
        { title: "Peta zona banjir", text: "Peta interaktif area terdampak beserta tingkat kerawanannya." },
        { title: "Penjadwalan kapal", text: "Jadwal sandar dan berlayar yang mempertimbangkan kondisi pasang surut." },
        { title: "Laporan warga", text: "Laporan kondisi lapangan yang dikirim langsung oleh masyarakat." },
        { title: "67 titik pantau", text: "Cakupan nasional, dari Sabang sampai Merauke." },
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
        "Aplikasi web React di-deploy di Vercel dan otomatis ter-deploy dari branch main.",
        "API Fastify + TypeScript berjalan sebagai container Docker di Hugging Face Spaces.",
        "PostgreSQL dengan PostGIS di Supabase menyimpan data pelabuhan, stasiun, zona, dan laporan.",
        "Sebuah worker memperbarui prediksi pasang surut Open-Meteo Marine secara otomatis setiap enam jam.",
        "Peta memiliki mode per pelabuhan (zona banjir, titik penting, cek rute) dan mode nasional dengan seluruh 67 penanda.",
      ],
      process: [
        { step: "Pengembangan", text: "Siklus iterasi cepat: implementasi, review visual, perbaikan, lalu deploy." },
        { step: "Design system", text: "Menyelaraskan halaman autentikasi dengan gaya dashboard yang navy gelap dan glassmorphic." },
        { step: "Peringatan", text: "Menyeragamkan istilah dan warna peringatan di seluruh halaman." },
        { step: "Skala", text: "Memperluas cakupan dari 10 menjadi 67 pelabuhan dan merancang ulang pemilih pelabuhan serta peta untuk itu." },
      ],
      challenges: [
        {
          challenge: "Beberapa label berbeda dipakai untuk kondisi yang mirip, sehingga tingkat keparahan menjadi kabur.",
          solution: "Menyatukannya menjadi empat level baku (Aman, Waspada, Siaga, Awas) yang sudah dikenal masyarakat dari sistem kebencanaan nasional, masing-masing dengan satu warna.",
        },
        {
          challenge: "Fallback tersembunyi menampilkan data Belawan untuk pelabuhan yang belum memiliki stasiun pasang surut.",
          solution: "Memberikan stasiun pasang surut sungguhan untuk seluruh 67 pelabuhan dan mengganti fallback dengan empty state yang jujur.",
        },
        {
          challenge: "Pemilih pelabuhan yang dirancang untuk 10 item tidak lagi cocok untuk 67 item.",
          solution: "Menambahkan pencarian, filter untuk enam wilayah, hierarki pelabuhan utama dan pengumpul, serta mode peta nasional.",
        },
      ],
      results: ["Sudah di-deploy dan dapat diakses di maritime-tech.vercel.app dengan cakupan 67 titik pantau."],
      learning: [
        "Dalam sistem peringatan, konsistensi bahasa adalah fitur keselamatan, bukan sekadar estetika.",
        "Fallback yang terlihat berjalan lebih berbahaya daripada error yang jelas.",
        "Empty state seharusnya menjelaskan kondisi, bukan terlihat seperti layar rusak.",
      ],
      gallery: [
        { src: "/images/projects/maritime-tech/live-dashboard.jpg", alt: "Dashboard Maritime Tech", caption: "Dashboard pelabuhan: ringkasan kapal hari ini, muka air, zona aktif, dan laporan warga yang menunggu verifikasi." },
        { src: "/images/projects/maritime-tech/live-peta-nasional.jpg", alt: "Peta nasional 67 pelabuhan di Maritime Tech", caption: "Peta nasional berisi 67 pelabuhan se-Indonesia, dibedakan antara pelabuhan utama dan pengumpul." },
        { src: "/images/projects/maritime-tech/live-pasang-surut.jpg", alt: "Halaman pasang surut Maritime Tech", caption: "Prediksi pasang surut 7 hari ke depan beserta tabel pasang maksimum dan surut minimum." },
        { src: "/images/projects/maritime-tech/live-peta-banjir.jpg", alt: "Peta banjir rob per pelabuhan di Maritime Tech", caption: "Peta banjir rob per pelabuhan dengan zona risiko, tempat penting, dan laporan warga." },
        { src: "/images/projects/maritime-tech/live-kapal.jpg", alt: "Halaman kapal Maritime Tech", caption: "Halaman kapal: kepadatan pelabuhan, heatmap kedatangan 30 hari, dan jadwal kapal." },
        { src: "/images/projects/maritime-tech/live-landing.jpg", alt: "Halaman utama Maritime Tech", caption: "Halaman utama dengan tagline Pantau yang tak terlihat." },
        { src: "/images/projects/maritime-tech/register.jpg", alt: "Halaman pendaftaran Maritime Tech", caption: "Halaman pendaftaran dengan design system navy gelap yang sama." },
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
