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
    subtitle: "An original fantasy game world built in Godot",
    category: "Game Development",
    categoryTag: "GAME",
    year: "2026",
    client: "Personal Project",
    role: "Creator & Game Developer",
    featured: true,
    coverImage: "/images/portfolio/destiny-realms-menu.png",
    overview:
      "Destiny Realms adalah game fantasi orisinal yang sedang dikembangkan dengan Godot. Prototipenya memadukan cerita, eksplorasi dunia Werdonia, karakter, dan pertarungan dalam satu dunia yang terus dibangun.",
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
    technologies: ["Godot 4", "GDScript", "Game Design", "World Building"],
    gallery: [
      { url: "/images/portfolio/destiny-realms-menu.png", caption: "Destiny Realms — main menu" },
      { url: "/images/portfolio/destiny-realms-werdonia.png", caption: "Werdonia Outskirts — in-game exploration" },
    ],
    outcome: "Prototipe aktif dengan area Werdonia, alur cerita, dan sistem bermain yang terus dikembangkan.",
    deliverables: ["Playable Godot prototype", "Original world and character design", "Exploration and battle scenes"],
  },
  {
    slug: "takashi",
    title: "Takashi: The Crimson Wind Wanderer",
    subtitle: "Original Anime Character Design & High-Energy Key Visual",
    category: "Character Illustration",
    categoryTag: "ILLUSTRATION",
    year: "2024",
    client: "Original Creation / Kurio Studio",
    role: "Lead Illustrator & Character Designer",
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
    technologies: ["Ibis Paint X", "Clip Studio Paint", "Adobe Photoshop", "Color Harmony Theory"],
    gallery: [
      { url: "/images/kurio/takashi.webp", caption: "Takashi • Full Character Key Visual" },
      { url: "/images/kurio/PORTO.webp", caption: "Kurio Master Showcase Banner" },
    ],
    outcome:
      "Menjadi salah satu karya visual terpopuler di galeri Kurio dengan ratusan apresiasi di media sosial dan menjadi standar mutu utama untuk layanan komisi karakter anime di Kurio Studio.",
    deliverables: [
      "High-Resolution Character Splash Art (4K PNG)",
      "Transparent Lineart & Character Cutout Assets",
      "Layered PSD Source File for Production",
    ],
    externalLinks: [
      { label: "View on Instagram @kurio_sannn", url: "https://www.instagram.com/kurio_sannn?igsh=bjh5c2Z0NGV0bzRs" },
      { label: "Commission Direct via WhatsApp", url: "https://wa.me/6285646458409" },
    ],
  },
  {
    slug: "unmei",
    title: "Unmei: Destiny Across the Astral Horizon",
    subtitle: "Cinematic Full-Bleed Climax Illustration & Celestial Environment",
    category: "Full Illustration Masterpiece",
    categoryTag: "MASTERPIECE",
    year: "2024",
    client: "Curated Showcase / Commission Benchmark",
    role: "Concept Artist & Environment Illustrator",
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
    technologies: ["Ibis Paint X", "Adobe Photoshop", "Cinematic Lighting", "Atmospheric Layering"],
    gallery: [
      { url: "/images/kurio/unmei.webp", caption: "Unmei • Full Celestial Illustration Masterpiece" },
      { url: "/images/kurio/kurioSannn.webp", caption: "Kurio Creator Avatar Inscription" },
    ],
    outcome:
      "Diakui sebagai karya 'Grand Masterpiece' portofolio Kurio Studio, mendongkrak minat klien internasional untuk memesan karya berlatar belakang kompleks dan sinematik.",
    deliverables: [
      "Ultra High-Res Poster Print Master (6000x4000px)",
      "Digital Desktop & Mobile Wallpaper Adaptations",
      "Color Grade Exploration Process Sheet",
    ],
    externalLinks: [
      { label: "Discuss Similar Commission", url: "https://wa.me/6285646458409" },
    ],
  },
  {
    slug: "nusatales",
    title: "Nusatales: Folklore Visual Story World",
    subtitle: "Indonesian Cultural Heritage Reimagined in Modern Anime Aesthetic",
    category: "Visual Novel & Story Art",
    categoryTag: "STORYTELLING",
    year: "2023",
    client: "Nusatales Cultural Collective",
    role: "Lead Concept Artist & Background Designer",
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
    technologies: ["Ibis Paint X", "Figma", "Digital Painting", "Cultural Visual Research"],
    gallery: [
      { url: "/images/kurio/nusatales.webp", caption: "Nusatales • Main Key Visual Scene" },
      { url: "/images/kurio/takashi.webp", caption: "Stylized Character Comparison" },
    ],
    outcome:
      "Menghasilkan aset visual cerita yang lengkap dan diapresiasi di lingkungan komunitas akademik serta pameran karya digital indie.",
    deliverables: [
      "Character Model Sheets & Expression Packs",
      "Environmental Background Assets (1920x1080px)",
      "Key Visual Promotion Posters",
    ],
    externalLinks: [
      { label: "Inquire Project Collaboration", url: "https://wa.me/6285646458409" },
    ],
  },
  {
    slug: "grinbuds",
    title: "Grinbuds: Mascot & Brand Ecosystem",
    subtitle: "Playful Character Mascot Identity & Merchandise Package Design",
    category: "Branding & Mascot Design",
    categoryTag: "BRANDING",
    year: "2023",
    client: "Grinbuds Lifestyle Brand",
    role: "Character Designer & Brand Specialist",
    featured: false,
    coverImage: "/images/kurio/grinbuds.webp",
    overview:
      "Perancangan maskot dan identitas visual untuk Grinbuds, menghadirkan karakter menggemaskan yang fleksibel untuk berbagai format produk merchandise fisik dan aset digital.",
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
    technologies: ["Ibis Paint X", "Adobe Illustrator", "Photoshop", "Merchandise Mockups"],
    gallery: [
      { url: "/images/kurio/grinbuds.webp", caption: "Grinbuds • Mascot Concept & Sheet" },
      { url: "/images/kurio/donyard.webp", caption: "Merchandise Ecosystem Visual" },
    ],
    outcome:
      "Karakter maskot sukses diproduksi ke dalam lini merchandise dan berhasil meningkatkan penjualan serta brand awareness di komunitas muda.",
    deliverables: [
      "Vector Mascot Master Files (.AI & .SVG)",
      "Character Expression Matrix (12 Pose Emosi)",
      "Merchandise Production Guidelines",
    ],
    externalLinks: [
      { label: "Request Mascot Branding", url: "https://wa.me/6285646458409" },
    ],
  },
  {
    slug: "commercial-design",
    title: "Kurio Commercial Visual & Branding Portfolio",
    subtitle: "High-Impact Promotional Graphics, Event Posters & Typography Systems",
    category: "Graphic Design & Typography",
    categoryTag: "GRAPHIC DESIGN",
    year: "2023 — 2024",
    client: "Various Commercial & Event Clients",
    role: "Lead Graphic Designer",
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
    technologies: ["Adobe Photoshop", "Adobe Illustrator", "Figma", "Typography Layout Systems"],
    gallery: [
      { url: "/images/kurio/design.webp", caption: "Commercial Poster & Identity Portfolio" },
      { url: "/images/kurio/PORTO.webp", caption: "Branding Showcase Grid" },
    ],
    outcome:
      "Meningkatkan engagement materi promosi klien dan memperkuat reputasi Kurio sebagai desainer visual yang mumpuni di ranah ilustrasi maupun desain grafis.",
    deliverables: [
      "Multi-Format Social Media Kits (Feed, Story, Banner)",
      "High-Resolution Print-Ready PDF/TIFF (CMYK 300DPI)",
      "Brand Style Guide & Font Selection Records",
    ],
    externalLinks: [
      { label: "Order Graphic Design Services", url: "https://wa.me/6285646458409" },
    ],
  },
  {
    slug: "donyard",
    title: "Donyard: Creative Lifestyle Merchandise",
    subtitle: "Illustrative Apparel Graphics & Pop-Art Vector Merchandising",
    category: "Merchandise & Vector Art",
    categoryTag: "MERCHANDISE",
    year: "2024",
    client: "Donyard Creative Goods",
    role: "Art Director & Vector Illustrator",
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
    technologies: ["Adobe Illustrator", "Ibis Paint X", "Color Separation", "Apparel Production"],
    gallery: [
      { url: "/images/kurio/donyard.webp", caption: "Donyard Graphic Line Preview" },
      { url: "/images/kurio/grinbuds.webp", caption: "Complementary Mascot Series" },
    ],
    outcome:
      "Koleksi merchandise sukses diproduksi dan mendapatkan respon positif dari konsumen berkat visual yang segar dan berkarakter kuat.",
    deliverables: [
      "Vector Production Master Files (.AI & .EPS)",
      "Color Separation Film Print Sheets",
      "Apparel Label & Hangtag Artwork",
    ],
    externalLinks: [
      { label: "Inquire Merchandise Design", url: "https://wa.me/6285646458409" },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return PROJECTS_DATA.find((p) => p.slug === slug);
}
