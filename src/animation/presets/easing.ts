/**
 * Centralized GSAP Easing & Timing Presets
 * Aligned with system.md §6 and design.md §69.
 */

export const EASING = {
  cinematicOut: "power3.out",
  cinematicIn: "power3.in",
  cinematicInOut: "power2.inOut",
  expoOut: "expo.out",
  smooth: "power1.out",
  elastic: "elastic.out(1, 0.75)",
} as const;

export const DURATION = {
  instant: 0.01,
  fast: 0.25,
  normal: 0.5,
  slow: 0.8,
  cinematic: 1.4,
  sceneIntro: 2.2,
} as const;
