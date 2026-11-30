import type { SceneId } from "@/types/scene";
import type { WorldMapId, WorldProgress } from "@/stores/useExperienceStore";

export type StoryChoice = "kurio" | "route";

export const WORLD_STORY: Record<WorldMapId, {
  title: string;
  intro: string;
  kurio: string;
  route: string;
}> = {
  meadow: {
    title: "Awal perjalanan Kurio",
    intro: "Kita mulai dari tempat Kurio memperkenalkan dirinya. Pilih cerita yang ingin kamu dengar.",
    kurio: "Kurio adalah sosok yang lahir dari cara Cleo bercerita lewat gambar dan dunia permainan. Rumahnya menyimpan profil, sedangkan Balai Jejak menyimpan perjalanan di balik karya.",
    route: "Rumah Kurio ada di timur, Balai Jejak di barat. Gerbang di sisi timur membawa kita ke Lembah Karya. Semua isi portofolio juga bisa dibuka lewat Jurnal [J].",
  },
  archiveValley: {
    title: "Jejak yang menjadi karya",
    intro: "Di lembah ini, ide Kurio berubah menjadi proyek yang bisa kamu telusuri.",
    kurio: "Arsip Karya mencatat proyek permainan dan visual yang ia bangun. Setiap catatan menjelaskan tujuan, proses, dan hasil yang tersedia di portofolio.",
    route: "Masuk Arsip Karya di bagian utara. Gerbang barat kembali ke Padang Awal; gerbang timur membawa kita ke Taman Galeri.",
  },
  galleryGarden: {
    title: "Cerita di balik gambar",
    intro: "Taman ini menunjukkan sisi visual Kurio. Karya di bingkai bisa dilihat satu per satu.",
    kurio: "Kurio memakai karakter, warna, dan suasana untuk menyampaikan cerita. Paviliun Galeri menyimpan koleksi lengkap, sementara bingkai di taman menyorot beberapa karya.",
    route: "Dekati bingkai atau masuk Paviliun Galeri. Gerbang di jalur utara menuju Bukit Pesan; gerbang selatan kembali ke Lembah Karya.",
  },
  messageHill: {
    title: "Pesan di ujung perjalanan",
    intro: "Kita sudah sampai di bukit terakhir. Ada satu tempat untuk membuka percakapan baru dengan Kurio.",
    kurio: "Perjalanan ini menghubungkan siapa Kurio, pengalaman yang membentuknya, proyek yang dibangun, dan gambar yang ia buat. Kisah berikutnya bisa dimulai dari pesanmu.",
    route: "Observatorium di utara menyimpan kanal kontak dan formulir pertanyaan. Gerbang barat mengantar kita kembali ke Taman Galeri.",
  },
};

export const JOURNAL_AREAS: readonly {
  id: WorldMapId;
  chapter: string;
  description: string;
  links: readonly { scene: SceneId; label: string }[];
}[] = [
  { id: "meadow", chapter: "01 · Padang Awal", description: "Kenali Kurio dan perjalanan yang membawanya ke sini.",
    links: [{ scene: "profile", label: "Profil" }, { scene: "journey", label: "Pengalaman" }] },
  { id: "archiveValley", chapter: "02 · Lembah Karya", description: "Telusuri proyek dan proses penciptaannya.",
    links: [{ scene: "works", label: "Proyek" }] },
  { id: "galleryGarden", chapter: "03 · Taman Galeri", description: "Lihat karya visual dan tiga bingkai pilihan.",
    links: [{ scene: "gallery", label: "Galeri" }] },
  { id: "messageHill", chapter: "04 · Bukit Pesan", description: "Tinggalkan pesan dan dengar penutup dari Luma.",
    links: [{ scene: "contact", label: "Kontak" }] },
];

export function getAreaObjectives(progress: WorldProgress, mapId: WorldMapId) {
  const visited = progress.visitedLocations;
  switch (mapId) {
    case "meadow": return [
      { label: "Bicara dengan Luma", done: progress.lumaMet },
      { label: "Masuk Rumah Kurio", done: visited.house },
      { label: "Kunjungi Balai Jejak", done: visited.journey },
    ];
    case "archiveValley": return [{ label: "Buka Arsip Karya", done: visited.archive }];
    case "galleryGarden": return [
      { label: "Masuk Paviliun Galeri", done: visited.gallery },
      { label: "Lihat tiga bingkai karya", done: Object.values(progress.viewedArtworks).filter(Boolean).length === 3 },
    ];
    case "messageHill": return [
      { label: "Masuk Observatorium Pesan", done: visited.contact },
      { label: "Dengar pesan akhir Luma", done: progress.lumaFarewellHeard },
    ];
  }
}

export function getJourneyProgress(progress: WorldProgress) {
  const objectives = JOURNAL_AREAS.flatMap((area) => getAreaObjectives(progress, area.id));
  return { completed: objectives.filter((objective) => objective.done).length, total: objectives.length };
}
