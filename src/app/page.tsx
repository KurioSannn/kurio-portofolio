"use client";

import { SceneHost } from "@/scenes";
import { AmbientLiquidBackdrop, SmoothScrollProvider } from "@/components/fx";

export default function Home() {
  return (
    <div className="experience-shell">
      <AmbientLiquidBackdrop />
      <SmoothScrollProvider>
        <main id="main-content">
          <SceneHost />
        </main>
      </SmoothScrollProvider>
    </div>
  );
}
