"use client";

import React, { useRef, useEffect, useCallback, useState } from "react";
import Image from "next/image";
import { SceneId } from "@/types/scene";
import { useExperienceStore } from "@/stores";
import { executeSceneTransition } from "@/animation/transitions/sceneTransition";
import { SceneNav } from "./SceneNav";
import { QuickTravel } from "./QuickTravel";
import { HomeScene } from "./HomeScene";
import { ProfileScene } from "./ProfileScene";
import { JourneyScene } from "./JourneyScene";
import { WorksScene } from "./WorksScene";
import { GalleryScene } from "./GalleryScene";
import { ContactScene } from "./ContactScene";
import { WorldContentPanel } from "./WorldContentPanel";

const VALID_SCENES: readonly SceneId[] = [
  "home",
  "profile",
  "journey",
  "works",
  "gallery",
  "contact",
];

const CHAPTER_ART: Partial<Record<SceneId, string>> = {
  profile: "/world/profile-hall.webp",
  journey: "/world/journey-path.webp",
  works: "/world/works-archive.webp",
  gallery: "/world/gallery-sanctuary.webp",
  contact: "/world/contact-observatory.webp",
};

function isValidScene(id: string | null | undefined): id is SceneId {
  return typeof id === "string" && (VALID_SCENES as readonly string[]).includes(id);
}

