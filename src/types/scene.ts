export type SceneId =
  | "home"
  | "profile"
  | "journey"
  | "works"
  | "gallery"
  | "contact";

export type SceneStatus = "loading" | "ready" | "active" | "transitioning";

export interface SceneMeta {
  id: SceneId;
  label: string;
  chapter: string;
  title: string;
  subtitle: string;
  accent: "blue";
}

export interface SceneProps {
  status: SceneStatus;
  isActive: boolean;
  onNavigate?: (scene: SceneId) => void;
}

export interface SceneAnimationController {
  enter: (element: HTMLElement | null) => Promise<void> | void;
  exit: (element: HTMLElement | null) => Promise<void> | void;
}

export const SCENE_METADATA: Record<SceneId, SceneMeta> = {
  home: {
    id: "home",
    label: "Beranda",
    chapter: "Kurio Studio",
    title: "Kurio Studio",
    subtitle: "Portofolio interaktif Cleo Firman Ferdinand dalam estetika Dark Apple Liquid Glass.",
    accent: "blue",
  },
  profile: {
    id: "profile",
    label: "Profil",
    chapter: "01 Profil Kreator",
    title: "Mengenal Kreator",
    subtitle: "Cleo Firman Ferdinand, pengembang gim dan ilustrator di balik Kurio Studio.",
    accent: "blue",
  },
  journey: {
    id: "journey",
    label: "Perjalanan",
    chapter: "02 Pengalaman",
    title: "Jejak Karya",
    subtitle: "Lintasan perkembangan dari komunitas seni digital hingga studio independen.",
    accent: "blue",
  },
  works: {
    id: "works",
    label: "Karya",
    chapter: "03 Karya Pilihan",
    title: "Dunia dan Karya",
    subtitle: "Gim Godot, ilustrasi karakter utama, serta perancangan identitas merek.",
    accent: "blue",
  },
  gallery: {
    id: "gallery",
    label: "Galeri",
    chapter: "04 Galeri Ilustrasi",
    title: "Arsip Ilustrasi",
    subtitle: "Koleksi karya visual karakter, dunia fantasi, dan desain grafis komersial.",
    accent: "blue",
  },
  contact: {
    id: "contact",
    label: "Kontak",
    chapter: "05 Hubungi Kurio",
    title: "Kirim Pesan ke Kurio",
    subtitle: "Saluran langsung untuk komisi ilustrasi, pengembangan gim, dan kolaborasi visual.",
    accent: "blue",
  },
};
