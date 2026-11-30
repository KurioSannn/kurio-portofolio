import { SceneAnimationController } from "@/types/scene";
import { isReducedMotionPreferred } from "@/animation";

export const contactAnimation: SceneAnimationController = {
  enter: async (el) => {
    if (!el) return;
    if (isReducedMotionPreferred()) {
      el.style.opacity = "1";
      el.style.transform = "none";
      el.style.transition = "none";
      return;
    }
    el.style.opacity = "0";
    el.style.transform = "scale(0.97)";
    el.style.transition = "opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
    requestAnimationFrame(() => {
      el.style.opacity = "1";
      el.style.transform = "scale(1)";
    });
  },
  exit: async (el) => {
    if (!el) return;
    if (isReducedMotionPreferred()) return;
    el.style.opacity = "0";
    el.style.transform = "scale(0.97)";
    el.style.transition = "opacity 0.4s ease-out, transform 0.4s ease-out";
  },
};
