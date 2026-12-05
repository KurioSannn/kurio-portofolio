"use client";

import { SceneHost } from "@/scenes/SceneHost";
import { AmbientLiquidBackdrop } from "@/components/fx/AmbientLiquidBackdrop";
import { SmoothScrollProvider } from "@/components/fx/SmoothScrollProvider";
import { useExperienceStore } from "@/stores";

export default function Home() {
  const currentScene = useExperienceStore((state) => state.currentScene);
  return (
    <div className="experience-shell">
      <AmbientLiquidBackdrop hero={currentScene === "home"} />
      <SmoothScrollProvider>
        <main id="main-content">
          <SceneHost />
        </main>
      </SmoothScrollProvider>
    </div>
  );
}
