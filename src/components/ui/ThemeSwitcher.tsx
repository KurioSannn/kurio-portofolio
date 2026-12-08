"use client";

import { CloudSun, Planet, Sun, type Icon } from "@phosphor-icons/react";
import { useExperienceStore, useHydratedStore } from "@/stores";
import { DEFAULT_THEME, THEME_MODES, type ThemeMode } from "@/types/scene";

export const THEME_OPTIONS: Record<ThemeMode, { label: string; Icon: Icon }> = {
  light: { label: "Mode Terang Full Kuning", Icon: Sun },
  "light-blue": { label: "Mode Terang Full Biru", Icon: CloudSun },
  kosmik: { label: "Mode Kosmik", Icon: Planet },
};

export function ThemeSwitcher() {
  const theme = useHydratedStore((s) => s.theme, DEFAULT_THEME);
  const setTheme = useExperienceStore((s) => s.setTheme);

  return (
    <div className="ios-theme-switch" role="group" aria-label="Pilih mode tampilan">
      {THEME_MODES.map((mode) => {
        const { label, Icon } = THEME_OPTIONS[mode];
        const active = theme === mode;
        return (
          <button
            key={mode}
            type="button"
            data-theme-option={mode}
            aria-pressed={active}
            aria-label={label}
            title={label}
            onClick={() => setTheme(mode)}
          >
            <Icon size={17} weight={active ? "fill" : "bold"} aria-hidden="true" />
          </button>
        );
      })}
    </div>
  );
}
