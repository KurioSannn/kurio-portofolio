import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { SceneId } from "@/types/scene";

export type WorldFacing = "up" | "down" | "left" | "right";
export type WorldPosition = { x: number; y: number; facing: WorldFacing };
export type WorldMapId = "meadow" | "archiveValley" | "galleryGarden" | "messageHill";
export type WorldLocationId = "house" | "journey" | "archive" | "gallery" | "contact";
export type WorldArtworkId = "art-unmei" | "art-takashi" | "art-kurio";
export type WorldProgress = {
  lumaMet: boolean;
  lumaFarewellHeard: boolean;
  visitedLocations: Record<WorldLocationId, boolean>;
  viewedArtworks: Record<WorldArtworkId, boolean>;
};

export const INITIAL_WORLD_PROGRESS: WorldProgress = {
  lumaMet: false,
  lumaFarewellHeard: false,
  visitedLocations: { house: false, journey: false, archive: false, gallery: false, contact: false },
  viewedArtworks: { "art-unmei": false, "art-takashi": false, "art-kurio": false },
};

const INITIAL_WORLD_POSITIONS: Record<WorldMapId, WorldPosition> = {
  meadow: { x: 1176, y: 1032, facing: "up" },
  archiveValley: { x: 1176, y: 1080, facing: "up" },
  galleryGarden: { x: 1176, y: 1128, facing: "up" },
  messageHill: { x: 1176, y: 1080, facing: "up" },
};

export interface ExperienceState {
  currentScene: SceneId;
  previousScene: SceneId | null;
  selectedProject: string | null;
  menuOpen: boolean;
  audioEnabled: boolean;
  bgmVolume: number;
  introPlayed: boolean;
  worldEntered: boolean;
  worldMapId: WorldMapId;
  worldPositions: Record<WorldMapId, WorldPosition>;
  worldProgress: WorldProgress;
  worldGallerySelection: WorldArtworkId | null;
  transitioning: boolean;
  reducedMotion: boolean;

  // Actions
  setScene: (scene: SceneId) => void;
  setSelectedProject: (projectId: string | null) => void;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  setAudioEnabled: (enabled: boolean) => void;
  toggleAudio: () => void;
  setBgmVolume: (volume: number) => void;
  setIntroPlayed: (played: boolean) => void;
  setWorldEntered: (entered: boolean) => void;
  setWorldMapId: (mapId: WorldMapId) => void;
  setWorldPosition: (mapId: WorldMapId, position: WorldPosition) => void;
  markLumaMet: () => void;
  markFarewellHeard: () => void;
  markLocationVisited: (location: WorldLocationId) => void;
  markArtworkViewed: (artworkId: WorldArtworkId) => void;
  setWorldGallerySelection: (artworkId: WorldArtworkId | null) => void;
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
      introPlayed: false,
      worldEntered: false,
      worldMapId: "meadow",
      worldPositions: INITIAL_WORLD_POSITIONS,
      worldProgress: INITIAL_WORLD_PROGRESS,
      worldGallerySelection: null,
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

      setWorldEntered: (entered: boolean) => {
        set({ worldEntered: entered });
      },

      setWorldMapId: (mapId: WorldMapId) => {
        set({ worldMapId: mapId });
      },

      setWorldPosition: (mapId: WorldMapId, position: WorldPosition) => {
        set((state) => ({
          worldPositions: { ...state.worldPositions, [mapId]: position },
        }));
      },

      markLumaMet: () => {
        set((state) => state.worldProgress.lumaMet ? state : {
          worldProgress: { ...state.worldProgress, lumaMet: true },
        });
      },

      markFarewellHeard: () => {
        set((state) => state.worldProgress.lumaFarewellHeard ? state : {
          worldProgress: { ...state.worldProgress, lumaFarewellHeard: true },
        });
      },

      markLocationVisited: (location: WorldLocationId) => {
        set((state) => state.worldProgress.visitedLocations[location] ? state : {
          worldProgress: {
            ...state.worldProgress,
            visitedLocations: { ...state.worldProgress.visitedLocations, [location]: true },
          },
        });
      },

      markArtworkViewed: (artworkId: WorldArtworkId) => {
        set((state) => state.worldProgress.viewedArtworks[artworkId] ? state : {
          worldProgress: {
            ...state.worldProgress,
            viewedArtworks: { ...state.worldProgress.viewedArtworks, [artworkId]: true },
          },
        });
      },

      setWorldGallerySelection: (artworkId: WorldArtworkId | null) => {
        set({ worldGallerySelection: artworkId });
      },

      setTransitioning: (transitioning: boolean) => {
        set({ transitioning });
      },

      setReducedMotion: (reduced: boolean) => {
        set({ reducedMotion: reduced });
      },
    }),
    {
      name: "portfolio-2d-experience",
      storage: createJSONStorage(() => localStorage),
      // Persist preferences and completed world steps, not transient navigation state.
      partialize: (state) => ({
        audioEnabled: state.audioEnabled,
        bgmVolume: state.bgmVolume,
        introPlayed: state.introPlayed,
        reducedMotion: state.reducedMotion,
        worldProgress: state.worldProgress,
      }),
      merge: (persisted, current) => {
        const stored = (persisted ?? {}) as Partial<ExperienceState>;
        return {
          ...current,
          ...stored,
          worldProgress: {
            ...INITIAL_WORLD_PROGRESS,
            ...stored.worldProgress,
            visitedLocations: {
              ...INITIAL_WORLD_PROGRESS.visitedLocations,
              ...stored.worldProgress?.visitedLocations,
            },
            viewedArtworks: {
              ...INITIAL_WORLD_PROGRESS.viewedArtworks,
              ...stored.worldProgress?.viewedArtworks,
            },
          },
        };
      },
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

