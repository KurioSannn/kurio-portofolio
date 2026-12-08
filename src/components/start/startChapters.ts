import type { SceneId } from "@/types/scene";

interface StartChapter {
  id: SceneId | "finish";
  title: string;
  text?: string;
}

export const START_CHAPTERS = [
  {
    id: "home", title: "Kurio Studio",
    text: "Portofolio Cleo Firman Ferdinand untuk pengembangan gim, web, dan AI, serta desain dan ilustrasi.",
  },
  {
    id: "profile", title: "Cleo Firman Ferdinand",
    text: "Pengembang gim Godot, web, dan AI, serta desainer dan ilustrator. Lihat kemampuan, teknologi yang saya pakai, dan CV saya.",
  },
  {
    id: "journey", title: "Jejak perjalanan",
    text: "Pendidikan, pengalaman kerja, kegiatan organisasi, dan pencapaian saya, beserta karya yang lahir di setiap tahap.",
  },
  {
    id: "works", title: "Karya pilihan",
    text: "Jelajahi aplikasi web, sistem AI, dan gim seperti Dear, Tomorrow. Temukan tautan untuk mencoba karya atau melihat repositorinya jika tersedia.",
  },
  {
    id: "gallery", title: "Arsip ilustrasi",
    text: "Koleksi ilustrasi karakter, dunia fantasi, maskot, dan desain komersial.",
  },
  {
    id: "contact", title: "Komisi dan kolaborasi",
    text: "Untuk komisi ilustrasi, pengembangan gim, atau kolaborasi lain, mari bicarakan proyek Anda.",
  },
  { id: "finish", title: "Jelajahi portofolio" },
] satisfies readonly StartChapter[];

export const LAST_CHAPTER = START_CHAPTERS.length - 1;
