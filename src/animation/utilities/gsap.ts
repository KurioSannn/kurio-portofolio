import gsap from "gsap";
import { useExperienceStore } from "@/stores/useExperienceStore";

export { gsap };

/**
 * Checks if the user has requested reduced motion in their OS/browser.
 */
export function isReducedMotionPreferred(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    useExperienceStore.getState().reducedMotion;
}

/**
 * Scoped GSAP context wrapper to ensure clean garbage collection
 * and prevent memory leaks or ghost animations in React.
 */
export function createScopedTimeline(
  scope: HTMLElement | React.RefObject<HTMLElement | null>,
  callback: (ctx: gsap.Context) => gsap.core.Timeline | void
): gsap.Context {
  const targetScope = scope && "current" in scope ? scope.current : scope;
  const ctx = gsap.context(() => {
    callback(ctx);
  }, targetScope || undefined);

  return ctx;
}
