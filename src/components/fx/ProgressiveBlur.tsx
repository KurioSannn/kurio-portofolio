"use client";

import type { CSSProperties } from "react";

/** Eight masked layers adapted from ibelick/motion-primitives (MIT). */
export function ProgressiveBlur({ position }: { position: "top" | "bottom" }) {
  const count = 8;
  return (
    <div className={`viewport-blur viewport-blur-${position}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const stops = [i, i + 1, i + 2, i + 3].map((n, j) =>
          `rgba(255,255,255,${j === 1 || j === 2 ? 1 : 0}) ${(n / (count + 1)) * 100}%`
        );
        const mask = `linear-gradient(${position === "top" ? 0 : 180}deg,${stops.join(",")})`;
        const style: CSSProperties = {
          maskImage: mask, WebkitMaskImage: mask,
          backdropFilter: `blur(${i * 0.6}px)`,
          WebkitBackdropFilter: `blur(${i * 0.6}px)`,
        };
        return <span key={i} style={style} />;
      })}
    </div>
  );
}

export function ViewportAtmosphere() {
  return <><ProgressiveBlur position="top" /><ProgressiveBlur position="bottom" /></>;
}
