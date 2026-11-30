import { gsap, isReducedMotionPreferred } from "@/animation";
import { SceneAnimationController } from "@/types/scene";

export const galleryAnimation: SceneAnimationController = {
  enter: (el) => {
    if (!el) return;
    if (isReducedMotionPreferred()) {
      gsap.set(el, { opacity: 1, clearProps: "all" });
      return;
    }

    const cards = el.querySelectorAll("[data-animate='gallery-item']");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 24, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.06,
        ease: "power2.out",
      }
    );
  },
  exit: (el) => {
    if (!el) return;
    if (isReducedMotionPreferred()) return;
    gsap.to(el, { opacity: 0, y: -16, duration: 0.3, ease: "power2.in" });
  },
};
