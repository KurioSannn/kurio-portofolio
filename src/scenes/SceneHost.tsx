"use client";

import React, { useRef, useEffect, useCallback, useState } from "react";
import { MotionConfig } from "motion/react";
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

const VALID_SCENES: readonly SceneId[] = [
  "home",
  "profile",
  "journey",
  "works",
  "gallery",
  "contact",
];

function isValidScene(id: string | null | undefined): id is SceneId {
  return typeof id === "string" && (VALID_SCENES as readonly string[]).includes(id);
}

function readSceneFromLocation(): SceneId | null {
  if (typeof window === "undefined") return null;
  const rawHash = window.location.hash.replace(/^#/, "");
  if (isValidScene(rawHash)) return rawHash;
  const searchParams = new URLSearchParams(window.location.search);
  const queryScene = searchParams.get("scene");
  if (isValidScene(queryScene)) return queryScene;
  return null;
}

export function SceneHost() {
  const currentScene = useExperienceStore((s) => s.currentScene);
  const transitioning = useExperienceStore((s) => s.transitioning);
  const setScene = useExperienceStore((s) => s.setScene);
  const setTransitioning = useExperienceStore((s) => s.setTransitioning);
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);

  const sceneViewportRef = useRef<HTMLDivElement>(null);
  const safetyTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const pendingHistorySceneRef = useRef<SceneId | null>(null);
  const currentSceneRef = useRef<SceneId>(currentScene);
  const transitioningRef = useRef<boolean>(transitioning);
  const [quickTravelOpen, setQuickTravelOpen] = useState(false);

  useEffect(() => {
    currentSceneRef.current = currentScene;
  }, [currentScene]);

  useEffect(() => {
    transitioningRef.current = transitioning;
  }, [transitioning]);

  const handleSceneTransition = useCallback(
    (nextScene: SceneId, pushHistory: boolean = true) => {
      if (transitioningRef.current || nextScene === currentSceneRef.current) return;

      if (pushHistory && typeof window !== "undefined") {
        window.history.pushState({ scene: nextScene }, "", `${window.location.pathname}#${nextScene}`);
      }

      if (reducedMotion) {
        window.scrollTo({ top: 0, behavior: "instant" });
        setScene(nextScene);
        window.requestAnimationFrame(() => sceneViewportRef.current?.focus({ preventScroll: true }));
        return;
      }

      setTransitioning(true);

      if (safetyTimeoutRef.current) clearTimeout(safetyTimeoutRef.current);
      safetyTimeoutRef.current = setTimeout(() => {
        setTransitioning(false);
      }, 950);

      executeSceneTransition({
        element: sceneViewportRef.current,
        fromScene: currentSceneRef.current,
        toScene: nextScene,
        type: "fade",
        onSwap: () => {
          window.scrollTo({ top: 0, behavior: "instant" });
          setScene(nextScene);
          window.requestAnimationFrame(() => sceneViewportRef.current?.focus({ preventScroll: true }));
        },
        onComplete: () => {
          if (safetyTimeoutRef.current) clearTimeout(safetyTimeoutRef.current);
          setTransitioning(false);
        },
      });
    },
    [reducedMotion, setScene, setTransitioning]
  );

  // Sync URL hash / ?scene= once on mount and subscribe cleanly to browser navigation
  useEffect(() => {
    if (typeof window === "undefined") return;

    const initialTarget = readSceneFromLocation();
    if (initialTarget) {
      if (initialTarget !== currentSceneRef.current) {
        setScene(initialTarget);
      }
      if (window.location.search.includes("scene=") || window.location.hash !== `#${initialTarget}`) {
        window.history.replaceState({ scene: initialTarget }, "", `${window.location.pathname}#${initialTarget}`);
      }
    } else if (!window.location.hash) {
      window.history.replaceState(
        { scene: currentSceneRef.current },
        "",
        `${window.location.pathname}#${currentSceneRef.current}`
      );
    }

    const handleLocationChange = (e?: PopStateEvent) => {
      const stateScene = e?.state?.scene;
      const target = isValidScene(stateScene) ? stateScene : readSceneFromLocation();
      if (!target) return;
      if (transitioningRef.current) {
        pendingHistorySceneRef.current = target;
      } else if (target !== currentSceneRef.current) {
        handleSceneTransition(target, false);
      }
    };

    window.addEventListener("popstate", handleLocationChange);
    const handleHashChange = () => handleLocationChange();
    window.addEventListener("hashchange", handleHashChange);
    return () => {
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("hashchange", handleHashChange);
      if (safetyTimeoutRef.current) clearTimeout(safetyTimeoutRef.current);
    };
  }, [setScene, handleSceneTransition]);

  useEffect(() => {
    if (transitioning || !pendingHistorySceneRef.current) return;
    const pendingScene = pendingHistorySceneRef.current;
    pendingHistorySceneRef.current = null;
    if (pendingScene !== currentScene) handleSceneTransition(pendingScene, false);
  }, [currentScene, handleSceneTransition, transitioning]);

  const status = transitioning ? "transitioning" : "active";

  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
      <div className="scene-host" data-reduced-motion={reducedMotion}>
        <SceneNav
          currentScene={currentScene}
          onSelectScene={(scene) => handleSceneTransition(scene, true)}
          onOpenQuickTravel={() => setQuickTravelOpen(true)}
          transitioning={transitioning}
        />

        <div
          ref={sceneViewportRef}
          tabIndex={-1}
          id={`scene-${currentScene}`}
          role="tabpanel"
          aria-labelledby={`tab-${currentScene}`}
          className="scene-viewport outline-none"
        >
          {currentScene === "home" && (
            <HomeScene
              isActive
              status={status}
              onNavigate={(scene) => handleSceneTransition(scene, true)}
            />
          )}
          {currentScene === "profile" && (
            <ProfileScene
              isActive
              status={status}
              onNavigate={(scene) => handleSceneTransition(scene, true)}
            />
          )}
          {currentScene === "journey" && (
            <JourneyScene
              isActive
              status={status}
              onNavigate={(scene) => handleSceneTransition(scene, true)}
            />
          )}
          {currentScene === "works" && (
            <WorksScene
              isActive
              status={status}
              onNavigate={(scene) => handleSceneTransition(scene, true)}
            />
          )}
          {currentScene === "gallery" && (
            <GalleryScene
              isActive
              status={status}
              onNavigate={(scene) => handleSceneTransition(scene, true)}
            />
          )}
          {currentScene === "contact" && (
            <ContactScene
              isActive
              status={status}
              onNavigate={(scene) => handleSceneTransition(scene, true)}
            />
          )}
        </div>

        <QuickTravel
          open={quickTravelOpen}
          onOpenChange={setQuickTravelOpen}
          onNavigate={(scene) => handleSceneTransition(scene, true)}
        />
      </div>
    </MotionConfig>
  );
}
