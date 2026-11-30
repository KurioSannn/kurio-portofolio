import React from "react";

export interface HomeBackgroundProps {
  skyRef?: React.RefObject<HTMLDivElement | null>;
  mountainsRef?: React.RefObject<HTMLDivElement | null>;
  cloudsRef?: React.RefObject<HTMLDivElement | null>;
}

export function HomeBackground({ skyRef, mountainsRef, cloudsRef }: HomeBackgroundProps) {
  return (
    <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden select-none z-[var(--z-background)]">
      {/* 1. VIBRANT SKY GRADIENT & SUN (Layer 01 Far Plane) */}
      <div ref={skyRef} className="absolute -inset-4">
        <div className="absolute inset-0 bg-gradient-to-b from-[#131738] via-[#321c47] via-50% via-[#6e2b4d] via-70% to-[#c2623a]" />

        {/* Radiant Celestial Sun / Star Orb */}
        <div className="absolute top-[32%] left-[55%] -translate-x-1/2 w-[420px] h-[420px] rounded-full bg-[radial-gradient(circle,_rgba(254,215,102,0.65)_0%,_rgba(245,158,11,0.35)_40%,_transparent_75%)] blur-2xl pointer-events-none" />
        <div className="absolute top-[38%] left-[55%] -translate-x-1/2 w-48 h-48 rounded-full bg-gradient-to-t from-[#fef08a] to-[#fed7aa] shadow-[0_0_80px_rgba(254,240,138,0.8)] opacity-90" />

        {/* Constellations in Sky */}
        <div className="absolute top-0 left-0 right-0 h-1/2 opacity-90">
          <svg width="100%" height="100%" className="w-full h-full">
            <line x1="12%" y1="18%" x2="22%" y2="26%" stroke="rgba(254,215,102,0.35)" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="22%" y1="26%" x2="32%" y2="15%" stroke="rgba(254,215,102,0.35)" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="72%" y1="12%" x2="82%" y2="22%" stroke="rgba(254,215,102,0.35)" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="82%" y1="22%" x2="92%" y2="16%" stroke="rgba(254,215,102,0.35)" strokeWidth="1.2" strokeDasharray="3 3" />

            <circle cx="12%" cy="18%" r="2.5" fill="#fff" className="animate-pulse" />
            <circle cx="22%" cy="26%" r="3.5" fill="var(--color-element-geo)" className="animate-pulse" style={{ animationDuration: "2.8s" }} />
            <circle cx="32%" cy="15%" r="2.5" fill="#fff" className="animate-pulse" style={{ animationDuration: "2.2s" }} />
            <circle cx="48%" cy="10%" r="3" fill="var(--color-element-anemo)" className="animate-pulse" style={{ animationDuration: "3.6s" }} />
            <circle cx="72%" cy="12%" r="2.5" fill="#fff" className="animate-pulse" style={{ animationDuration: "2.4s" }} />
            <circle cx="82%" cy="22%" r="3.5" fill="var(--color-element-geo)" className="animate-pulse" style={{ animationDuration: "3.2s" }} />
            <circle cx="92%" cy="16%" r="2" fill="#fff" />
          </svg>
        </div>
      </div>

      {/* 2. DISTANT FLOATING ISLANDS & MOUNTAINS (Layer 02 Environment) */}
      <div ref={mountainsRef} className="absolute -bottom-2 -left-6 -right-6 h-[54%]">
        <svg viewBox="0 0 1440 380" preserveAspectRatio="none" className="w-full h-full">
          {/* Far Mountain Ridges */}
          <path
            fill="#301c40"
            opacity="0.85"
            d="M0,210L60,195C120,180,240,150,360,165C480,180,600,240,720,225C840,210,960,120,1080,130C1200,140,1320,210,1380,230L1440,250L1440,380L0,380Z"
          />

          {/* Floating Island Left */}
          <ellipse cx="220" cy="140" rx="95" ry="26" fill="#2d1c3a" />
          <polygon points="125,140 315,140 220,210" fill="#231530" />
          <path d="M140,138 Q220,130 300,138" stroke="#4ade80" strokeWidth="4" fill="none" opacity="0.6" />

          {/* Floating Island Right */}
          <ellipse cx="1180" cy="115" rx="120" ry="30" fill="#2d1c3a" />
          <polygon points="1060,115 1300,115 1180,195" fill="#231530" />
          <path d="M1080,113 Q1180,105 1280,113" stroke="#4ade80" strokeWidth="4" fill="none" opacity="0.6" />

          {/* Midground Mountain Layer */}
          <path
            fill="#1d1633"
            d="M0,250L48,235C96,220,192,200,288,205C384,210,480,245,576,230C672,215,768,160,864,168C960,175,1056,235,1152,248C1248,260,1344,220,1392,200L1440,180L1440,380L0,380Z"
          />

          {/* Near Mountain Base */}
          <path
            fill="#0f1124"
            d="M0,310L60,295C120,280,240,250,360,265C480,280,600,320,720,310C840,300,960,260,1080,270C1200,280,1320,310,1380,320L1440,330L1440,380L0,380Z"
          />
        </svg>
      </div>

      {/* 3. LUSH ANIME SUNSET CLOUDS (Layer 03 Midground Clouds) */}
      <div ref={cloudsRef} className="absolute bottom-14 -left-6 -right-6 h-52 pointer-events-none opacity-90">
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="w-full h-full">
          <path
            fill="url(#cloudGrad1)"
            opacity="0.65"
            d="M0,130 Q120,80 240,120 Q360,70 520,110 Q680,60 840,110 Q1000,70 1180,120 Q1340,80 1440,110 L1440,200 L0,200 Z"
          />
          <path
            fill="url(#cloudGrad2)"
            opacity="0.85"
            d="M0,150 Q160,110 320,140 Q480,100 680,135 Q880,100 1080,140 Q1280,110 1440,130 L1440,200 L0,200 Z"
          />
          <defs>
            <linearGradient id="cloudGrad1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f472b6" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#831843" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="cloudGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#ea580c" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#0f1124" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Ground Base Fog */}
      <div className="absolute bottom-0 left-0 right-0 h-36 bg-gradient-to-t from-[#0b0e1b] via-[#0b0e1b]/80 to-transparent pointer-events-none" />
    </div>
  );
}
