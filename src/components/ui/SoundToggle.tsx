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
      className={`
        relative inline-flex items-center rounded-full border px-4 py-1.5 text-xs font-semibold
        transition-all duration-200 cursor-pointer select-none
        ${
          enabled
            ? "border-[#0066cc]/35 bg-[#0066cc]/10 text-[#0066cc]"
            : "border-slate-900/10 bg-white/80 text-slate-600 hover:text-[#0b1220]"
        }
        ${className}
      `}
    >
      <span>{enabled ? "Suara aktif" : "Suara mati"}</span>
    </button>
  );
}
