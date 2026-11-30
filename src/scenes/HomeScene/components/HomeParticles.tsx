import React from "react";

// Colorful floating particles: Petals (pink/rose), Anemo sparkles (teal), Geo stardust (gold)
const PETALS = [
  { top: "12%", left: "8%", size: 10, dur: "7s", delay: "0s", color: "#f472b6", rot: "25deg" },
  { top: "22%", left: "45%", size: 8, dur: "8.5s", delay: "1.5s", color: "#fb7185", rot: "-15deg" },
  { top: "35%", left: "15%", size: 12, dur: "6.8s", delay: "0.8s", color: "#f472b6", rot: "40deg" },
  { top: "48%", left: "80%", size: 9, dur: "9s", delay: "2.3s", color: "#fda4af", rot: "-30deg" },
  { top: "65%", left: "25%", size: 11, dur: "7.5s", delay: "1.1s", color: "#fb7185", rot: "15deg" },
  { top: "78%", left: "70%", size: 8, dur: "8s", delay: "3s", color: "#f472b6", rot: "-20deg" },
];

const ELEMENTAL_SPARKLES = [
  { top: "16%", left: "32%", size: 5, dur: "3.2s", color: "#2dd4bf" }, // Anemo
  { top: "28%", left: "78%", size: 6, dur: "2.8s", color: "#fbbf24" }, // Geo
  { top: "42%", left: "62%", size: 5, dur: "3.6s", color: "#f87171" }, // Pyro
  { top: "58%", left: "12%", size: 6, dur: "4s", color: "#c084fc" },   // Electro
  { top: "70%", left: "88%", size: 5, dur: "3.4s", color: "#38bdf8" }, // Hydro
  { top: "82%", left: "40%", size: 6, dur: "2.9s", color: "#fbbf24" }, // Geo
];

export function HomeParticles() {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden select-none z-[var(--z-foreground)]">
      {/* 1. Floating Wind-Blown Flower Petals */}
      {PETALS.map((petal, i) => (
        <span
          key={`petal-${i}`}
          className="absolute opacity-80 animate-pulse pointer-events-none"
          style={{
            top: petal.top,
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 1.5}px`,
            backgroundColor: petal.color,
            borderRadius: "60% 0 60% 0",
            transform: `rotate(${petal.rot})`,
            boxShadow: `0 0 8px ${petal.color}`,
            animationDuration: petal.dur,
            animationDelay: petal.delay,
          }}
        />
      ))}

      {/* 2. Glowing Elemental Magic Sparkles */}
      {ELEMENTAL_SPARKLES.map((sparkle, i) => (
        <span
          key={`sparkle-${i}`}
          className="absolute rounded-full animate-ping pointer-events-none"
          style={{
            top: sparkle.top,
            left: sparkle.left,
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
            backgroundColor: sparkle.color,
            boxShadow: `0 0 12px ${sparkle.color}`,
            animationDuration: sparkle.dur,
          }}
        />
      ))}
    </div>
  );
}
