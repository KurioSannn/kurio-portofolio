"use client";

import React, { useRef, useEffect, useCallback, useState } from "react";
import { MotionConfig } from "motion/react";
import dynamic from "next/dynamic";
import type { SceneId } from "@/types/scene";
import { useExperienceStore } from "@/stores";
import { SceneNav } from "./SceneNav";
import { AsistenKurioMascot } from "@/components/ui/AsistenKurioMascot";
import { IntroPreloader } from "@/components/ui/IntroPreloader";
import { HomeScene } from "./HomeScene";
import { StartExperience, type HomeEntry } from "@/components/start/StartExperience";

const SKELETON_SURFACE = "ios-skeleton-shimmer overflow-hidden rounded-[24px] border border-[var(--color-border-subtle,#dce7f2)] bg-[var(--glass-bg-regular,#edf5fc)] shadow-sm";
const SKELETON_BAR = "rounded-full bg-[var(--color-bg-chip,#cfdfed)]";

function SceneBentoSkeleton() {
  return (
    <div role="status" className="mx-auto w-full max-w-[1180px] px-4 pt-6 sm:px-8 sm:pt-10">
      <span className="sr-only">Memuat halaman...</span>
      <div
        aria-hidden="true"
        className="ios-skeleton-pulse grid gap-4 motion-safe:animate-pulse motion-reduce:animate-none sm:grid-cols-12 sm:gap-5"
      >
        <div className={`${SKELETON_SURFACE} grid gap-3 p-5 sm:col-span-12 sm:p-7`}>
          <div className={`${SKELETON_BAR} h-3 w-24`} />
          <div className={`${SKELETON_BAR} h-7 w-2/3 max-w-72 sm:h-9`} />
        </div>
        <div className={`${SKELETON_SURFACE} flex min-h-40 flex-col justify-end gap-3 p-5 sm:col-span-7 sm:row-span-2 sm:min-h-64 sm:p-7`}>
          <div className={`${SKELETON_BAR} h-5 w-2/3`} />
          <div className={`${SKELETON_BAR} h-3 w-1/2`} />
        </div>
        <div className={`${SKELETON_SURFACE} flex min-h-24 items-end p-5 sm:col-span-5`}>
          <div className={`${SKELETON_BAR} h-4 w-1/2`} />
        </div>
        <div className={`${SKELETON_SURFACE} flex min-h-24 items-end p-5 sm:col-span-5`}>
          <div className={`${SKELETON_BAR} h-4 w-2/3`} />
        </div>
      </div>
    </div>
  );
}

const ProfileScene = dynamic(() => import("./ProfileScene/ProfileScene").then((mod) => mod.ProfileScene), {
  ssr: false,
  loading: () => <SceneBentoSkeleton />,
});
const JourneyScene = dynamic(() => import("./JourneyScene/JourneyScene").then((mod) => mod.JourneyScene), {
  ssr: false,
  loading: () => <SceneBentoSkeleton />,
});
const WorksScene = dynamic(() => import("./WorksScene/WorksScene").then((mod) => mod.WorksScene), {
  ssr: false,
  loading: () => <SceneBentoSkeleton />,
});
const GalleryScene = dynamic(() => import("./GalleryScene/GalleryScene").then((mod) => mod.GalleryScene), {
  ssr: false,
  loading: () => <SceneBentoSkeleton />,
});
const ContactScene = dynamic(() => import("./ContactScene/ContactScene").then((mod) => mod.ContactScene), {
  ssr: false,
  loading: () => <SceneBentoSkeleton />,
});
const QuickTravel = dynamic(() => import("./QuickTravel").then((mod) => mod.QuickTravel), {
  ssr: false,
  loading: () => (
    <p role="status" className="quick-palette px-5 py-4 text-sm" style={{ opacity: 1 }}>
      Memuat pencarian cepat...
    </p>
  ),
});

const VALID_SCENES: readonly SceneId[] = [
  "home",
  "profile",
  "journey",
  "works",
  "gallery",
  "contact",
];

