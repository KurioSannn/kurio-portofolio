/**
 * SCENE SYSTEM TYPES & LIFECYCLE MODEL
 * Aligned with system.md §13 and task.md Task 05.
 */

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
  accent: "gold" | "teal" | "amber" | "violet" | "blue";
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
    label: "Prologue",
    chapter: "CHAPTER I • PROLOGUE",
    title: "Voyage Across the 2D Horizon",
    subtitle: "An interactive personal chronicle handcrafted with layered 2D perspective and game-event microsite aesthetics.",
    accent: "gold",
  },
  profile: {
    id: "profile",
    label: "Profile",
    chapter: "CHAPTER II • CHARACTER RECORD",
    title: "The Artisan's Dossier",
    subtitle: "A character archive presenting professional identity, core specialties, and capabilities.",
    accent: "gold",
  },
  journey: {
    id: "journey",
    label: "Journey",
    chapter: "CHAPTER III • EXPEDITION ROUTE",
    title: "Chronicles of Experience",
    subtitle: "A progressive path charting milestones, education, and career adventures.",
    accent: "teal",
  },
  works: {
    id: "works",
    label: "Works",
    chapter: "CHAPTER IV • ARCHIVE VAULT",
    title: "Artifacts of Creation",
    subtitle: "Curated collection of featured software, game microsites, and engineering systems.",
    accent: "amber",
  },
  gallery: {
    id: "gallery",
    label: "Gallery",
    chapter: "CHAPTER V • VISUAL CODEX",
    title: "Illustrated Realms",
    subtitle: "A digital gallery showcasing artwork, environment designs, and visual experiments.",
    accent: "violet",
  },
  contact: {
    id: "contact",
    label: "Contact",
    chapter: "CHAPTER VI • CELESTIAL COMMUNION",
    title: "Send Word to the Stars",
    subtitle: "Open channels for correspondence, collaborations, and new expeditions.",
    accent: "blue",
  },
};
