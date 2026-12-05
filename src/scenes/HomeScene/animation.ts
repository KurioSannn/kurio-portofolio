import { SceneAnimationController } from "@/types/scene";
import { gsap, isReducedMotionPreferred, EASING, DURATION, exitScene } from "@/animation";

export const homeAnimation: SceneAnimationController = {
  enter: (el) => {
    if (!el || isReducedMotionPreferred()) return;
    const anchor = el.querySelector('[data-animate="hero-anchor"]');
    if (!anchor) return;
    gsap.fromTo(
      anchor,
      { opacity: 0.92, y: 10 },
      {
        opacity: 1,
        y: 0,
        duration: DURATION.fast,
        ease: EASING.cinematicOut,
        clearProps: "transform,opacity",
      }
    );
  },
  exit: (el) => {
    if (!el) return;
    exitScene(el, { type: "fade" });
  },
};
