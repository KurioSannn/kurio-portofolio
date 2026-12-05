"use client";

import { Code, GameController, PaintBrush, Sparkle } from "@phosphor-icons/react";
import { TECH_TOOL_COUNT, TechStack } from "./TechStack";
import type { SceneId } from "@/types/scene";

export interface StudioBentoProps {
  onNavigate?: (scene: SceneId) => void;
  ctaLabel?: string;
  ctaScene?: SceneId;
}

export function StudioBento({
  onNavigate,
  ctaLabel = "Semua Karya",
  ctaScene = "works",
}: StudioBentoProps) {
  return (
    <section
      id="studio-bento"
      className="bento-tile p-3.5 flex flex-col justify-start gap-3"
      aria-label={`Perangkat dan ${TECH_TOOL_COUNT} teknologi Kurio Studio`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[var(--color-border-subtle)]">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
          <span className="studio-eyebrow">
            <Sparkle size={14} weight="fill" aria-hidden="true" /> {TECH_TOOL_COUNT} Teknologi Inti
          </span>
          <span className="hidden sm:inline text-xs text-[var(--color-text-muted)]">
            Dari konsep desain hingga produksi
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[var(--color-text-secondary)]">
          <span className="inline-flex items-center gap-1">
            <GameController size={13} className="text-[var(--color-accent-interactive)]" aria-hidden="true" />
            Godot 4
          </span>
          <span className="inline-flex items-center gap-1">
            <Code size={13} className="text-[var(--color-accent-interactive)]" aria-hidden="true" />
            Web &amp; AI
          </span>
          <span className="inline-flex items-center gap-1">
            <PaintBrush size={13} className="text-[var(--color-accent-interactive)]" aria-hidden="true" />
            UI/UX &amp; Seni
          </span>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate(ctaScene)}
              className="ml-1 text-[11px] font-bold text-[var(--color-accent-interactive)] hover:underline cursor-pointer"
            >
              {ctaLabel} →
            </button>
          )}
        </div>
      </div>

      <TechStack compact />
    </section>
  );
}