export function SceneHost() {
  const currentScene = useExperienceStore((s) => s.currentScene);
  const transitioning = useExperienceStore((s) => s.transitioning);
  const setScene = useExperienceStore((s) => s.setScene);
  const setTransitioning = useExperienceStore((s) => s.setTransitioning);
  const worldEntered = useExperienceStore((s) => s.worldEntered);
  const worldMapId = useExperienceStore((s) => s.worldMapId);
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);

  const sceneViewportRef = useRef<HTMLDivElement>(null);
  const safetyTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pendingHistorySceneRef = useRef<SceneId | null>(null);
  const [quickTravelOpen, setQuickTravelOpen] = useState(false);

  // Transition coordinator with navigation lock and safety timeout
  const handleSceneTransition = useCallback(
    (nextScene: SceneId, pushHistory: boolean = true) => {
      if (transitioning || nextScene === currentScene) return;

      if (pushHistory && typeof window !== "undefined") {
        window.history.pushState({ scene: nextScene }, "", `#${nextScene}`);
      }

      const isWorldScene = (scene: SceneId) =>
        scene === "home" || (worldEntered && (
          scene === "profile" || scene === "journey" ||
          (scene === "works" && worldMapId === "archiveValley") ||
          (scene === "gallery" && worldMapId === "galleryGarden") ||
          (scene === "contact" && worldMapId === "messageHill")
        ));

      // Opening or closing an in-world record keeps the map mounted and stationary.
      if (isWorldScene(currentScene) && isWorldScene(nextScene)) {
        setScene(nextScene);
        return;
      }

      if (reducedMotion) {
        window.scrollTo({ top: 0, behavior: "instant" });
        setScene(nextScene);
        window.requestAnimationFrame(() => sceneViewportRef.current?.focus());
        return;
      }

      // Acquire the lock only for transitions between the world and full chapters.
      setTransitioning(true);

      // Safety timeout in case animation gets interrupted or delayed
      if (safetyTimeoutRef.current) clearTimeout(safetyTimeoutRef.current);
      safetyTimeoutRef.current = setTimeout(() => {
        setTransitioning(false);
      }, 1400);

      executeSceneTransition({
        element: sceneViewportRef.current,
        fromScene: currentScene,
        toScene: nextScene,
        type: "directional",
        onSwap: () => {
          window.scrollTo({ top: 0, behavior: "instant" });
          setScene(nextScene);
          window.requestAnimationFrame(() => sceneViewportRef.current?.focus());
        },
        onComplete: () => {
          if (safetyTimeoutRef.current) clearTimeout(safetyTimeoutRef.current);
          setTransitioning(false);
        },
      });
    },
    [transitioning, currentScene, reducedMotion, setScene, setTransitioning, worldEntered, worldMapId]
  );

  const closeWorldPanel = useCallback(() => {
    handleSceneTransition("home", true);
  }, [handleSceneTransition]);

  // Initialize and synchronize with browser URL and history (popstate)
  useEffect(() => {
    if (typeof window === "undefined") return;

    // 1. Initial direct URL parsing (hash e.g. #profile or ?scene=profile)
    const rawHash = window.location.hash.replace(/^#/, "");
    const searchParams = new URLSearchParams(window.location.search);
    const queryScene = searchParams.get("scene");

    const targetScene = isValidScene(rawHash)
      ? rawHash
      : isValidScene(queryScene)
      ? queryScene
      : null;

    if (targetScene && targetScene !== currentScene) {
      setScene(targetScene);
    } else if (!window.location.hash) {
      window.history.replaceState({ scene: currentScene }, "", `#${currentScene}`);
    }

    // 2. Listen to browser Back / Forward events
    const handlePopState = (e: PopStateEvent) => {
      const popScene = e.state?.scene || window.location.hash.replace(/^#/, "");
      if (isValidScene(popScene)) {
        if (transitioning) pendingHistorySceneRef.current = popScene;
        else if (popScene !== currentScene) handleSceneTransition(popScene, false);
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      if (safetyTimeoutRef.current) clearTimeout(safetyTimeoutRef.current);
    };
  }, [currentScene, setScene, handleSceneTransition, transitioning]);

  useEffect(() => {
    if (transitioning || !pendingHistorySceneRef.current) return;
    const pendingScene = pendingHistorySceneRef.current;
    pendingHistorySceneRef.current = null;
    if (pendingScene !== currentScene) handleSceneTransition(pendingScene, false);
  }, [currentScene, handleSceneTransition, transitioning]);

  const status = transitioning ? "transitioning" : "active";
  const chapterArt = CHAPTER_ART[currentScene];
  const showWorldPanel = worldEntered && (
    currentScene === "profile" || currentScene === "journey" ||
    (currentScene === "works" && worldMapId === "archiveValley") ||
    (currentScene === "gallery" && worldMapId === "galleryGarden") ||
    (currentScene === "contact" && worldMapId === "messageHill")
  );
  const showWorld = currentScene === "home" || showWorldPanel;

  return (
    <div className="scene-host">
      {chapterArt && !showWorld && (
        <div className={`chapter-backdrop chapter-backdrop-${currentScene}`} aria-hidden="true">
          <Image src={chapterArt} alt="" fill sizes="100vw" className="chapter-backdrop-image" />
        </div>
      )}
      {!showWorld && (
        <div className="scene-nav-position">
          <SceneNav
            currentScene={currentScene}
            onSelectScene={(scene) => handleSceneTransition(scene, true)}
            onOpenQuickTravel={() => setQuickTravelOpen(true)}
            transitioning={transitioning}
          />
        </div>
      )}

      {currentScene === "home" && worldEntered && (
        <button type="button" className="quick-travel-trigger" onClick={() => setQuickTravelOpen(true)}
          aria-label="Cari isi portofolio dan pindah area">Cari cepat <kbd>/</kbd></button>
      )}

      {/* Animated Scene Viewport Stage */}
      <div
        ref={sceneViewportRef}
        tabIndex={-1}
        id={`scene-${currentScene}`}
        role={showWorld ? "region" : "tabpanel"}
        aria-label={showWorld ? "Dunia Kurio" : undefined}
        aria-labelledby={showWorld ? undefined : `tab-${currentScene}`}
        className={`scene-viewport will-change-transform ${showWorld ? "scene-viewport-home" : `scene-viewport-detail scene-viewport-${currentScene}`}`}
      >
        {showWorld && (
          <div className="world-stage-shell" inert={showWorldPanel} aria-hidden={showWorldPanel}>
            <HomeScene
              isActive={currentScene === "home"}
              status={status}
              onNavigate={(scene) => handleSceneTransition(scene, true)}
            />
          </div>
        )}
        {currentScene === "profile" && (
          showWorldPanel ? (
            <WorldContentPanel scene="profile" onClose={closeWorldPanel}>
              <ProfileScene
                embedded
                isActive
                status={status}
                onNavigate={(scene) => handleSceneTransition(scene, true)}
              />
            </WorldContentPanel>
          ) : (
            <ProfileScene
              isActive
              status={status}
              onNavigate={(scene) => handleSceneTransition(scene, true)}
            />
          )
        )}
        {currentScene === "journey" && (
          showWorldPanel ? (
            <WorldContentPanel scene="journey" onClose={closeWorldPanel}>
              <JourneyScene
                embedded
                isActive
                status={status}
                onNavigate={(scene) => handleSceneTransition(scene, true)}
              />
            </WorldContentPanel>
          ) : (
            <JourneyScene
              isActive
              status={status}
              onNavigate={(scene) => handleSceneTransition(scene, true)}
            />
          )
        )}
        {currentScene === "works" && (
          showWorldPanel ? (
            <WorldContentPanel scene="works" onClose={closeWorldPanel}>
              <WorksScene
                isActive
                status={status}
                onNavigate={(scene) => handleSceneTransition(scene, true)}
              />
            </WorldContentPanel>
          ) : (
            <WorksScene
              isActive
              status={status}
              onNavigate={(scene) => handleSceneTransition(scene, true)}
            />
          )
        )}
        {currentScene === "gallery" && (
          showWorldPanel ? (
            <WorldContentPanel scene="gallery" onClose={closeWorldPanel}>
              <GalleryScene
                embedded
                isActive
                status={status}
                onNavigate={(scene) => handleSceneTransition(scene, true)}
              />
            </WorldContentPanel>
          ) : (
            <GalleryScene
              isActive
              status={status}
              onNavigate={(scene) => handleSceneTransition(scene, true)}
            />
          )
        )}
        {currentScene === "contact" && (
          showWorldPanel ? (
            <WorldContentPanel scene="contact" onClose={closeWorldPanel}>
              <ContactScene
                embedded
                isActive
                status={status}
                onNavigate={(scene) => handleSceneTransition(scene, true)}
              />
            </WorldContentPanel>
          ) : (
            <ContactScene
              isActive
              status={status}
              onNavigate={(scene) => handleSceneTransition(scene, true)}
            />
          )
        )}
      </div>
      <QuickTravel open={quickTravelOpen} onOpenChange={setQuickTravelOpen}
        onNavigate={(scene) => handleSceneTransition(scene, true)} />
    </div>
  );
}
