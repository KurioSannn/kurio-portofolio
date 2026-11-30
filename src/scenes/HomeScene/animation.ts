import { SceneAnimationController } from "@/types/scene";
import { buildHomeIntroTimeline, exitScene } from "@/animation";

export const homeAnimation: SceneAnimationController = {
  enter: (el) => {
    if (!el) return;
    buildHomeIntroTimeline(el);
  },
  exit: (el) => {
    if (!el) return;
    exitScene(el);
  },
};
