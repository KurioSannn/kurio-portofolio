import { CREATOR_CONTACT, CV_PATH } from "@/data/creator";
import { PROJECTS_DATA } from "@/data/projects";
import { getProjectDestination } from "@/lib/projectLinks";
import type { SceneId } from "@/types/scene";

export interface AssistantAction {
  label: string;
  href?: string;
  scene?: SceneId;
}

export interface AssistantMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  actions?: AssistantAction[];
}

function projectAction(slug: string, name: string): AssistantAction {
  const destination = getProjectDestination(slug);
  return { label: `${destination.label}: ${name}`, href: destination.href };
}

const PROJECT_ALIASES: Record<string, string[]> = {
  "destiny-realms": ["destiny", "werdonia", "unmei no ryoiki"],
  "dear-tomorrow": ["dear tomorrow", "dear, tomorrow", "haru", "sumursembilan"],
  "kurio-studio": ["kurio studio toolkit", "kuriostudio", "toolkit", "konversi pdf"],
  "genbi-hub": ["genbi", "genbi-hub", "genbihub", "cms genbi", "cms-genbi", "compro genbi"],
  clara: ["clara", "kontrak", "exploraition"],
  "arcana-ptpn": ["arcana", "distribusi kebun"],
  "elibrary-lms": ["e-library", "elibrary", "perpustakaan digital", "lms"],
  silatara: ["silatara", "pencak silat", "mediapipe", "practice studio"],
  lingoland: ["lingoland", "speaking", "social plaza", "mini home"],
  "kurio-brain": ["kurio brain", "personal intelligence", "qwen", "local-first"],
  "nobnob-ai": ["nobnob", "nobnob ai", "umkm", "tiktok"],
  kurionime: ["kurionime", "taste blend", "katalog anime"],
  pacul: ["pacul", "daur ulang", "pengepul", "mobilenet"],
  nearasa: ["nearasa", "kuliner", "warung", "logicodix"],
  "fafa-perceptual": ["fafa", "chromatic", "ishihara", "perceptual"],
  "nusantara-itcas": ["nusantara", "it-cas", "itcas", "amikom", "lima tahun menjaga negeri", "gamesimulator"],
  takashi: ["takashi", "pengembara angin merah"],
  unmei: ["unmei", "cakrawala astral"],
  nusatales: ["nusatales", "cerita rakyat"],
  grinbuds: ["grinbuds", "disleksia", "maskot"],
  "commercial-design": ["desain visual", "desain grafis", "poster", "komersial"],
  donyard: ["donyard", "seni pop"],
};

