"use client";

import { useRef } from "react";
import type { KeyboardEvent } from "react";
import { GlassSheen } from "@/components/fx/GlassOptics";
import {
  House,
  User,
  Compass,
  SquaresFour,
  Images,
  EnvelopeSimple,
  MagnifyingGlass,
  ArrowUpRight,
} from "@phosphor-icons/react";
import { SceneId, SCENE_METADATA } from "@/types/scene";
import { ThemeSwitcher } from "@/components/ui/ThemeSwitcher";

export interface SceneNavProps {
  currentScene: SceneId;
  onSelectScene: (scene: SceneId) => void;
  onIntentScene?: (scene: SceneId) => void;
  onOpenQuickTravel: () => void;
  onStart: () => void;
  className?: string;
}

const SCENES: SceneId[] = ["home", "profile", "journey", "works", "gallery", "contact"];

function renderSceneIcon(id: SceneId, active: boolean) {
  const weight = active ? "fill" : "regular";
  const size = 20;
  switch (id) {
    case "home":
      return <House size={size} weight={weight} aria-hidden="true" />;
    case "profile":
      return <User size={size} weight={weight} aria-hidden="true" />;
    case "journey":
      return <Compass size={size} weight={weight} aria-hidden="true" />;
    case "works":
      return <SquaresFour size={size} weight={weight} aria-hidden="true" />;
    case "gallery":
      return <Images size={size} weight={weight} aria-hidden="true" />;
    case "contact":
      return <EnvelopeSimple size={size} weight={weight} aria-hidden="true" />;
  }
}

export function SceneNav({
  currentScene,
  onSelectScene,
  onIntentScene,
  onOpenQuickTravel,
  onStart,
  className = "",
}: SceneNavProps) {
  const navRef = useRef<HTMLDivElement>(null);

  const keyboard = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
        ? -1
        : 0;
    if (!delta && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const next =
      event.key === "Home"
        ? 0
        : event.key === "End"
        ? SCENES.length - 1
        : (index + delta + SCENES.length) % SCENES.length;
    navRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  return (
    <>
      <header className={`ios-topbar-wrap ${className}`}>
        <div className="ios-topbar liquid-glass">
          <GlassSheen />
          <button
            type="button"
            className="ios-brand"
            onClick={() => onSelectScene("home")}
            aria-label="Kembali ke beranda Kurio"
          >
            {/* Render official logokk.webp alpha silhouette in theme-adaptive ink */}
            <span
              className="block h-5 sm:h-7 aspect-[408/108] bg-[var(--color-text-primary)] transition-colors duration-200"
              style={{
                WebkitMask: "url(/images/kurio/logokk.webp) center / contain no-repeat",
                mask: "url(/images/kurio/logokk.webp) center / contain no-repeat",
              }}
              role="img"
              aria-label="Kurio"
            />
          </button>

          <nav className="ios-nav" aria-label="Navigasi utama">
            <div ref={navRef} className="ios-nav-pills" role="tablist" aria-label="Pilih halaman">
              {SCENES.map((id, index) => {
                const active = currentScene === id;
                return (
                  <button
                    key={id}
                    id={`tab-${id}`}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    aria-controls={`scene-${id}`}
                    tabIndex={active ? 0 : -1}
                    onClick={() => onSelectScene(id)}
                    onPointerEnter={() => onIntentScene?.(id)}
                    onPointerDown={() => onIntentScene?.(id)}
                    onFocus={() => onIntentScene?.(id)}
                    onKeyDown={(event) => keyboard(event, index)}
                  >
                    {SCENE_METADATA[id].label}
                  </button>
                );
              })}
            </div>

            <ThemeSwitcher />

            <button
              type="button"
              className="ios-spotlight-btn"
              onClick={onOpenQuickTravel}
              aria-label="Buka pencarian cepat"
            >
              <MagnifyingGlass size={15} weight="bold" aria-hidden="true" />
              <span className="ios-spotlight-label">Cari</span>
              <kbd>⌘K</kbd>
            </button>
            <button type="button" className="ios-start-btn" onClick={onStart} aria-haspopup="dialog" aria-label="Mulai perkenalan Kurio">
              <span>Mulai</span><ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </button>
          </nav>
        </div>
      </header>

      {/* Fixed bottom iOS Liquid Glass tab bar for mobile (< 768px only) */}
      <div className="ios-mobile-tabbar-wrap">
        <nav className="ios-mobile-tabbar liquid-glass" aria-label="Navigasi seluler">
          <GlassSheen />
          {SCENES.map((id) => {
            const active = currentScene === id;
            return (
              <button
                key={id}
                type="button"
                aria-label={SCENE_METADATA[id].label}
                aria-current={active ? "page" : undefined}
                onClick={() => onSelectScene(id)}
                onPointerEnter={() => onIntentScene?.(id)}
                onPointerDown={() => onIntentScene?.(id)}
                onFocus={() => onIntentScene?.(id)}
                className="ios-mobile-tab"
              >
                <span className="ios-mobile-tab-icon">{renderSceneIcon(id, active)}</span>
                <span className="ios-mobile-tab-label">{SCENE_METADATA[id].label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}