const SCENE_PREFETCH = {
  profile: () => import("./ProfileScene/ProfileScene"),
  journey: () => import("./JourneyScene/JourneyScene"),
  works: () => import("./WorksScene/WorksScene"),
  gallery: () => import("./GalleryScene/GalleryScene"),
  contact: () => import("./ContactScene/ContactScene"),
};
const prefetchedScenes = new Set<SceneId>();
function prefetchScene(scene: SceneId) {
  if (scene === "home" || prefetchedScenes.has(scene)) return;
  prefetchedScenes.add(scene);
  void SCENE_PREFETCH[scene]().catch(() => prefetchedScenes.delete(scene));
}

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

let introCompletedThisLoad = false;
let startCompletedThisLoad = false;
const START_SESSION_KEY = "kurio-start-shown";
const HOME_FLIGHT_MS = 820;
const HOME_REVEAL_MS = 240;
const HOME_READY_TIMEOUT_MS = 1600;

function shouldOpenStart() {
  if (startCompletedThisLoad) return false;
  try {
    return !sessionStorage.getItem(START_SESSION_KEY);
  } catch {
    return true;
  }
}

export function SceneHost() {
  const currentScene = useExperienceStore((s) => s.currentScene);
  const setScene = useExperienceStore((s) => s.setScene);
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);

  const sceneViewportRef = useRef<HTMLDivElement>(null);
  const [quickTravelOpen, setQuickTravelOpen] = useState(false);
  const [startOpen, setStartOpen] = useState(false);
  const [homeEntry, setHomeEntry] = useState<HomeEntry | null>(null);
  const [prepareHero, setPrepareHero] = useState(false);
  const [showIntro, setShowIntro] = useState(() => !introCompletedThisLoad);
  const [heroReady, setHeroReady] = useState(false);
  const [sceneLocationReady, setSceneLocationReady] = useState(false);

  const handleBlackHoleReady = useCallback(() => {
    setHeroReady(true);
  }, []);

  const prepareHome = useCallback(() => setPrepareHero(true), []);

  const handleIntroDone = useCallback(() => {
    introCompletedThisLoad = true;
    setShowIntro(false);
  }, []);

  useEffect(() => {
    if (quickTravelOpen) return;

    // The palette handles its own shortcuts while mounted.
    const openOnShortcut = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      const target = event.target;
      const typing = target instanceof HTMLElement &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));
      const shortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k";
      if (!shortcut && (event.key !== "/" || typing || event.altKey || event.ctrlKey || event.metaKey)) return;
      if (document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]')) return;
      event.preventDefault();
      setQuickTravelOpen(true);
    };

    window.addEventListener("keydown", openOnShortcut);
    return () => window.removeEventListener("keydown", openOnShortcut);
  }, [quickTravelOpen]);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.dataset.scene = currentScene;
    }
  }, [currentScene]);

  useEffect(() => {
    return () => {
      if (typeof document !== "undefined") {
        delete document.documentElement.dataset.scene;
      }
    };
  }, []);

  const selectScene = useCallback(
    (nextScene: SceneId, pushHistory = true) => {
      if (nextScene === useExperienceStore.getState().currentScene) return;

      if (pushHistory) {
        window.history.pushState({ scene: nextScene }, "", window.location.pathname + "#" + nextScene);
      }

      if (nextScene !== "home") setHeroReady(false);
      setScene(nextScene);
      window.requestAnimationFrame(() => sceneViewportRef.current?.focus({ preventScroll: true }));
    },
    [setScene]
  );

  const enterPortfolio = (minimal: boolean) => {
    if (homeEntry) return;
    handleIntroDone();
    selectScene("home");
    setHomeEntry({ startedAt: performance.now(), duration: minimal ? 0 : HOME_FLIGHT_MS, revealing: false });
  };

  useEffect(() => {
    if (!homeEntry) return;
    if (!homeEntry.revealing) {
      const delay = heroReady ? homeEntry.duration : HOME_READY_TIMEOUT_MS;
      const timer = window.setTimeout(() => {
        setHomeEntry({ ...homeEntry, revealing: true });
      }, Math.max(0, homeEntry.startedAt + delay - performance.now()));
      return () => window.clearTimeout(timer);
    }

    const timer = window.setTimeout(() => {
      startCompletedThisLoad = true;
      try {
        sessionStorage.setItem(START_SESSION_KEY, "1");
      } catch {
        // Keep the in-memory completion when storage is unavailable.
      }
      setStartOpen(false);
      setHomeEntry(null);
      setPrepareHero(false);
      requestAnimationFrame(() => sceneViewportRef.current?.focus({ preventScroll: true }));
    }, homeEntry.duration ? HOME_REVEAL_MS : 0);
    return () => window.clearTimeout(timer);
  }, [heroReady, homeEntry]);

  useEffect(() => {
    const initialTarget = readSceneFromLocation();
    if (initialTarget) {
      setScene(initialTarget);
      if (window.location.search.includes("scene=") || window.location.hash !== "#" + initialTarget) {
        window.history.replaceState({ scene: initialTarget }, "", window.location.pathname + "#" + initialTarget);
      }
    } else if (!window.location.hash) {
      const scene = useExperienceStore.getState().currentScene;
      window.history.replaceState({ scene }, "", window.location.pathname + "#" + scene);
    }

    const handleLocationChange = () => {
      const target = readSceneFromLocation();
      if (target) selectScene(target, false);
    };

    const readyTimer = window.setTimeout(() => {
      if ((!initialTarget || initialTarget === "home") && shouldOpenStart()) {
        introCompletedThisLoad = true;
        setShowIntro(false);
        setStartOpen(true);
      }
      setSceneLocationReady(true);
    });

    window.addEventListener("popstate", handleLocationChange);
    window.addEventListener("hashchange", handleLocationChange);
    return () => {
      window.clearTimeout(readyTimer);
      window.removeEventListener("popstate", handleLocationChange);
      window.removeEventListener("hashchange", handleLocationChange);
    };
  }, [selectScene, setScene]);

  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "user"}>
      <div className="scene-host" data-scene={currentScene} data-reduced-motion={reducedMotion} data-home-entry={homeEntry ? "" : undefined}>
        <SceneNav
          currentScene={currentScene}
          onSelectScene={selectScene}
          onIntentScene={prefetchScene}
          onOpenQuickTravel={() => setQuickTravelOpen(true)}
          onStart={() => setStartOpen(true)}
        />

        <div
          ref={sceneViewportRef}
          tabIndex={-1}
          id={`scene-${currentScene}`}
          role="tabpanel"
          aria-labelledby={`tab-${currentScene}`}
          className="scene-viewport outline-none"
        >
          <div key={currentScene} className="ios-scene-enter min-h-full opacity-100">
            {currentScene === "home" && (
              <HomeScene
                isActive
                status="active"
                onNavigate={selectScene}
                onBlackHoleReady={handleBlackHoleReady}
                load3D={sceneLocationReady && (!startOpen || heroReady || prepareHero || homeEntry !== null)}
                graphicsPaused={startOpen}
              />
            )}
            {currentScene === "profile" && <ProfileScene onNavigate={selectScene} />}
            {currentScene === "journey" && <JourneyScene />}
            {currentScene === "works" && <WorksScene />}
            {currentScene === "gallery" && <GalleryScene />}
            {currentScene === "contact" && <ContactScene />}
          </div>
        </div>

        {quickTravelOpen && (
          <QuickTravel open onOpenChange={setQuickTravelOpen} onNavigate={selectScene} />
        )}

        {startOpen && <StartExperience entry={homeEntry} onEnter={enterPortfolio} onPrepareHome={prepareHome} fallbackFocusRef={sceneViewportRef} />}

        <AsistenKurioMascot
          onNavigate={selectScene}
        />

        {sceneLocationReady && showIntro && currentScene === "home" && (
          <IntroPreloader
            sceneReady={heroReady}
            reducedMotion={reducedMotion}
            onDone={handleIntroDone}
          />
        )}
      </div>
    </MotionConfig>
  );
}