export function buildAssistantReply(rawQuery: string): {
  text: string;
  actions: AssistantAction[];
} {
  const q = rawQuery.toLowerCase().trim();

  // 1. Match specific project case study first (including GitHub projects & aliases)
  for (const project of PROJECTS_DATA) {
    const slugTokens = project.slug.replace(/-/g, " ");
    const titlePrefix = project.title.toLowerCase().split(":")[0].trim();
    const matchTitlePrefix = titlePrefix !== "kurio" && q.includes(titlePrefix);
    const aliases = PROJECT_ALIASES[project.slug] ?? [];
    const matchAlias = aliases.some((alias) => q.includes(alias));

    if (q.includes(project.slug) || q.includes(slugTokens) || matchTitlePrefix || matchAlias) {
      return {
        text: `${project.title} (${project.year}) adalah proyek ${project.category.toLowerCase()}. ${project.overview}`,
        actions: [
          projectAction(project.slug, project.title.split(":")[0]),
          { label: "Jelajahi Semua Karya", scene: "works" },
        ],
      };
    }
  }

  // 2. Match GitHub / portfolio overview queries
  if (/(github|repositori|daftar proyek|proyek web|aplikasi web|proyek ai)/.test(q)) {
    return {
      text: `Portofolio Kurio mencakup ${PROJECTS_DATA.length} karya, termasuk CLARA, ARCANA, E-Library & LMS, GenBI-Hub, Kurio Studio, PACUL, Lingoland, NusaTales, dan gim Godot Dear, Tomorrow.`,
      actions: [
        { label: "Jelajahi Semua Karya", scene: "works" },
        projectAction("genbi-hub", "GenBI-Hub"),
        projectAction("silatara", "SILATARA"),
      ],
    };
  }

  // 3. Match tech stack queries
  if (/(stack|teknologi|alat|godot|react|next|three|python|laravel|supabase|figma|tailwind|javascript|typescript|php|postgres|postgresql|git|vite|vercel|canva|vscode)/.test(q)) {
    return {
      text: "Kurio memadukan rekayasa web, AI, gim, dan desain visual: Next.js, React 19, TypeScript, Tailwind CSS, Python, Laravel, Supabase, dan PostgreSQL untuk sistem web serta AI; Godot 4, GDScript, dan Three.js untuk gim dan dunia 3D; serta Figma, Ibis Paint X, Canva, Git, dan Vercel.",
      actions: [
        { label: "Lihat Profil & Stack", scene: "profile" },
        projectAction("kurio-studio", "Kurio Studio"),
      ],
    };
  }

  // 4. Match commission / contact / collaboration queries
  if (/(komisi|harga|pesan|kontak|whatsapp|email|surel|linkedin|instagram|hubungi|kolaborasi|\bwa\b|\bcv\b)/.test(q)) {
    const channels = CREATOR_CONTACT.map(({ label, value }) => `${label} ${value}`).join(", ");
    return {
      text: `Hubungi Kurio untuk kolaborasi web, AI, gim Godot, UI/UX, atau komisi ilustrasi melalui ${channels}.`,
      actions: [
        { label: "Buka Halaman Kontak", scene: "contact" },
        { label: "Buka CV", href: CV_PATH },
      ],
    };
  }

  // 5. Match creator profile / achievements queries
  if (/(profil|cleo|kurio|siapa|tentang|kreator|gsa|upn|informatika|robotics)/.test(q)) {
    return {
      text: "Cleo Firman Ferdinand (Kurio) adalah UI/UX Designer, Web Developer, Game Dev Godot 4, dan AI Engineer. Ia menempuh S-1 Informatika di UPN \"Veteran\" Jawa Timur sejak 2024, berdomisili di Surabaya, menerima beasiswa GenBI Bank Indonesia 2026, dan masuk GSA 2026.",
      actions: [
        { label: "Buka Profil Lengkap", scene: "profile" },
        { label: "Lihat Jejak Perjalanan", scene: "journey" },
      ],
    };
  }

  // 6. Match gallery / illustration queries
  if (/(galeri|ilustrasi|gambar|karakter|seni)/.test(q)) {
    return {
      text: "Galeri Kurio menyimpan 10 karya ilustrasi dan desain terkurasi termasuk Unmei, Takashi, Nusatales, Grinbuds, dan Donyard lengkap dengan tampilan layar penuh beresolusi tinggi.",
      actions: [
        { label: "Buka Galeri Ilustrasi", scene: "gallery" },
        projectAction("unmei", "Unmei"),
      ],
    };
  }

  // 7. Match timeline / experience queries
  if (/(perjalanan|pengalaman|riwayat|kuliah|gopaint|linimasa|mijiale|ptpn|robotika|prestasi)/.test(q)) {
    return {
      text: "Sejak 2026, Kurio bekerja sebagai IT Support Technician di PT Mijiale Sukses Indonesia, menjadi Kepala Departemen Media Kreatif Veteran Robotika, dan mengembangkan ARCANA serta E-Library & LMS sebagai Fullstack Developer Intern di BUMN PTPN I Regional 5. CLARA meraih Best Innovation Product ExplorAItion, PACUL juara 1 HMIF Tour X IT Days, dan NusaTales serta Lingoland lolos PMW & INBIS.",
      actions: [
        { label: "Buka Linimasa Perjalanan", scene: "journey" },
        { label: "Lihat Semua Karya", scene: "works" },
      ],
    };
  }

  return {
    text: "Kurio Studio menyatukan rekayasa web modern, AI, pengembangan gim Godot 4, UI/UX, dan ilustrasi orisinal. Kamu dapat bertanya tentang GenBI-Hub, SILATARA, Dear, Tomorrow, Kurio Studio, Destiny Realms, tech stack, atau ajakan kolaborasi.",
    actions: [
      { label: "Lihat Semua Karya", scene: "works" },
      projectAction("genbi-hub", "GenBI-Hub"),
      { label: "Hubungi Kurio", scene: "contact" },
    ],
  };
}
