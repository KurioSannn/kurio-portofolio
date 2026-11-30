"use client";

import { useRef } from "react";
import type { KeyboardEvent } from "react";
import { Drawer } from "@base-ui/react/drawer";
import { SceneId, SCENE_METADATA } from "@/types/scene";
import { useExperienceStore } from "@/stores";

export interface SceneNavProps {
  currentScene: SceneId;
  onSelectScene: (scene: SceneId) => void;
  onOpenQuickTravel: () => void;
  transitioning?: boolean;
  className?: string;
}

const SCENES: SceneId[] = ["home", "profile", "journey", "works", "gallery", "contact"];

export function SceneNav({ currentScene, onSelectScene, onOpenQuickTravel, transitioning = false, className = "" }: SceneNavProps) {
  const menuOpen = useExperienceStore((state) => state.menuOpen);
  const setMenuOpen = useExperienceStore((state) => state.setMenuOpen);
  const navRef = useRef<HTMLDivElement>(null);

  const select = (id: SceneId) => {
    if (transitioning) return;
    setMenuOpen(false);
    onSelectScene(id);
  };

  const keyboard = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const delta = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 :
      event.key === "ArrowLeft" || event.key === "ArrowUp" ? -1 : 0;
    if (!delta && event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    const next = event.key === "Home" ? 0 : event.key === "End" ? SCENES.length - 1 :
      (index + delta + SCENES.length) % SCENES.length;
    navRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  return (
    <nav className={`realm-nav ${className}`} aria-label="Portfolio chapters">
      <div ref={navRef} className="realm-nav-desktop" role="tablist" aria-label="Explore chapters">
        {SCENES.map((id, index) => (
          <button key={id} id={`tab-${id}`} role="tab" type="button"
            aria-selected={currentScene === id} aria-controls={`scene-${id}`}
            tabIndex={currentScene === id ? 0 : -1} disabled={transitioning}
            className={currentScene === id ? "active" : ""}
            onClick={() => select(id)} onKeyDown={(event) => keyboard(event, index)}>
            <span>{SCENE_METADATA[id].label}</span>
          </button>
        ))}
      </div>
      <button type="button" className="realm-nav-search" onClick={onOpenQuickTravel} disabled={transitioning}
        aria-label="Cari isi portofolio dan pindah bab">
        Cari <kbd>/</kbd>
      </button>
      <Drawer.Root open={menuOpen} onOpenChange={setMenuOpen} swipeDirection="down">
        <Drawer.Trigger className="realm-nav-trigger" disabled={transitioning}>
          <span aria-hidden="true">✦</span> {SCENE_METADATA[currentScene].label} <span aria-hidden="true">☰</span>
        </Drawer.Trigger>
        <Drawer.Portal>
          <Drawer.Backdrop className="realm-nav-backdrop" />
          <Drawer.Viewport className="realm-nav-drawer">
            <Drawer.Popup className="realm-nav-panel">
              <Drawer.Content>
                <p>THE MAKER&apos;S REALM <span>✦</span></p>
                <Drawer.Title>Choose a path</Drawer.Title>
                <Drawer.Description className="sr-only">Pilih bab portofolio Kurio.</Drawer.Description>
                {SCENES.map((id, index) => (
                  <button key={id} type="button" className={currentScene === id ? "active" : ""}
                    onClick={() => select(id)} disabled={transitioning}>
                    <small>{String(index + 1).padStart(2, "0")}</small>
                    <span>{SCENE_METADATA[id].label}</span>
                    <span aria-hidden="true">↗</span>
                  </button>
                ))}
                <button type="button" onClick={() => { setMenuOpen(false); window.setTimeout(onOpenQuickTravel, 260); }}>
                  <small>/</small><span>Cari cepat</span><span aria-hidden="true">⌕</span>
                </button>
              </Drawer.Content>
            </Drawer.Popup>
          </Drawer.Viewport>
        </Drawer.Portal>
      </Drawer.Root>
    </nav>
  );
}
