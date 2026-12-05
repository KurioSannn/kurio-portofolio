import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { DEFAULT_THEME, EXPERIENCE_STORAGE_KEY, THEME_STORAGE_KEY, isThemeMode, type SceneId, type ThemeMode } from "@/types/scene";
import { AssistantMessage, buildAssistantReply } from "@/lib/kurioAssistant";
import { finishThemeTransition, transitionTheme } from "@/lib/themeTransition";

function readStoredTheme(): ThemeMode | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemeMode(value) ? value : undefined;
  } catch {
    return undefined;
  }
}

export function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme === "kosmik" ? "dark" : "light";
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Abaikan pembatasan penyimpanan lokal.
  }
}

export interface ExperienceState {
  currentScene: SceneId;
  previousScene: SceneId | null;
  selectedProject: string | null;
  menuOpen: boolean;
  audioEnabled: boolean;
  bgmVolume: number;
  introPlayed: boolean;
  reducedMotion: boolean;
  theme: ThemeMode;
  assistantOpen: boolean;
  assistantMessages: AssistantMessage[];
  assistantRequestSeq: number;

  setScene: (scene: SceneId) => void;
  setSelectedProject: (projectId: string | null) => void;
  setMenuOpen: (open: boolean) => void;
  toggleMenu: () => void;
  setAudioEnabled: (enabled: boolean) => void;
  toggleAudio: () => void;
  setBgmVolume: (volume: number) => void;
  setIntroPlayed: (played: boolean) => void;
  setReducedMotion: (reduced: boolean) => void;
  setTheme: (theme: ThemeMode) => void;
  openAssistant: (query?: string) => void;
  closeAssistant: () => void;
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
      reducedMotion: false,
      theme: readStoredTheme() ?? DEFAULT_THEME,
      assistantOpen: false,
      assistantMessages: [
        {
          id: "welcome",
          sender: "assistant",
          text: "Halo, saya Asisten Kurio. Tanyakan proyek gim Godot 4, ilustrasi karakter, teknologi web, atau cara menghubungi Kurio.",
          actions: [
            { label: "Lihat Karya", scene: "works" },
            { label: "Destiny Realms", href: "/works/destiny-realms" },
          ],
        },
      ],
      assistantRequestSeq: 0,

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

      setReducedMotion: (reduced: boolean) => {
        if (reduced) finishThemeTransition();
        set({ reducedMotion: reduced });
      },

      setTheme: (theme: ThemeMode) => {
        transitionTheme(theme, () => {
          applyThemeToDocument(theme);
          set({ theme });
        }, get().reducedMotion);
      },

      openAssistant: (query?: string) => {
        const trimmed = query?.trim() || "";
        if (!trimmed) {
          set({ assistantOpen: true });
          return;
        }
        const reply = buildAssistantReply(trimmed);
        set((state) => {
          const nextSeq = state.assistantRequestSeq + 1;
          return {
            assistantOpen: true,
            assistantRequestSeq: nextSeq,
            assistantMessages: [
              ...state.assistantMessages,
              { id: `u-${nextSeq}`, sender: "user", text: trimmed },
              {
                id: `a-${nextSeq}`,
                sender: "assistant",
                text: reply.text,
                actions: reply.actions,
              },
            ],
          };
        });
      },

      closeAssistant: () => {
        set({ assistantOpen: false });
      },
    }),
    {
      name: EXPERIENCE_STORAGE_KEY,
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        reducedMotion: state.reducedMotion,
        theme: state.theme,
      }),
      merge: (persistedState, currentState) => {
        const persisted = persistedState as Partial<Pick<ExperienceState, "reducedMotion" | "theme">> | undefined;
        return {
          ...currentState,
          reducedMotion: typeof persisted?.reducedMotion === "boolean" ? persisted.reducedMotion : currentState.reducedMotion,
          theme: readStoredTheme() ?? (isThemeMode(persisted?.theme) ? persisted.theme : currentState.theme),
        };
      },
      onRehydrateStorage: () => (state) => {
        if (state) applyThemeToDocument(state.theme);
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
