"use client";

import { SceneHost } from "@/scenes";
import { useExperienceStore } from "@/stores";

export default function Home() {
  const currentScene = useExperienceStore((state) => state.currentScene);
  const worldEntered = useExperienceStore((state) => state.worldEntered);
  const worldMapId = useExperienceStore((state) => state.worldMapId);
  const worldPanelOpen = worldEntered && (
    currentScene === "profile" || currentScene === "journey" ||
    (currentScene === "works" && worldMapId === "archiveValley") ||
    (currentScene === "gallery" && worldMapId === "galleryGarden") ||
    (currentScene === "contact" && worldMapId === "messageHill")
  );
  return (
    <div className="experience-shell">
      {currentScene !== "home" && !worldPanelOpen && (
        <header className="experience-header">
          <div className="experience-brand" aria-label="Kurio Studio">
            <span className="experience-brand-mark">✦</span>
            <span><strong>KURIO</strong><small>THE MAKER&apos;S REALM</small></span>
          </div>
          <div className="experience-header-rule" aria-hidden="true" />
        </header>
      )}
      <main id="main-content">
        <SceneHost />
      </main>
    </div>
  );
}
