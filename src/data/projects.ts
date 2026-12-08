export interface ProjectRecord {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  categoryTag: string;
  year: string;
  client: string;
  role: string;
  featured: boolean;
  coverImage: string;
  overview: string;
  problem: string;
  solution: string;
  process: string[];
  technologies: string[];
  gallery: { url: string; caption: string }[];
  outcome: string;
  deliverables: string[];
  externalLinks?: { label: string; url: string }[];
}

export const PROJECTS_DATA: ProjectRecord[] = [
  {
    slug: "destiny-realms",
    title: "Destiny Realms",
    subtitle: "Dunia fantasi orisinal yang dibangun dengan Godot 4",
    category: "Pengembangan Gim",
    categoryTag: "GAME",
    year: "2026",
    client: "Proyek Pribadi Kurio Studio",
    role: "Kreator dan Pengembang Gim",
    featured: true,
    coverImage: "/images/portfolio/destiny-realms-menu.webp",
    overview:
      "Destiny Realms adalah gim fantasi orisinal yang dikembangkan dengan Godot 4 berlatar dunia Unmei no Ryoiki. Vertical slice ini memadukan prolog naratif, eksplorasi pinggiran Werdonia, dan pertarungan giliran samping dengan pengukur energi ultimate.",
    problem:
      "Membangun dunia fantasi yang memiliki identitas visual dan kejelasan alur pertarungan giliran sambil menyatukan narasi, eksplorasi, antarmuka, dan umpan balik serangan dalam resolusi 1280x720.",
    solution:
      "Mengembangkan arsitektur scene modular di Godot 4 untuk adegan prolog, eksplorasi Werdonia, pertarungan giliran, dan epilog, memastikan tombol aksi serta pembacaan giliran tampil tegas.",
    process: [
      "Merancang dunia Unmei no Ryoiki, karakter, dan alur prolog.",
      "Membangun scene dialog, eksplorasi, serta sistem giliran di Godot 4.",
      "Mengembangkan antarmuka pertarungan dengan meter energi ultimate.",
      "Menguji tampilan dan alur bermain melalui capture serta regresi.",
    ],
    technologies: ["Godot 4", "GDScript", "Perancangan Gim", "Pembangunan Dunia"],
    gallery: [
      { url: "/images/portfolio/destiny-realms-menu.webp", caption: "Destiny Realms, layar utama" },
      { url: "/images/portfolio/destiny-realms-werdonia.webp", caption: "Pinggiran Werdonia, eksplorasi gim" },
    ],
    outcome: "Vertical slice Godot 4 aktif dan terdokumentasi di GitHub bersama area Werdonia serta sistem pertarungan giliran.",
    deliverables: ["Prototipe Godot 4 yang dapat dimainkan", "Desain dunia dan karakter orisinal", "Adegan eksplorasi dan pertarungan"],
    externalLinks: [
      { label: "Repositori GitHub", url: "https://github.com/KurioSannn/Destiny-Realms" },
    ],
  },
  {
    slug: "clara",
    title: "CLARA: AI Contract Intelligence Platform",
    subtitle: "Analisis kontrak dan pengecekan silang dokumen dengan AI",
    category: "Kecerdasan Buatan & Kontrak",
    categoryTag: "AI",
    year: "2026",
    client: "Hackathon ExplorAItion, Komdigi x Ngalup.co",
    role: "Pengembang Platform Web dan AI",
    featured: true,
    coverImage: "/images/projects/clara.svg",
    overview: "CLARA adalah platform manajemen dan analisis kontrak berbasis AI yang dibangun dengan Next.js dan TypeScript. Proyek ini meraih Best Innovation Product di Hackathon ExplorAItion oleh Komdigi dan Ngalup.co.",
    problem: "Peninjau kontrak perlu menelusuri RAB, invoice, dan adendum secara manual untuk memastikan angka dan ketentuan saling konsisten.",
    solution: "CLARA mempertemukan dokumen terkait dalam satu alur peninjauan dengan pengecekan silang, penandaan risiko, dan tata kelola change request.",
    process: [
      "Memetakan alur peninjauan kontrak dan dokumen pendukung.",
      "Merancang pengecekan silang RAB, invoice, dan adendum.",
      "Menyatukan temuan risiko dan change request dalam antarmuka web."
    ],
    technologies: [
      "Next.js",
      "TypeScript",
      "Analisis Dokumen AI"
    ],
    gallery: [
      {
        url: "/images/projects/clara.svg",
        caption: "Poster alur pengecekan silang dokumen kontrak CLARA"
      }
    ],
    outcome: "Best Innovation Product di Hackathon ExplorAItion oleh Komdigi dan Ngalup.co pada 2026.",
    deliverables: [
      "Peninjauan kontrak berbasis AI",
      "Pengecekan silang RAB, invoice, dan adendum",
      "Deteksi risiko dan pengelolaan change request"
    ]
  },
  {
    slug: "arcana-ptpn",
    title: "ARCANA: Operasional Kebun PTPN",
    subtitle: "Otomatisasi pencatatan dan distribusi kebun secara real-time",
    category: "Aplikasi Web Operasional",
    categoryTag: "WEB",
    year: "2026",
    client: "BUMN PT Perkebunan Nusantara I Regional 5, Surabaya",
    role: "Fullstack Developer Intern",
    featured: true,
    coverImage: "/images/projects/arcana-ptpn.svg",
    overview: "ARCANA adalah aplikasi web untuk otomatisasi pencatatan dan distribusi kebun PTPN I Regional 5 secara real-time, dikembangkan saat magang fullstack di Surabaya.",
    problem: "Pencatatan aktivitas kebun dan pembaruan distribusi perlu terhubung agar tim operasional dapat mengikuti perubahan data.",
    solution: "Aplikasi menghubungkan pencatatan kebun dan data distribusi dalam satu alur kerja web dengan pembaruan real-time.",
    process: [
      "Memetakan kebutuhan pencatatan dan distribusi kebun.",
      "Mengembangkan formulir pencatatan dan alur distribusi.",
      "Menghubungkan pembaruan data dengan tampilan operasional."
    ],
    technologies: [
      "Aplikasi Web",
      "Pengembangan Fullstack",
      "Data Real-Time"
    ],
    gallery: [
      {
        url: "/images/projects/arcana-ptpn.svg",
        caption: "Poster alur pencatatan dan distribusi kebun ARCANA"
      }
    ],
    outcome: "Menyatukan pencatatan dan distribusi kebun PTPN I Regional 5 dengan pembaruan real-time.",
    deliverables: [
      "Modul pencatatan kebun",
      "Alur distribusi",
      "Tampilan data operasional real-time"
    ]
  },
  {
    slug: "elibrary-lms",
    title: "E-Library & LMS PTPN",
    subtitle: "Perpustakaan digital dan ruang pembelajaran terintegrasi",
    category: "Aplikasi Web Pendidikan",
    categoryTag: "WEB",
    year: "2026",
    client: "BUMN PT Perkebunan Nusantara I Regional 5, Surabaya",
    role: "Fullstack Developer Intern",
    featured: true,
    coverImage: "/images/projects/elibrary-lms.svg",
    overview: "E-Library & LMS adalah platform web PTPN I Regional 5 yang menggabungkan perpustakaan digital dengan sistem manajemen pembelajaran ala Google Classroom.",
    problem: "Koleksi digital dan kegiatan belajar perlu diakses dalam satu pengalaman agar pengguna dapat menemukan bacaan dan materi pembelajaran dengan mudah.",
    solution: "Platform menghubungkan katalog perpustakaan dengan ruang kelas, materi, dan tugas melalui alur pembelajaran yang familier.",
    process: [
      "Memetakan alur pencarian koleksi dan penggunaan ruang kelas.",
      "Mengembangkan katalog perpustakaan digital.",
      "Mengintegrasikan katalog dengan materi dan tugas pembelajaran."
    ],
    technologies: [
      "Aplikasi Web",
      "Pengembangan Fullstack",
      "Learning Management System"
    ],
    gallery: [
      {
        url: "/images/projects/elibrary-lms.svg",
        caption: "Poster integrasi katalog dan ruang kelas E-Library & LMS"
      }
    ],
    outcome: "Menghubungkan akses koleksi digital dan kegiatan kelas dalam satu platform untuk PTPN I Regional 5.",
    deliverables: [
      "Katalog perpustakaan digital",
      "Ruang kelas dan materi",
      "Alur tugas pembelajaran"
    ]
  },
  {
    slug: "dear-tomorrow",
    title: "Dear, Tomorrow: Haru's Story",
    subtitle: "Gim cerita 3D cozy berbasis Godot Engine berlatar desa SumurSembilan",
    category: "Pengembangan Gim 3D",
    categoryTag: "GAME",
    year: "2026",
    client: "Proyek Privat Kurio Studio",
    role: "Sutradara Sistem dan Pengembang Godot 4.7",
    featured: true,
    coverImage: "/images/projects/dear-tomorrow.svg",
    overview:
      "Dear, Tomorrow: Haru's Story adalah gim cozy 3D life simulation dan narrative RPG yang dibangun di Godot 4.7 dengan latar desa SumurSembilan. Kisah keseharian anak SMA ini memadukan atmosfer budaya Indonesia dan Jepang. Prototipe ini menghadirkan kalender, rutinitas NPC, dan inventori interaktif.",
    problem:
      "Menyinkronkan siklus waktu dunia, jadwal harian NPC, kondisi narasi, dan interaksi inventori fisik seperti kotak item, lemari, dan tool pouch tanpa membuat logika scene saling tumpang tindih.",
    solution:
      "Membangun arsitektur sistem modular dari tahap fondasi teknis untuk memisahkan penggerak kalender, registry identitas serta rutinitas NPC, manajemen story flags, hingga slot inventori makanan, barang buang, dan transfer penyimpanan rumah Haru.",
    process: [
      "Menyusun spesifikasi teknis sistem kalender, waktu runtime, dan story flags.",
      "Mengimplementasikan kontrol karakter, interaksi objek, dan ruang uji HaruHouse di Godot 4.7.",
      "Membangun antarmuka tas inventori, hotbar cepat, dan menu Tool Pouch terpisah.",
      "Mengintegrasikan rutinitas harian NPC dan dokumentasi teknis berkelanjutan.",
    ],
    technologies: ["Godot 4.7", "GDScript", "3D Life Sim", "Narrative Systems", "UI/UX Gim"],
    gallery: [
      { url: "/images/projects/dear-tomorrow.svg", caption: "Arsitektur prototipe Dear, Tomorrow di Godot 4.7" },
    ],
    outcome: "Fondasi sistem inti kalender, rutinitas NPC, interaksi rumah Haru, dan inventori berjalan stabil sebagai tulang punggung produksi cerita.",
    deliverables: [
      "Prototipe 3D Godot 4.7 (HaruHouse Test Scene)",
      "Sistem kalender, cuaca, dan kondisi narasi",
      "Sistem inventori, lemari transfer, dan Tool Pouch",
    ],
    externalLinks: [
      { label: "Mainkan di itch.io", url: "https://kuriosannn.itch.io/dear-tomorrow" },
    ],
  },
  {
    slug: "kurio-studio",
    title: "Kurio Studio Toolkit",
    subtitle: "Proyek pribadi untuk konversi PDF, kompresi, dan penataan berkas di browser",
    category: "Aplikasi Web",
    categoryTag: "WEB",
    year: "2026",
    client: "Produk Publik Kurio",
    role: "Kreator dan Full-Stack Web Engineer",
    featured: true,
    coverImage: "/images/projects/kurio-studio.svg",
    overview:
      "Kurio Studio Toolkit adalah ruang kerja berkas kreatif ringan untuk desainer, kreator, editor, dan developer. Sebagian besar alat konversi PDF, kompresi, ubah ukuran, dan penataan aset berjalan langsung di browser tanpa unggahan server yang tidak perlu, dilengkapi pembantu AI di jalur server terproteksi.",
    problem:
      "Kreator sering berpindah banyak situs terpisah yang penuh iklan atau lambat mengunggah berkas sensitif ke server hanya untuk tugas konversi PDF ke gambar, kompresi, atau pengemasan aset.",
    solution:
      "Merancang antarmuka satu ruang kerja berbasis React 19, TypeScript, Tailwind CSS v4, dan Vite dengan eksekusi pemrosesan berkas langsung di sisi klien (pdf-lib dan JSZip) serta rute API Express bertingkat rate limit untuk fitur AI Gemini.",
    process: [
      "Merancang pengalaman drag and drop, pratinjau cepat, dan navigasi Command Palette.",
      "Membangun pipeline konversi PDF ke PNG dan kompresi aset berbasis browser.",
      "Menambahkan rute server Express dengan validasi Zod dan proteksi pembatasan kuota untuk bantuan AI.",
      "Merilis versi Public Beta dengan dukungan PWA ke infrastruktur Vercel.",
    ],
    technologies: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "Express", "Gemini API"],
    gallery: [
      { url: "/images/projects/kurio-studio.svg", caption: "Antarmuka ruang kerja Kurio Studio Toolkit" },
    ],
    outcome: "Beroperasi dalam fase Public Beta dengan alat pemrosesan aset klien yang cepat serta jalur bantuan AI yang aman.",
    deliverables: [
      "Aplikasi web toolkit konversi dan kompresi aset",
      "Rute server API terproteksi rate-limit",
      "Rilis produksi Public Beta di Vercel",
    ],
    externalLinks: [
      { label: "Repositori GitHub", url: "https://github.com/KurioSannn/KurioStudio" },
      { label: "Demo Langsung", url: "https://kurio-studio.vercel.app" },
    ],
  },
  {
    slug: "genbi-hub",
    title: "GenBI-Hub UPNVJT: COMPRO GENBI",
    subtitle: "Profil organisasi, berita, prestasi, dan informasi beasiswa GenBI Bank Indonesia 2026",
    category: "Aplikasi Web & CMS",
    categoryTag: "WEB",
    year: "2026",
    client: "GenBI UPN \"Veteran\" Jawa Timur",
    role: "Lead Full-Stack Developer dan Perancang UI/UX",
    featured: true,
    coverImage: "/images/projects/genbi-hub.svg",
    overview:
      "GenBI-Hub adalah portal web resmi dan sistem manajemen konten (CMS) untuk komunitas penerima Beasiswa Bank Indonesia di UPN \"Veteran\" Jawa Timur. Platform ini mengelola publikasi artikel, program kerja divisi, dokumentasi galeri, serta struktur kepengurusan dalam satu panel redaksi terpadu.",
    problem:
      "Informasi beasiswa, dokumentasi kegiatan divisi, dan arsip publikasi komunitas sebelumnya tersebar dan sulit diperbarui cepat oleh tim media tanpa menyentuh kode sumber.",
    solution:
      "Membangun CMS khusus menggunakan Next.js 15, React 19, TypeScript, Tailwind CSS, dan Prisma ORM dengan autentikasi JWT, pemrosesan gambar Sharp plus cropper, penyimpanan Vercel Blob, dan skrip verifikasi end-to-end.",
    process: [
      "Memetakan kebutuhan alur redaksi pengurus, divisi, dan publikasi berita GenBI UPNVJT.",
      "Merancang antarmuka portal publik dan dasbor admin yang bersih serta responsif.",
      "Mengimplementasikan model data Prisma, otentikasi bcrypt dan JWT, serta validasi Zod.",
      "Menambahkan pengunggahan media dengan optimasi gambar dan pengujian E2E sebelum rilis.",
    ],
    technologies: ["Next.js 15", "React 19", "TypeScript", "Tailwind CSS", "Prisma ORM", "Vercel Blob"],
    gallery: [
      { url: "/images/projects/genbi-hub.svg", caption: "Dasbor redaksi dan portal GenBI-Hub UPNVJT" },
    ],
    outcome: "Memberdayakan tim komunikasi GenBI UPN \"Veteran\" Jawa Timur menerbitkan berita, galeri, dan profil program kerja secara mandiri.",
    deliverables: [
      "Web portal publik GenBI UPNVJT",
      "Dasbor CMS artikel, galeri, dan divisi",
      "Pipeline upload dan optimasi media produksi",
    ],
    externalLinks: [
      { label: "Repositori GitHub", url: "https://github.com/KurioSannn/CMS-GENBI" },
      { label: "Demo Langsung", url: "https://genbi-hub.vercel.app" },
    ],
  },
  {
    slug: "silatara",
    title: "SILATARA: Akademi Pencak Silat",
    subtitle: "Platform pembelajaran pencak silat Nusantara dengan kamera deteksi skeleton MediaPipe",
    category: "Kecerdasan Buatan & Budaya",
    categoryTag: "AI",
    year: "2026",
    client: "Proyek Kolaborasi Budaya & Teknologi",
    role: "Kontributor Frontend, Practice Studio, dan Sistem UI",
    featured: true,
    coverImage: "/images/projects/silatara.svg",
    overview:
      "SILATARA adalah platform pembelajaran dan pelestarian pencak silat Nusantara yang dipandu mitra budaya. Dilengkapi Practice Studio yang mengakses kamera melalui Web Worker MediaPipe untuk menampilkan kerangka skeleton secara langsung di atas video beserta manajemen konten multi-peran.",
    problem:
      "Pelajar pencak silat membutuhkan ruang latihan mandiri yang responsif untuk mengamati keselarasan postur jurus tanpa membebani utas utama browser maupun menyimpan video sensitif pengguna ke server.",
    solution:
      "Mengintegrasikan MediaPipe Tasks Vision di dalam Web Worker terisolasi di atas Next.js 16 dan React 19 agar overlay skeleton berjalan mulus lokal di browser, lengkap dengan mode simulasi (?sim=1), timer sesi, riwayat progres, serta RBAC learner, instructor, curator, dan admin.",
    process: [
      "Merancang alur belajar dari katalog tradisi hingga sesi Practice Studio.",
      "Memindahkan pemrosesan landmarker pose MediaPipe ke Web Worker iife terpisah.",
      "Membangun kontrol sesi latihan, jeda, pengukur kualitas input, dan ringkasan progres.",
      "Menyiapkan lingkungan dev Docker, autentikasi cookie RBAC, dan pengujian Vitest serta axe-core.",
    ],
    technologies: ["Next.js 16", "React 19", "MediaPipe AI", "Web Worker", "Three.js", "TypeScript"],
    gallery: [
      { url: "/images/projects/silatara.svg", caption: "Practice Studio SILATARA dengan pelacakan skeleton MediaPipe" },
    ],
    outcome: "Alur latihan berbasis kamera, katalog tradisi, dan peran kurasi mitra budaya berjalan teruji dalam lingkungan containerized.",
    deliverables: [
      "Modul Practice Studio dengan Web Worker MediaPipe",
      "Sistem RBAC Learner, Instructor, Curator, dan Admin",
      "Katalog tradisi serta dasbor riwayat sesi latihan",
    ],
    externalLinks: [
      { label: "Repositori GitHub", url: "https://github.com/galiihajiip/silatara" },
    ],
  },
  {
    slug: "lingoland",
    title: "Lingoland: Dunia 3D Speaking",
    subtitle: "Aplikasi web latihan speaking bahasa Inggris berbasis avatar 3D dan Social Plaza realtime",
    category: "Gim Edukasi 3D Web",
    categoryTag: "GAME",
    year: "2026",
    client: "Proyek Produk Edukasi 3D",
    role: "Desainer UI/UX dan Pengembang Frontend, Backend, serta Dunia 3D Web",
    featured: true,
    coverImage: "/images/projects/lingoland.svg",
    overview:
      "Lingoland adalah aplikasi web latihan berbicara bahasa Inggris berbasis avatar dan dunia virtual 3D menggunakan Three.js serta React Three Fiber. Pengguna berlatih harian di Learning Path dan Mini Home, mengumpulkan koin, menyesuaikan avatar, serta bertemu di Social Plaza multiplayer. Mode tamu juga mendukung latihan offline.",
    problem:
      "Pembelajar bahasa Inggris sering merasa canggung berbicara langsung tanpa konteks ruang sosial yang aman, sekaligus rentan terhadap manipulasi progres bila koin dan XP hanya divalidasi di sisi klien.",
    solution:
      "Memadukan dunia 3D interaktif React Three Fiber dengan backend Supabase yang memvalidasi progres, koin, dan pertemanan di tingkat server, plus menyediakan mode Tamu Lokal instan untuk mencoba pengalaman tanpa login.",
    process: [
      "Membangun scene avatar 3D, Mini Home, dan Social Plaza di atas Three.js dan Drei.",
      "Menyusun Learning Path percakapan dan alur latihan speaking bersama NPC.",
      "Mengintegrasikan autentikasi Supabase, leaderboard, dan sinkronisasi multipemain realtime.",
      "Menguji stabilitas komponen serta logika permainan dengan Vitest dan Testing Library.",
    ],
    technologies: ["React Three Fiber", "Three.js", "TypeScript", "Supabase", "Vite", "Tailwind CSS"],
    gallery: [
      { url: "/images/projects/lingoland.svg", caption: "Lingoland Social Plaza dan sistem latihan speaking 3D" },
    ],
    outcome: "Lolos Seleksi PMW & INBIS UPNVJT pada 2026. Mendukung akun berbasis Supabase dan mode tamu lokal di browser.",
    deliverables: [
      "Dunia virtual 3D interaktif Mini Home & Social Plaza",
      "Sistem progres XP dan koin tervalidasi server",
      "Rilis produksi web di Vercel",
    ],
    externalLinks: [
      { label: "Repositori GitHub", url: "https://github.com/KurioSannn/LingoLand" },
      { label: "Demo Langsung", url: "https://lingo-land-liart.vercel.app" },
    ],
  },
  {
    slug: "kurio-brain",
    title: "Kurio Brain: Personal Intelligence Engine",
    subtitle: "Mesin kecerdasan personal local-first berbasis Python yang memisahkan otak lokal dan lapisan bicara AI",
    category: "Kecerdasan Buatan & Sistem",
    categoryTag: "AI",
    year: "2026",
    client: "Riset & Infrastruktur Pribadi Kurio",
    role: "Arsitek Sistem AI dan Python Engineer",
    featured: true,
    coverImage: "/images/projects/kurio-brain.svg",
    overview:
      "Kurio Brain adalah mesin kecerdasan personal local-first untuk laptop Windows yang mempelajari pola aktivitas harian pengguna. Sistem Python lokal bertindak sebagai otak penuh, sementara model Qwen lokal, Gemini, dan aturan deterministik berfungsi sebagai talk layer yang dapat dipertukarkan.",
    problem:
      "Asisten berbasis chatbot konvensional kerap mencampuradukkan model bahasa dengan pengambilan keputusan, izin eksekusi, dan memori pribadi sehingga rentan halusinasi serta ketergantungan penuh pada cloud.",
    solution:
      "Menerapkan pemisahan arsitektur yang ketat: perencanaan, bukti aktivitas, izin akses, dan memori deterministik dikunci di mesin Python lokal; model Qwen lokal dan Gemini hanya dipakai sebagai lapisan komunikasi terukur.",
    process: [
      "Merumuskan batasan arsitektur antara sistem inti lokal dan lapisan bicara AI.",
      "Membangun pipeline pengumpulan pola aktivitas, penyimpanan memori deterministik, dan evidence log.",
      "Menyiapkan dataset, uji runtime GPU, dan evaluasi base model lokal Qwen.",
      "Menyusun kontrak pertukaran antar talk layer Qwen lokal, Gemini, dan aturan deterministik.",
    ],
    technologies: ["Python", "Local Qwen", "Gemini API", "Deterministic Engine", "Local-First AI"],
    gallery: [
      { url: "/images/projects/kurio-brain.svg", caption: "Diagram pemisahan otak lokal Python dan talk layer AI Kurio Brain" },
    ],
    outcome: "Berjalan sebagai fondasi riset companion intelligence local-first dengan kendali penuh atas privasi, bukti, dan memori di perangkat Windows.",
    deliverables: [
      "Mesin inti Python local-first planner dan memori",
      "Adaptor talk layer Qwen lokal dan Gemini",
      "Pipeline persiapan dataset dan uji runtime GPU",
    ],
  },
  {
    slug: "nobnob-ai",
    title: "NobNob AI: Studio Konten UMKM",
    subtitle: "Aplikasi web Next.js dan Supabase untuk ide, jadwal, dan analitik konten TikTok UMKM",
    category: "Kecerdasan Buatan & Produk Web",
    categoryTag: "AI",
    year: "2026",
    client: "Proyek Produk UMKM Digital",
    role: "Product Engineer dan Perancang UI/UX",
    featured: false,
    coverImage: "/images/projects/nobnob-ai.svg",
    overview:
      "NobNob AI adalah aplikasi web berbasis Next.js dan Supabase yang membantu pelaku UMKM merumuskan ide video pendek, menyusun kalender jadwal tayang, serta memantau analitik performa konten TikTok secara terpusat.",
    problem:
      "Pemilik usaha kecil sering kehabisan ide konten harian, tidak konsisten mengikuti jam tayang optimal, dan kesulitan membaca metrik performa video mana yang mendorong penjualan.",
    solution:
      "Menyatukan generator skrip dan hook konten berbasis AI dengan kalender produksi mingguan serta dasbor ringkasan performa dalam antarmuka web modern yang tersimpan aman di Supabase.",
    process: [
      "Meriset kebutuhan produksi konten harian pelaku UMKM di TikTok.",
      "Merancang alur penyusunan ide hook, kalender jadwal, dan pelacakan performa.",
      "Membangun frontend Next.js yang responsif beserta skema basis data Supabase.",
      "Menguji kejelasan baca metrik dan kepraktisan input di perangkat desktop maupun ponsel.",
    ],
    technologies: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS", "AI Content Workflow"],
    gallery: [
      { url: "/images/projects/nobnob-ai.svg", caption: "Studio perencanaan konten dan analitik TikTok NobNob AI" },
    ],
    outcome: "Mempercepat perencanaan kalender konten UMKM dari berjam-jam menjadi alur mingguan yang terukur.",
    deliverables: [
      "Generator ide dan hook video UMKM",
      "Kalender produksi konten mingguan",
      "Dasbor pantau performa berbasis Supabase",
    ],
  },
  {
    slug: "kurionime",
    title: "KurioNime: Katalog dan Stream Anime",
    subtitle: "Website katalog anime berbahasa Indonesia dengan fitur Taste Blend dan tautan stream resmi",
    category: "Aplikasi Web",
    categoryTag: "WEB",
    year: "2026",
    client: "Proyek Komunitas Anime Kurio",
    role: "Kreator dan Frontend Architect",
    featured: false,
    coverImage: "/images/projects/kurionime.svg",
    overview:
      "KurioNime adalah platform katalog dan daftar anime berbahasa Indonesia yang dibangun dengan TypeScript, berpusat pada fitur Taste Blend untuk mencocokkan selera tontonan serta mengarahkan pengguna langsung ke platform streaming resmi.",
    problem:
      "Penggemar anime di Indonesia sering kesulitan mencari referensi judul yang sesuai selera bersama teman sekaligus memastikan kanal tonton yang resmi dan legal.",
    solution:
      "Merancang sistem katalog berfokus selera dengan indeks kompatibilitas Taste Blend, kurasi genre yang rapi, dan direktori pengarah tautan resmi berbahasa Indonesia.",
    process: [
      "Menyusun struktur katalog judul, metadata genre, dan kontrak rute fondasi aplikasi.",
      "Merancang konsep Taste Blend untuk membandingkan irisan preferensi antar pengguna.",
      "Mengintegrasikan sistem tipe ketat TypeScript serta validasi lint dan test.",
    ],
    technologies: ["TypeScript", "Next.js", "Tailwind CSS", "UI Architecture"],
    gallery: [
      { url: "/images/projects/kurionime.svg", caption: "Katalog dan fitur Taste Blend KurioNime" },
    ],
    outcome: "Fondasi aplikasi web katalog anime berdiri rapi dengan typecheck, lint, dan alur Taste Blend terdokumentasi.",
    deliverables: [
      "Katalog anime berbahasa Indonesia",
      "Konsep dan antarmuka fitur Taste Blend",
      "Direktori pengarah platform streaming legal",
    ],
    externalLinks: [
      { label: "Repositori GitHub", url: "https://github.com/KurioSannn/KurioNime" },
    ],
  },
  {
    slug: "pacul",
    title: "PACUL: Marketplace Daur Ulang",
    subtitle: "Platform Analitik Cerdas untuk Lingkungan, Juara 1 Web Design HMIF Tour X IT Days",
    category: "Aplikasi Web & Ekosistem",
    categoryTag: "WEB",
    year: "2026",
    client: "Proyek Ekosistem Ekonomi Sirkular",
    role: "Kontributor Ide Produk, UI/UX, dan Frontend",
    featured: false,
    coverImage: "/images/projects/pacul.svg",
    overview:
      "PACUL adalah marketplace daur ulang tiga lapis yang menyatukan Rumah Tangga, Pengepul lokal, dan Industri Pengolah. Dilengkapi antarmuka dasbor untuk tiap peran, klasifikasi visual berbasis TensorFlow MobileNet, serta peta rute penjemputan interaktif dengan React-Leaflet.",
    problem:
      "Rantai pasok material daur ulang terputus antara rumah tangga yang ingin menyetor sampah terpilah, pengepul yang membutuhkan rute efisien, dan industri yang butuh pasokan terstandardisasi.",
    solution:
      "Menyiapkan fondasi Next.js 15 lengkap dengan seluruh rute MVP dan dasbor peran, dukungan model MobileNet untuk pemilahan material, integrasi Supabase, dan visualisasi titik serta rute penjemputan di peta Leaflet.",
    process: [
      "Memetakan seluruh alur tiga peran: Rumah Tangga, Pengepul, dan Industri Pengolah.",
      "Membangun fondasi shell dashboard dengan Next.js 15, React 19, shadcn/ui, dan Motion.",
      "Mengintegrasikan React-Leaflet untuk peta penjemputan serta TensorFlow.js MobileNet.",
      "Menyusun kontrak data UI dan titik integrasi Supabase secara terstruktur.",
    ],
    technologies: ["Next.js 15", "React 19", "Supabase", "React-Leaflet", "TensorFlow.js", "Tailwind CSS"],
    gallery: [
      { url: "/images/projects/pacul.svg", caption: "Ekosistem daur ulang tiga lapis dan peta rute PACUL" },
    ],
    outcome: "Juara 1 Lomba Web Design HMIF Tour X IT Days 2026 di Universitas Nurtanio Bandung. Demo MVP tersedia di Vercel.",
    deliverables: [
      "Portal tiga peran Rumah Tangga, Pengepul, dan Industri",
      "Integrasi peta rute penjemputan React-Leaflet",
      "Klasifikasi material klien dengan TensorFlow MobileNet",
    ],
    externalLinks: [
      { label: "Repositori GitHub", url: "https://github.com/KurioSannn/PACUL" },
      { label: "Demo Langsung", url: "https://pacul-opal.vercel.app" },
    ],
  },
  {
    slug: "nearasa",
    title: "NEARASA: Temukan Kuliner Pasti",
    subtitle: "Platform penemuan warung dan pos kuliner lokal dengan menu, harga, jadwal pos, dan peta Leaflet",
    category: "Aplikasi Web Lokal",
    categoryTag: "WEB",
    year: "2026",
    client: "Proyek Tim Hacking Week LOGICODIX",
    role: "Full-Stack Developer & UI Designer (Tim NEARASA)",
    featured: false,
    coverImage: "/images/projects/nearasa.svg",
    overview:
      "NEARASA membantu pelanggan menemukan warung dan pedagang kuliner lokal yang berjualan di lokasi tetap atau berpindah di beberapa pos rutin. Pengguna dapat mengecek menu, harga pasti, jam buka, dan titik pos pada peta Leaflet sebelum berangkat.",
    problem:
      "Pembeli sering kecele saat mendatangi pedagang kaki lima atau warung lokal karena tidak tahu apakah pedagang sedang buka, berpindah pos sore hari, atau berapa kisaran harga menunya.",
    solution:
      "Mengembangkan aplikasi Laravel dengan Inertia.js, React 19, TypeScript, Tailwind CSS v4, dan Leaflet sehingga pemilik usaha dapat memperbarui status pos aktifnya secara langsung dan tampil real-time di peta penemuan pelanggan.",
    process: [
      "Merancang konsep Local MSME bersama tim untuk subtema Ekonomi Kreatif.",
      "Membangun alur penemuan pelanggan, halaman profil warung, dan manajemen pos pemilik.",
      "Mengintegrasikan peta interaktif Leaflet dengan filter menu dan harga.",
      "Menambahkan pengujian otomatis UI discovery, profile, dan consumer pages.",
    ],
    technologies: ["Laravel", "PHP", "Inertia.js", "React 19", "TypeScript", "Leaflet"],
    gallery: [
      { url: "/images/projects/nearasa.svg", caption: "Peta pos kuliner dan informasi menu real-time NEARASA" },
    ],
    outcome: "Menghadirkan solusi penemuan kuliner UMKM yang teruji dengan skrip test frontend dan dukungan peta real-time.",
    deliverables: [
      "Aplikasi penemuan warung berbasis Laravel + Inertia React",
      "Peta pos rutin pedagang menggunakan Leaflet",
      "Dasbor manajemen menu, harga, dan jam operasional",
    ],
    externalLinks: [
      { label: "Repositori GitHub", url: "https://github.com/KurioSannn/NEARASA" },
    ],
  },
  {
    slug: "fafa-perceptual",
    title: "FAFA: Chromatic Perceptual Learning",
    subtitle: "Aplikasi Next.js untuk asesmen visual awal, profil performa, dan latihan persepsi warna adaptif",
    category: "Aplikasi Web & Riset UI",
    categoryTag: "WEB",
    year: "2026",
    client: "Proyek Eksplorasi Perseptual Visual",
    role: "Frontend Engineer dan Desainer Sistem Visual",
    featured: false,
    coverImage: "/images/projects/fafa-perceptual.svg",
    overview:
      "FAFA adalah aplikasi pembelajaran perseptual kromatik berbasis Next.js 15 yang memandu pengguna melalui asesmen awal ala Ishihara, pembentukan profil performa personal, latihan adaptif, evaluasi akhir, serta laporan perkembangan grafik Recharts.",
    problem:
      "Latihan kepekaan diskriminasi warna kerap tidak terstruktur dan tidak menyesuaikan tingkat kesulitan secara bertahap dengan profil perseptual individu.",
    solution:
      "Membangun alur bertahap dari profiling menuju training dan laporan akhir memakai perhitungan warna presisi Color.js, state management Zustand, validasi form Zod, serta visualisasi tren performa menggunakan Recharts.",
    process: [
      "Menyusun arsitektur rute terpandu dari dashboard, profiling Ishihara, hingga laporan hasil.",
      "Mengimplementasikan perhitungan ruang warna dan stimulus kromatik dengan Color.js.",
      "Membangun grafik pelacakan progres menggunakan Recharts serta animasi halus Motion.",
      "Memvalidasi kualitas melalui Vitest, Playwright E2E, dan audit aksesibilitas axe-core.",
    ],
    technologies: ["Next.js 15", "React 19", "TypeScript", "Color.js", "Recharts", "Zustand"],
    gallery: [
      { url: "/images/projects/fafa-perceptual.svg", caption: "Asesmen kromatik dan grafik progres FAFA" },
    ],
    outcome: "Terpasang aktif di Vercel dengan alur profiling, latihan adaptif, serta cakupan uji Playwright dan axe-core.",
    deliverables: [
      "Modul asesmen awal dan profil performa personal",
      "Sesi latihan diskriminasi warna adaptif",
      "Laporan perkembangan dengan grafik Recharts",
    ],
    externalLinks: [
      { label: "Repositori GitHub", url: "https://github.com/KurioSannn/FaFa" },
      { label: "Demo Langsung", url: "https://fa-fa.vercel.app" },
    ],
  },
  {
    slug: "nusantara-itcas",
    title: "Nusantara: Lima Tahun Menjaga Negeri",
    subtitle: "Gim simulasi pemerintahan 38 provinsi dan 514 kabupaten/kota Indonesia untuk IT-CAS AMIKOM 2026",
    category: "Pengembangan Gim Strategi",
    categoryTag: "GAME",
    year: "2026",
    client: "Kompetisi IT-CAS AMIKOM Surakarta 2026",
    role: "Arsitek Simulasi, Pengembang Godot 4.7, dan Pipeline GIS",
    featured: false,
    coverImage: "/images/projects/nusantara-itcas.svg",
    overview:
      "NUSANTARA: Lima Tahun Menjaga Negeri adalah gim simulasi tata kelola negara offline-first untuk kompetisi IT-CAS AMIKOM Surakarta 2026 kategori Game Development. Pemain memimpin selama 20 kuartal mengelola 38 provinsi dan 514 kabupaten/kota berbasis data statistik nyata Indonesia serta kearifan lokal.",
    problem:
      "Menjalankan simulasi kausal serentak untuk 514 wilayah geografis Indonesia dalam diorama peta 3D dan mode peta 2D ringan agar tetap stabil 60 FPS di Windows, Android, maupun macOS.",
    solution:
      "Memisahkan lapisan simulasi deterministik murni di GDScript dari presentasi shader peta 3D/2D dengan LOD1-LOD3 berbasis data spasial BIG dan BPS, dilengkapi 50 kasus faktual, 184 automated tests, serta sistem auto-updater patch .pck.",
    process: [
      "Menormalisasi data spasial dan statistik resmi Indonesia memakai pipeline Python 3.",
      "Membangun mesin simulasi kausal 514 daerah, alokasi anggaran, dan kebijakan kearifan lokal seperti Subak serta Sasi.",
      "Menulis shader daratan, perairan samudra, cuaca, dan tiga preset performa grafis adaptif.",
      "Merilis build mandiri Windows .exe, Android .apk, dan macOS lewat GitHub Releases v1.0.2.",
    ],
    technologies: ["Godot 4.7", "GDScript", "GDShader", "Python GIS", "Multiplatform Release"],
    gallery: [
      { url: "/images/projects/nusantara-itcas.svg", caption: "Diorama peta Nusantara 38 provinsi dan sistem simulasi 20 kuartal" },
    ],
    outcome: "Rilis stabil v1.0.2 tersedia untuk Windows, Android, dan macOS beserta 184 automated tests dan buku panduan bermain.",
    deliverables: [
      "Build standalone Windows, Android APK, dan macOS",
      "Mesin simulasi kausal 38 provinsi dan 514 daerah",
      "Pipeline data spasial Python & auto-updater SHA-256",
    ],
    externalLinks: [
      { label: "Repositori GitHub", url: "https://github.com/KurioSannn/GameSimulator" },
    ],
  },
  {
    slug: "takashi",
    title: "Takashi: Pengembara Angin Merah",
    subtitle: "Desain karakter anime orisinal dengan gestur penuh energi",
    category: "Ilustrasi Karakter",
    categoryTag: "ILLUSTRATION",
    year: "2024",
    client: "Karya Orisinal Kurio Studio",
    role: "Ilustrator Utama dan Perancang Karakter",
    featured: true,
    coverImage: "/images/kurio/takashi.webp",
    overview:
      "Desain karakter anime orisinal bertema petualang bernuansa Jepang modern dengan komposisi dinamis, gestur percaya diri, dan palet warna merah-emas yang berani.",
    problem:
      "Tantangannya adalah menciptakan siluet karakter yang langsung dapat dikenali dari kejauhan, mempertahankan proporsi anatomi aksi yang luwes, serta menghadirkan ekspresi wajah yang memiliki kedalaman narasi emosional.",
    solution:
      "Menggabungkan elemen busana tradisional haori dengan aksen urban kontemporer. Menerapkan pencahayaan rim light hangat dan sapuan angin dinamis untuk menciptakan ilusi gerak fisik yang memukau penonton.",
    process: [
      "Eksplorasi gestur pose dinamis dan sketsa proporsi anatomi dasar.",
      "Penarikan garis lineart berbobot dinamis dengan kuas bertekstur presisi.",
      "Pemberian warna datar (flat color blocking) berbasis skema warna hangat.",
      "Multi-layer shading (ambient occlusion, multiply, dan soft glowing rim lighting).",
      "Penyempurnaan efek partikel magis dan atmosfer pencahayaan akhir.",
    ],
    technologies: ["Ibis Paint X", "Clip Studio Paint", "Adobe Photoshop", "Harmoni Warna"],
    gallery: [
      { url: "/images/kurio/takashi.webp", caption: "Takashi, ilustrasi karakter lengkap" },
      { url: "/images/kurio/PORTO.webp", caption: "Potret kreator Kurio Studio" },
    ],
    outcome:
      "Menjadi salah satu karya visual terpopuler di galeri Kurio dengan ratusan apresiasi di media sosial dan menjadi standar mutu utama untuk layanan komisi karakter anime di Kurio Studio.",
    deliverables: [
      "Ilustrasi karakter resolusi tinggi (PNG 4K)",
      "Aset garis dan karakter berlatar transparan",
      "Berkas PSD berlapis untuk produksi",
    ],
    externalLinks: [
      { label: "Lihat di Instagram @kurio_sannn", url: "https://www.instagram.com/kurio_sannn?igsh=bjh5c2Z0NGV0bzRs" },
      { label: "Komisi langsung melalui WhatsApp", url: "https://wa.me/6285646458409" },
    ],
  },
  {
    slug: "unmei",
    title: "Unmei: Takdir di Cakrawala Astral",
    subtitle: "Ilustrasi sinematik dengan dunia kosmik yang mendalam",
    category: "Ilustrasi Penuh",
    categoryTag: "MASTERPIECE",
    year: "2024",
    client: "Koleksi Pilihan Kurio Studio",
    role: "Perancang Konsep dan Ilustrator Lingkungan",
    featured: true,
    coverImage: "/images/kurio/unmei.webp",
    overview:
      "Karya ilustrasi skala penuh (full-bleed) yang menggambarkan momen klimaks emosional di bawah langit malam kosmik yang dipenuhi bintang jatuh, kabut nebula, dan reruntuhan kristal bercahaya.",
    problem:
      "Bagaimana mengintegrasikan subjek karakter dengan latar belakang pemandangan fantasi yang sangat kompleks tanpa membuat karakter utama tenggelam di tengah keramaian detail bintang dan arsitektur.",
    solution:
      "Menerapkan teknik kedalaman optik (optical depth layering), kontras chiaroscuro yang tajam, serta efek pencahayaan neon ambient yang membimbing pandangan audiens langsung ke pusat emosi cerita.",
    process: [
      "Thumbnailing nilai cahaya monokrom untuk menentukan pusat gravitasi visual.",
      "Color script emosional dengan perpaduan gradasi magenta kosmik dan biru malam pekat.",
      "Pengerjaan bertahap tekstur bebatuan dan kristal purba di latar depan.",
      "Rendering detail karakter utama dengan pencahayaan multi-arah yang konsisten.",
      "Sentuhan akhir efek prisma lensa, bokeh partikel, dan starlight flare.",
    ],
    technologies: ["Ibis Paint X", "Adobe Photoshop", "Pencahayaan Sinematik", "Kedalaman Atmosfer"],
    gallery: [
      { url: "/images/kurio/unmei.webp", caption: "Unmei, ilustrasi dunia kosmik" },
      { url: "/images/kurio/kurioSannn.webp", caption: "Ilustrasi persona Kurio" },
    ],
    outcome:
      "Diakui sebagai karya 'Grand Masterpiece' portofolio Kurio Studio, mendongkrak minat klien internasional untuk memesan karya berlatar belakang kompleks dan sinematik.",
    deliverables: [
      "Berkas poster resolusi tinggi (6000 x 4000 piksel)",
      "Adaptasi gambar latar komputer dan ponsel",
      "Lembar eksplorasi warna dan proses",
    ],
    externalLinks: [
      { label: "Diskusikan komisi serupa", url: "https://wa.me/6285646458409" },
    ],
  },
  {
    slug: "nusatales",
    title: "NusaTales: Dunia Cerita Nusantara",
    subtitle: "Platform storytelling budaya Indonesia, Lolos Seleksi PMW & INBIS UPNVJT",
    category: "Cerita dan Narasi Visual",
    categoryTag: "STORYTELLING",
    year: "2023 - 2026",
    client: "Kolektif Budaya Nusatales",
    role: "Desainer UI/UX, Kontributor Frontend, dan Ilustrator Latar",
    featured: true,
    coverImage: "/images/kurio/nusatales.webp",
    overview:
      "NusaTales adalah platform storytelling budaya Indonesia yang mengembangkan legenda Nusantara melalui narasi interaktif dan ilustrasi. Kontribusi Kurio mencakup UI/UX, frontend, alur web, dan aset digital.",
    problem:
      "Banyak representasi visual budaya tradisional terkesan kaku atau kuno bagi generasi muda digital. Tantangannya adalah meremajakan unsur budaya tanpa mereduksi identitas otentiknya.",
    solution:
      "Merestrukturisasi busana adat dan arsitektur vernakular ke dalam desain karakter petualang RPG yang ramah, ekspresif, dan memiliki palet warna tropis yang cerah dan bersinar.",
    process: [
      "Riset mendalam mengenai motif kain tradisional, senjata pusaka, dan ornamen ukir.",
      "Penyusunan character turnarounds dan sketsa ekspresi beragam emosi.",
      "Pembuatan latar pemandangan desa nusantara dengan pencahayaan keemasan matahari tropis.",
      "Penyatuan aset visual ke dalam template rasio aspek layar visual novel 16:9.",
    ],
    technologies: ["Ibis Paint X", "Figma", "Lukis Digital", "Riset Visual Budaya"],
    gallery: [
      { url: "/images/kurio/nusatales.webp", caption: "Nusatales, visual utama dunia cerita" },
      { url: "/images/kurio/takashi.webp", caption: "Perbandingan gaya karakter" },
    ],
    outcome:
      "Lolos Seleksi PMW & INBIS UPNVJT pada 2026, dengan aset visual untuk platform cerita interaktif.",
    deliverables: [
      "Lembar model karakter dan kumpulan ekspresi",
      "Aset latar lingkungan (1920 x 1080 piksel)",
      "Poster visual utama promosi",
    ],
    externalLinks: [
      { label: "Diskusikan kolaborasi proyek", url: "https://wa.me/6285646458409" },
    ],
  },
  {
    slug: "grinbuds",
    title: "Grinbuds: Maskot, Merek & Platform Edukasi V2",
    subtitle: "Maskot ceria dan evolusi aplikasi edukatif literasi anak serta deteksi dini disleksia",
    category: "Merek dan Maskot",
    categoryTag: "BRANDING",
    year: "2023 hingga 2026",
    client: "Merek & Platform Edukasi Grinbuds",
    role: "Perancang Karakter, Identitas Merek & Web Developer",
    featured: false,
    coverImage: "/images/kurio/grinbuds.webp",
    overview:
      "Perancangan maskot dan identitas visual untuk Grinbuds sekaligus pengembangannya ke platform aplikasi web edukatif gamifikasi (GrinBuds V2) yang membantu anak belajar membaca dengan umpan balik audio serta deteksi dini disleksia.",
    problem:
      "Maskot harus memiliki daya tarik visual universal yang ramah anak, mudah diaplikasikan pada produk fisik maupun layar digital, serta mendukung pengalaman belajar membaca yang menenangkan.",
    solution:
      "Membangun siluet bentuk kurva bulat organik dengan palet warna ceria kontras tinggi, lalu menghadirkannya kembali dalam aplikasi web TypeScript modern lengkap dengan mini-game huruf dan dasbor orang tua.",
    process: [
      "Eksplorasi puluhan sketsa thumbnail bentuk dasar maskot dan ekspresi ramah.",
      "Penyusunan lembar model maskot dan mockup stiker, pin, serta produk kreatif.",
      "Mengembangkan versi web edukatif gamifikasi interaktif GrinBuds V2.",
      "Merilis demonstrasi aplikasi publik di Vercel.",
    ],
    technologies: ["Ibis Paint X", "Adobe Illustrator", "TypeScript", "Gamifikasi Edukasi"],
    gallery: [
      { url: "/images/kurio/grinbuds.webp", caption: "Grinbuds, konsep dan lembar maskot" },
      { url: "/images/kurio/donyard.webp", caption: "Rangkaian visual produk" },
    ],
    outcome:
      "Karakter maskot sukses diproduksi dalam lini kreatif sekaligus hidup menjadi aplikasi web edukatif interaktif yang dapat diakses daring.",
    deliverables: [
      "Berkas utama maskot vektor (AI dan SVG)",
      "Lembar ekspresi karakter dan panduan produk",
      "Aplikasi web gamifikasi literasi GrinBuds V2",
    ],
    externalLinks: [
      { label: "Repositori GitHub (V2)", url: "https://github.com/KurioSannn/GRINBUDSV2" },
      { label: "Demo Langsung", url: "https://grinbuds2.vercel.app/" },
      { label: "Diskusikan maskot dan merek", url: "https://wa.me/6285646458409" },
    ],
  },
  {
    slug: "commercial-design",
    title: "Kurio: Desain Visual Komersial",
    subtitle: "Grafis promosi, poster acara, dan sistem tipografi",
    category: "Desain Grafis",
    categoryTag: "GRAPHIC DESIGN",
    year: "2023 hingga 2024",
    client: "Berbagai Klien Komersial dan Acara",
    role: "Perancang Grafis Utama",
    featured: false,
    coverImage: "/images/kurio/design.webp",
    overview:
      "Koleksi komprehensif perancangan grafis komersial meliputi poster acara, logo visual, sistem tipografi ekspresif, dan materi banner media sosial.",
    problem:
      "Menyampaikan hierarki informasi yang padat secara instan dalam hitungan detik di media sosial tanpa mengorbankan daya tarik artistik.",
    solution:
      "Menggabungkan sistem grid modern dengan tipografi display tebal yang berani, perpaduan kontras warna hangat, dan texturing halus untuk karakter visual yang khas.",
    process: [
      "Analisis tujuan komunikasi dan perumusan hierarki informasi utama.",
      "Eksplorasi pemilihan font display dan body text berdaya baca tinggi.",
      "Penyusunan tata letak grid dan alokasi ruang negatif (whitespace).",
      "Penyelarasan palet warna komersial dan ekspor file siap cetak maupun web.",
    ],
    technologies: ["Adobe Photoshop", "Adobe Illustrator", "Figma", "Sistem Tata Letak Tipografi"],
    gallery: [
      { url: "/images/kurio/design.webp", caption: "Koleksi poster dan identitas komersial" },
      { url: "/images/kurio/PORTO.webp", caption: "Potret kreator Kurio Studio" },
    ],
    outcome:
      "Meningkatkan engagement materi promosi klien dan memperkuat reputasi Kurio sebagai desainer visual yang mumpuni di ranah ilustrasi maupun desain grafis.",
    deliverables: [
      "Paket media sosial berbagai format",
      "Berkas siap cetak PDF dan TIFF (CMYK 300 DPI)",
      "Panduan gaya merek dan pilihan huruf",
    ],
    externalLinks: [
      { label: "Diskusikan kebutuhan desain grafis", url: "https://wa.me/6285646458409" },
    ],
  },
  {
    slug: "donyard",
    title: "Donyard: Produk Gaya Hidup Kreatif",
    subtitle: "Grafis pakaian dan ilustrasi vektor bergaya seni pop",
    category: "Produk Kreatif dan Seni Vektor",
    categoryTag: "MERCHANDISE",
    year: "2024",
    client: "Produk Kreatif Donyard",
    role: "Pengarah Seni dan Ilustrator Vektor",
    featured: false,
    coverImage: "/images/kurio/donyard.webp",
    overview:
      "Identitas visual dan konsep ilustrasi cetak untuk lini produk pakaian dan aksesori gaya hidup kreatif Donyard bergaya pop-art modern.",
    problem:
      "Menghasilkan grafis ilustratif yang tetap tajam dan hemat biaya produksi saat diaplikasikan pada teknik sablon manual (screen printing) dan bordir komputer.",
    solution:
      "Pengembangan ilustrasi berbasis garis tebal (bold vector lineart) dengan pemisahan warna solid terukur yang sangat ramah terhadap proses manufaktur tekstil.",
    process: [
      "Sketsa ide konsep gaya hidup anak muda perkotaan.",
      "Vektorisasi kurva bezier presisi dengan ketebalan garis terkontrol.",
      "Pemisahan kanal warna spot color untuk persiapan cetak sablon.",
      "Uji coba hasil cetak sampel kaos dan evaluasi ketahanan warna.",
    ],
    technologies: ["Adobe Illustrator", "Ibis Paint X", "Pemisahan Warna", "Produksi Pakaian"],
    gallery: [
      { url: "/images/kurio/donyard.webp", caption: "Pratinjau rangkaian grafis Donyard" },
      { url: "/images/kurio/grinbuds.webp", caption: "Rangkaian maskot pendamping" },
    ],
    outcome:
      "Koleksi produk kreatif sukses diproduksi dan mendapatkan respon positif dari konsumen berkat visual yang segar dan berkarakter kuat.",
    deliverables: [
      "Berkas utama produksi vektor (AI dan EPS)",
      "Pemisahan Warna Film Print Sheets",
      "Desain label pakaian dan label gantung",
    ],
    externalLinks: [
      { label: "Diskusikan desain produk", url: "https://wa.me/6285646458409" },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return PROJECTS_DATA.find((p) => p.slug === slug);
}
