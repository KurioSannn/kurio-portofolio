import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { SceneId } from "@/types/scene";

export interface ExperienceState {
  currentScene: SceneId;
  previousScene: SceneId | null;
  selectedProject: string | null;
  menuOpen: boolean;
  audioEnabled: boolean;
  bgmVolume: number;
  introPlayed: boolean;
  transitioning: boolean;
  reducedMotion: boolean;

  setScene: (scene: SceneId) => void;
  setSelectedProject: (projectId: string | null) => void;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  setAudioEnabled: (enabled: boolean) => void;
  toggleAudio: () => void;
  setBgmVolume: (volume: number) => void;
  setIntroPlayed: (played: boolean) => void;
  setTransitioning: (transitioning: boolean) => void;
  setReducedMotion: (reduced: boolean) => void;
}

export const useExperienceStore = create<ExperienceState>()(
  persist(
    (set, get) => ({
      currentScene: "home",
      previousScene: null,
      selectedProject: null,
      menuOpen: false,
      audioEnabled: false,
      bgmVolume: 0.65,
      introPlayed: true,
      transitioning: false,
      reducedMotion: false,

      setScene: (scene: SceneId) => {
        const current = get().currentScene;
        if (current === scene) return;
        set({
          previousScene: current,
          currentScene: scene,
        });
      },

      setSelectedProject: (projectId: string | null) => {
        set({ selectedProject: projectId });
      },

      setMenuOpen: (open: boolean) => {
        set({ menuOpen: open });
      },

      toggleMenu: () => {
        set({ menuOpen: !get().menuOpen });
      },

      setAudioEnabled: (enabled: boolean) => {
        set({ audioEnabled: enabled });
      },

      toggleAudio: () => {
        set({ audioEnabled: !get().audioEnabled });
      },

      setBgmVolume: (volume: number) => {
        set({ bgmVolume: Math.max(0, Math.min(1, volume)) });
      },

      setIntroPlayed: (played: boolean) => {
        set({ introPlayed: played });
      },

      setTransitioning: (transitioning: boolean) => {
        set({ transitioning });
      },

      setReducedMotion: (reduced: boolean) => {
        set({ reducedMotion: reduced });
      },
    }),
    {
      name: "portfolio-ios-experience",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        reducedMotion: state.reducedMotion,
      }),
    }
  )
);

const emptySubscribe = () => () => {};

export function useHydratedStore<T, F>(
  selector: (state: ExperienceState) => T,
  fallback: F
): T | F {
  const storeValue = useExperienceStore(selector);
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  return isHydrated ? storeValue : fallback;
}
