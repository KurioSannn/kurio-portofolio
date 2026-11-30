import { gsap, isReducedMotionPreferred } from "../utilities/gsap";
import { EASING, DURATION } from "../presets/easing";
import { SceneId } from "@/types/scene";

export type TransitionType = "fade" | "directional" | "paper";
export type TransitionDirection = "forward" | "backward";

export interface TransitionOptions {
  onComplete?: () => void;
  direction?: TransitionDirection;
  type?: TransitionType;
}

const SCENE_ORDER: Record<SceneId, number> = {
  home: 0,
  profile: 1,
  journey: 2,
  works: 3,
  gallery: 4,
  contact: 5,
};

/**
 * Calculates transition direction based on scene sequence index.
 */
export function getSceneTransitionDirection(
  from: SceneId,
  to: SceneId
): TransitionDirection {
  return (SCENE_ORDER[to] ?? 0) >= (SCENE_ORDER[from] ?? 0) ? "forward" : "backward";
}

/**
 * Standard scene entrance animation using GSAP.
 * Supports: Directional Reveal, Soft Fade, and Paper Reveal.
 */
export function enterScene(
  element: HTMLElement | null,
  options: TransitionOptions = {}
): gsap.core.Tween | null {
  if (!element) return null;

  if (isReducedMotionPreferred()) {
    gsap.set(element, { opacity: 1, x: 0, y: 0, clipPath: "none", clearProps: "all" });
    options.onComplete?.();
    return null;
  }

  const { direction = "forward", type = "directional" } = options;

  if (type === "paper") {
    // Paper / Scroll Unfold Reveal using clip-path
    return gsap.fromTo(
      element,
      {
        clipPath:
          direction === "forward"
            ? "polygon(0 0, 0 0, 0 100%, 0 100%)"
            : "polygon(100% 0, 100% 0, 100% 100%, 100% 100%)",
        opacity: 0.85,
      },
      {
        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        opacity: 1,
        duration: DURATION.normal,
        ease: EASING.cinematicOut,
        onComplete: () => {
          gsap.set(element, { clearProps: "clipPath" });
          options.onComplete?.();
        },
      }
    );
  }

  if (type === "fade") {
    // Soft Fade with subtle optical scale
    return gsap.fromTo(
      element,
      { opacity: 0, scale: 0.985 },
      {
        opacity: 1,
        scale: 1,
        duration: DURATION.normal,
        ease: EASING.cinematicOut,
        onComplete: () => {
          gsap.set(element, { clearProps: "scale,opacity" });
          options.onComplete?.();
        },
      }
    );
  }

  // Directional Reveal (Genshin horizontal stage glide)
  const xOffset = direction === "forward" ? 36 : -36;

  return gsap.fromTo(
    element,
    { opacity: 0, x: xOffset },
    {
      opacity: 1,
      x: 0,
      duration: DURATION.normal,
      ease: EASING.cinematicOut,
      onComplete: () => {
        gsap.set(element, { clearProps: "transform,opacity" });
        options.onComplete?.();
      },
    }
  );
}

/**
 * Standard scene exit animation using GSAP.
 */
export function exitScene(
  element: HTMLElement | null,
  options: TransitionOptions = {}
): gsap.core.Tween | null {
  if (!element) return null;

  if (isReducedMotionPreferred()) {
    gsap.set(element, { opacity: 0 });
    options.onComplete?.();
    return null;
  }

  const { direction = "forward", type = "directional" } = options;

  if (type === "paper") {
    return gsap.to(element, {
      opacity: 0,
      duration: DURATION.fast,
      ease: EASING.cinematicIn,
      onComplete: options.onComplete,
    });
  }

  if (type === "fade") {
    return gsap.to(element, {
      opacity: 0,
      scale: 0.985,
      duration: DURATION.fast,
      ease: EASING.cinematicIn,
      onComplete: options.onComplete,
    });
  }

  // Directional Exit
  const xOffset = direction === "forward" ? -36 : 36;

  return gsap.to(element, {
    opacity: 0,
    x: xOffset,
    duration: DURATION.fast,
    ease: EASING.cinematicIn,
    onComplete: options.onComplete,
  });
}

export interface ExecuteTransitionParams {
  element: HTMLElement | null;
  fromScene: SceneId;
  toScene: SceneId;
  type?: TransitionType;
  onSwap: () => void;
  onComplete?: () => void;
}

/**
 * Coordinated scene transition pipeline:
 * 1. Checks reduced-motion
 * 2. Runs exit animation
 * 3. Swaps active scene content
 * 4. Runs enter animation
 * 5. Notifies completion
 */
export function executeSceneTransition({
  element,
  fromScene,
  toScene,
  type = "directional",
  onSwap,
  onComplete,
}: ExecuteTransitionParams): void {
  if (!element || isReducedMotionPreferred()) {
    onSwap();
    if (element) {
      gsap.set(element, { opacity: 1, x: 0, y: 0, scale: 1, clipPath: "none", clearProps: "all" });
    }
    onComplete?.();
    return;
  }

  const direction = getSceneTransitionDirection(fromScene, toScene);

  exitScene(element, {
    direction,
    type,
    onComplete: () => {
      onSwap();
      // Ensure DOM has settled before running entrance animation
      requestAnimationFrame(() => {
        enterScene(element, {
          direction,
          type,
          onComplete,
        });
      });
    },
  });
}
