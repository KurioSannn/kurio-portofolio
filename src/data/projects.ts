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
    subtitle: "Dunia fantasi orisinal yang dibangun dengan Godot",
    category: "Pengembangan Gim",
    categoryTag: "GAME",
    year: "2026",
    client: "Proyek Pribadi",
    role: "Kreator dan Pengembang Gim",
    featured: true,
    coverImage: "/images/portfolio/destiny-realms-menu.png",
    overview:
      "Destiny Realms adalah gim fantasi orisinal yang sedang dikembangkan dengan Godot. Prototipenya memadukan cerita, eksplorasi dunia Werdonia, karakter, dan pertarungan dalam satu dunia yang terus dibangun.",
    problem:
      "Membangun dunia fantasi yang memiliki identitas visual dan alur bermain yang jelas, sambil menyatukan narasi, area eksplorasi, antarmuka, dan sistem pertarungan.",
    solution:
      "Mengembangkan prototipe di Godot dengan scene terpisah untuk cerita, eksplorasi, dan pertarungan. Werdonia menjadi salah satu lokasi yang memperlihatkan arah visual dunianya.",
    process: [
      "Merancang dunia, karakter, dan alur prolog.",
      "Membangun scene serta interaksi di Godot.",
      "Mengembangkan antarmuka eksplorasi dan pertarungan.",
      "Menguji tampilan dan alur bermain melalui capture dan regresi.",
    ],
    technologies: ["Godot 4", "GDScript", "Perancangan Gim", "Pembangunan Dunia"],
    gallery: [
      { url: "/images/portfolio/destiny-realms-menu.png", caption: "Destiny Realms, layar utama" },
      { url: "/images/portfolio/destiny-realms-werdonia.png", caption: "Pinggiran Werdonia, eksplorasi gim" },
    ],
    outcome: "Prototipe aktif dengan area Werdonia, alur cerita, dan sistem bermain yang terus dikembangkan.",
    deliverables: ["Prototipe Godot yang dapat dimainkan", "Desain dunia dan karakter orisinal", "Adegan eksplorasi dan pertarungan"],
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
    title: "Nusatales: Dunia Cerita Nusantara",
    subtitle: "Warisan budaya Indonesia dalam ilustrasi anime modern",
    category: "Cerita dan Narasi Visual",
    categoryTag: "STORYTELLING",
    year: "2023",
    client: "Kolektif Budaya Nusatales",
    role: "Perancang Konsep Utama dan Ilustrator Latar",
    featured: true,
    coverImage: "/images/kurio/nusatales.webp",
    overview:
      "Proyek eksplorasi narasi visual budaya nusantara yang dikemas dalam medium visual novel dan ilustrasi bergaya anime kontemporer, menghadirkan kisah legenda dengan napas visual modern.",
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
      "Menghasilkan aset visual cerita yang lengkap dan diapresiasi di lingkungan komunitas akademik serta pameran karya digital indie.",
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
    title: "Grinbuds: Maskot dan Identitas Merek",
    subtitle: "Maskot yang ceria untuk identitas merek dan kemasan produk",
    category: "Merek dan Maskot",
    categoryTag: "BRANDING",
    year: "2023",
    client: "Merek Gaya Hidup Grinbuds",
    role: "Perancang Karakter dan Identitas Merek",
    featured: false,
    coverImage: "/images/kurio/grinbuds.webp",
    overview:
      "Perancangan maskot dan identitas visual untuk Grinbuds, menghadirkan karakter menggemaskan yang fleksibel untuk berbagai format produk produk kreatif fisik dan aset digital.",
    problem:
      "Maskot harus memiliki daya tarik visual universal, ekspresi emosional yang ramah, serta mudah diaplikasikan pada permukaan melengkung seperti cangkir, stiker, dan gantungan kunci.",
    solution:
      "Membangun siluet bentuk kurva bulat organik yang bersih, skema palet warna ceria kontras tinggi, dan lembar panduan ekspresi karakter yang komprehensif.",
    process: [
      "Eksplorasi puluhan sketsa thumbnail bentuk dasar maskot.",
      "Uji coba warna dan kontras pada berbagai latar belakang warna terang dan gelap.",
      "Penyusunan lembar model maskot (tampak depan, samping, dan belakang).",
      "Pembuatan mockup produk stiker, enamel pin, dan apparel.",
    ],
    technologies: ["Ibis Paint X", "Adobe Illustrator", "Photoshop", "Purwarupa Produk"],
    gallery: [
      { url: "/images/kurio/grinbuds.webp", caption: "Grinbuds, konsep dan lembar maskot" },
      { url: "/images/kurio/donyard.webp", caption: "Rangkaian visual produk" },
    ],
    outcome:
      "Karakter maskot sukses diproduksi ke dalam lini produk kreatif dan berhasil meningkatkan penjualan serta pengenalan merek di komunitas muda.",
    deliverables: [
      "Berkas utama maskot vektor (AI dan SVG)",
      "Lembar ekspresi karakter (12 pose emosi)",
      "Panduan produksi produk kreatif",
    ],
    externalLinks: [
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
