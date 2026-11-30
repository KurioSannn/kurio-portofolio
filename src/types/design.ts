/**
 * Strictly typed definitions for Design System Tokens
 * Aligned with design.md and system.md specifications.
 */

export type SceneId =
  | "home"
  | "profile"
  | "journey"
  | "works"
  | "gallery"
  | "contact";

export type SceneLayerId =
  | "farBackground"
  | "environment"
  | "midground"
  | "subject"
  | "sceneUI"
  | "foreground"
  | "atmosphere";

export type AccentTheme =
  | "gold"      // Profile / Brand primary
  | "teal"      // Journey
  | "amber"     // Works
  | "violet"    // Gallery
  | "blue";     // Contact

export interface ColorPalette {
  inkNavy: string;
  midnightBlue: string;
  deepSlate: string;
  ivory: string;
  warmPaper: string;
  softGold: string;
  antiqueGold: string;
  mutedSilver: string;
}

export const Z_INDEX = {
  background: 0,
  environment: 10,
  subject: 20,
  foreground: 30,
  sceneUI: 40,
  navigation: 50,
  overlay: 60,
  modal: 70,
  debug: 100,
} as const;

export type ZIndexKey = keyof typeof Z_INDEX;

export const MOTION_DURATIONS = {
  button: 0.2,
  card: 0.32,
  panel: 0.5,
  sceneElement: 0.8,
  scene: 1.4,
} as const;

export const PARALLAX_FACTORS = {
  far: 2,
  mid: 5,
  subject: 7,
  foreground: 12,
} as const;
