import { SceneAnimationController } from "@/types/scene";
import { gsap, isReducedMotionPreferred, EASING, DURATION, exitScene } from "@/animation";

export const homeAnimation: SceneAnimationController = {
  enter: (el) => {
    if (!el || isReducedMotionPreferred()) return;
    const cards = el.querySelectorAll('[data-animate="bento"]');
    if (!cards.length) return;
    gsap.fromTo(
      cards,
      { opacity: 0, y: 18, scale: 0.985 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: DURATION.normal,
        stagger: 0.07,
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
