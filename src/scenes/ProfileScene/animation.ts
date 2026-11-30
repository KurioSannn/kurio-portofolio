import { gsap, isReducedMotionPreferred } from "@/animation";
import { SceneAnimationController } from "@/types/scene";

export const profileAnimation: SceneAnimationController = {
  enter: (el) => {
    if (!el) return;
    if (isReducedMotionPreferred()) {
      gsap.set(el, { opacity: 1, clearProps: "all" });
      return;
    }

    const cards = el.querySelectorAll("[data-animate='profile-card']");
    gsap.fromTo(
      cards,
      { opacity: 0, y: 24, scale: 0.98 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
      }
    );
  },
  exit: (el) => {
    if (!el) return;
    if (isReducedMotionPreferred()) {
      gsap.set(el, { opacity: 0 });
      return;
    }
    gsap.to(el, { opacity: 0, y: -16, duration: 0.3, ease: "power2.in" });
  },
};
