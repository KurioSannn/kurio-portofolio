import React from "react";

export function HomeForeground() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden select-none z-[var(--z-foreground)]">
      {/* 1. Ambient Optical Depth Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(9,14,24,0.65)_100%)]" />

      {/* 2. Bottom Atmospheric Ground Mist */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0f1d] via-[#0a0f1d]/60 to-transparent" />
    </div>
  );
}
