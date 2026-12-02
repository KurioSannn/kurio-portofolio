"use client";

import { useRef } from "react";
import type { KeyboardEvent } from "react";
import { motion } from "motion/react";
import { GlassSheen } from "@/components/fx/GlassOptics";
import {
  House,
  User,
  Compass,
  SquaresFour,
  Images,
  EnvelopeSimple,
  MagnifyingGlass,
} from "@phosphor-icons/react";
import { SceneId, SCENE_METADATA } from "@/types/scene";

export interface SceneNavProps {
  currentScene: SceneId;
  onSelectScene: (scene: SceneId) => void;
  onOpenQuickTravel: () => void;
  transitioning?: boolean;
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
  onOpenQuickTravel,
  transitioning = false,
  className = "",
}: SceneNavProps) {
  const navRef = useRef<HTMLDivElement>(null);

  const select = (id: SceneId) => {
    if (transitioning) return;
    onSelectScene(id);
  };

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
            onClick={() => select("home")}
            aria-label="Kembali ke beranda Kurio"
          >
            {/* Render official logokk.webp alpha silhouette in crisp #0B1220 dark ink on Light frosted glass */}
            <span
              className="block h-6 sm:h-7 aspect-[408/108] bg-[#0b1220]"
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
                    disabled={transitioning}
                    className={active ? "active" : ""}
                    onClick={() => select(id)}
                    onKeyDown={(event) => keyboard(event, index)}
                  >
                    {active && (
                      <motion.span
                        layoutId="ios-nav-active-pill"
                        transition={{ type: "spring", stiffness: 390, damping: 32 }}
                        className="ios-nav-pill-bg"
                      />
                    )}
                    <span className="ios-nav-pill-label">{SCENE_METADATA[id].label}</span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              className="ios-spotlight-btn"
              onClick={onOpenQuickTravel}
              disabled={transitioning}
              aria-label="Buka pencarian cepat"
            >
              <MagnifyingGlass size={15} weight="bold" aria-hidden="true" />
              <span className="ios-spotlight-label">Cari</span>
              <kbd>⌘K</kbd>
            </button>
          </nav>
        </div>
      </header>

      {/* Fixed bottom Light iOS Liquid Glass tab bar for mobile (< 768px only) */}
      <div className="ios-mobile-tabbar-wrap">
        <nav className="ios-mobile-tabbar liquid-glass" aria-label="Navigasi seluler">
          <GlassSheen />
          {SCENES.map((id) => {
            const active = currentScene === id;
            return (
              <button
                key={id}
                type="button"
                disabled={transitioning}
                aria-label={SCENE_METADATA[id].label}
                aria-current={active ? "page" : undefined}
                onClick={() => select(id)}
                className={`ios-mobile-tab ${active ? "active" : ""}`}
              >
                {active && (
                  <motion.span
                    layoutId="ios-mobile-active-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="ios-mobile-tab-bg"
                  />
                )}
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
