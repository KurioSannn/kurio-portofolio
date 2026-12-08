export const THEME_MODES = ["light", "light-blue", "kosmik"] as const;
export type ThemeMode = (typeof THEME_MODES)[number];
export const DEFAULT_THEME: ThemeMode = "light-blue";
export const THEME_STORAGE_KEY = "kurio-theme-mode";
export const EXPERIENCE_STORAGE_KEY = "portfolio-ios-experience";

export function isThemeMode(value: unknown): value is ThemeMode {
  return THEME_MODES.some((mode) => mode === value);
}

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
    title: "Kurio Studio",
    subtitle: "Portofolio interaktif Cleo Firman Ferdinand dalam tampilan Liquid Glass Matahari, Biru, dan Kosmik.",
    accent: "blue",
  },
  profile: {
    id: "profile",
    label: "Profil",
    title: "Mengenal Kreator",
    subtitle: "Cleo Firman Ferdinand, UI/UX Designer, Web Developer, Godot 4 Game Dev, dan AI Engineer.",
    accent: "blue",
  },
  journey: {
    id: "journey",
    label: "Perjalanan",
    title: "Jejak Karya",
    subtitle: "Pendidikan, pengalaman kerja, dan pencapaian.",
    accent: "blue",
  },
  works: {
    id: "works",
    label: "Karya",
    title: "Dunia dan Karya",
    subtitle: "Aplikasi web, AI, gim Godot, dan ilustrasi Kurio Studio.",
    accent: "blue",
  },
  gallery: {
    id: "gallery",
    label: "Galeri",
    title: "Arsip Ilustrasi",
    subtitle: "Koleksi karya visual karakter, dunia fantasi, dan desain grafis komersial.",
    accent: "blue",
  },
  contact: {
    id: "contact",
    label: "Kontak",
    title: "Kirim Pesan ke Kurio",
    subtitle: "Saluran langsung untuk komisi ilustrasi, pengembangan gim, dan kolaborasi visual.",
    accent: "blue",
  },
};
