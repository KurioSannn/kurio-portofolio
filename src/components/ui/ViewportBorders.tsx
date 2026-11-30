import React from "react";

const corners = [
  { position: "top-2 left-2 sm:top-4 sm:left-4", direction: "top-left" },
  { position: "top-2 right-2 sm:top-4 sm:right-4", direction: "top-right" },
  { position: "bottom-2 left-2 sm:bottom-4 sm:left-4", direction: "bottom-left" },
  { position: "bottom-2 right-2 sm:bottom-4 sm:right-4", direction: "bottom-right" },
] as const;

export function ViewportBorders() {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      {corners.map(({ position, direction }) => (
        <div
          key={direction}
          className={`screen-corner-decor screen-corner-decor--${direction} ${position}`}
        />
      ))}
    </div>
  );
}
