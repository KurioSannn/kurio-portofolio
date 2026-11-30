"use client";

import React from "react";

export interface SoundToggleProps {
  enabled: boolean;
  onToggle: () => void;
  className?: string;
}

export function SoundToggle({
  enabled,
  onToggle,
  className = "",
}: SoundToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={enabled ? "Matikan suara" : "Aktifkan suara"}
      aria-pressed={enabled}
      title={enabled ? "Suara aktif" : "Suara mati"}
      className={`
        relative inline-flex items-center rounded-[10px] border border-[#fff4d7]/65 px-4 py-2
        transition-all duration-[var(--duration-button)] ease-[var(--ease-ui-hover)]
        cursor-pointer select-none
        focus-visible:outline-2 focus-visible:outline-[var(--color-accent-gold)] focus-visible:outline-offset-2
        ${
          enabled
            ? "bg-[#214b4a]/90 text-[#fff3d7]"
            : "bg-[#173538]/85 text-[#e6e9dc] hover:text-white"
        }
        ${className}
      `}
    >
      <span className="relative z-[1] text-xs font-sans font-semibold">
        {enabled ? "Suara aktif" : "Suara mati"}
      </span>
    </button>
  );
}
