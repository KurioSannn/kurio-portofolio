import React from "react";
import { FantasyFrame } from "@/components/ui";

export function HomeHeroSubject() {
  return (
    <div className="relative flex items-center justify-center select-none w-full max-w-[460px] sm:max-w-[500px]">
      {/* 1. MAGNIFICENT CELESTIAL SUN / HALO AURA */}
      <div className="absolute w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] rounded-full bg-[radial-gradient(circle,_rgba(251,191,36,0.35)_0%,_rgba(244,114,182,0.2)_45%,_transparent_72%)] blur-2xl pointer-events-none animate-pulse" style={{ animationDuration: "3.5s" }} />

      {/* 2. ROTATING TEYVAT ASTROLOGICAL SUNDIAL / CONSTELLATION RING */}
      <div className="absolute w-[340px] h-[340px] sm:w-[430px] sm:h-[430px] rounded-full border-2 border-[rgba(251,191,36,0.4)] border-dashed animate-spin pointer-events-none" style={{ animationDuration: "50s" }} />
      <div className="absolute w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] rounded-full border border-[rgba(45,212,191,0.4)] pointer-events-none" />

      {/* 3. FOUR ORBITING ELEMENTAL ORBS (Anemo, Geo, Pyro, Electro) */}
      <div className="absolute top-2 left-12 w-5 h-5 rounded-full bg-[#2dd4bf] shadow-[0_0_16px_#2dd4bf] animate-bounce" style={{ animationDuration: "3s" }} />
      <div className="absolute top-8 right-10 w-5 h-5 rounded-full bg-[#fbbf24] shadow-[0_0_16px_#fbbf24] animate-bounce" style={{ animationDuration: "3.6s", animationDelay: "0.8s" }} />
      <div className="absolute bottom-16 left-6 w-4 h-4 rounded-full bg-[#f87171] shadow-[0_0_14px_#f87171] animate-bounce" style={{ animationDuration: "4s", animationDelay: "1.2s" }} />
      <div className="absolute bottom-12 right-12 w-4 h-4 rounded-full bg-[#c084fc] shadow-[0_0_14px_#c084fc] animate-bounce" style={{ animationDuration: "3.2s", animationDelay: "0.5s" }} />

      {/* 4. MAIN CHARACTER SPLASH COMPOSITION (Layer 04) */}
      <div className="relative z-[2] w-full flex flex-col items-center">
        {/* Character Visual Stage Frame */}
        <FantasyFrame
          model="grand"
          glow={true}
          className="w-full bg-gradient-to-b from-[#1c1d42]/95 via-[#231535]/95 to-[#101426]/95 border-2 border-[var(--color-accent-gold)] p-4 sm:p-6 shadow-[0_0_40px_rgba(251,191,36,0.35)]"
        >
          {/* Header 5-Star Character Banner */}
          <div className="flex items-center justify-between pb-3 border-b border-[var(--color-border-subtle)]">
            <div className="flex items-center gap-1.5">
              <span className="text-small text-[var(--color-element-geo)]">✦✦✦✦✦</span>
              <span className="text-micro font-display text-[#fef08a] font-semibold tracking-wider">
                5★ ARTISAN
              </span>
            </div>
            <span className="px-2 py-0.5 rounded-[var(--radius-subtle)] bg-[#0d1624] border border-[var(--color-border-subtle)] text-micro font-display text-[#2dd4bf] tracking-widest uppercase">
              ANEMO &bull; GEO
            </span>
          </div>

          {/* Hero Character Illustration Graphic (Bespoke Vector Silhouette / Splash Art) */}
          <div className="relative w-full h-[260px] sm:h-[310px] my-3 rounded-[var(--radius-panel)] overflow-hidden bg-gradient-to-b from-[#1e1b4b] via-[#31173d] to-[#0c0f1d] flex items-center justify-center border border-[var(--color-border-subtle)]">
            {/* Background Magic Circle */}
            <svg
              viewBox="0 0 300 300"
              className="absolute inset-0 w-full h-full opacity-35 animate-spin pointer-events-none"
              style={{ animationDuration: "90s" }}
            >
              <circle cx="150" cy="150" r="120" stroke="#f59e0b" strokeWidth="1.5" fill="none" strokeDasharray="6 4" />
              <polygon points="150,30 254,210 46,210" stroke="#2dd4bf" strokeWidth="1" fill="none" />
              <polygon points="150,270 46,90 254,90" stroke="#f59e0b" strokeWidth="1" fill="none" />
            </svg>

            {/* Illustrated Anime Adventurer / Traveler Silhouette with Glowing Trim & Cape */}
            <svg
              viewBox="0 0 200 280"
              className="relative z-[2] h-[92%] w-auto filter drop-shadow-[0_0_18px_rgba(251,191,36,0.5)]"
            >
              {/* Magic Elemental Swirl behind character */}
              <path
                d="M30,220 Q100,140 170,220 Q120,260 30,220 Z"
                fill="url(#anemoSwirl)"
                opacity="0.75"
              />

              {/* Stone Cliff Outcrop Base */}
              <path
                d="M20,260 L180,260 L160,230 L110,235 L80,225 L40,245 Z"
                fill="#1f1d38"
                stroke="#d7b66f"
                strokeWidth="1.5"
              />

              {/* Flowing Anime Cape / Scarf (Wind-blown) */}
              <path
                d="M80,85 C50,110 30,160 25,225 C45,210 70,200 85,190 C70,160 75,120 80,85 Z"
                fill="url(#capeGrad)"
                stroke="#fbbf24"
                strokeWidth="1.2"
              />

              {/* Character Torso & Adventurer Coat */}
              <path
                d="M85,85 L115,85 L125,145 L130,200 L95,200 L75,145 Z"
                fill="#272747"
                stroke="#fef08a"
                strokeWidth="1.2"
              />
              {/* Golden Chest Armor / Crest Plate */}
              <polygon points="100,90 110,105 100,120 90,105" fill="#f59e0b" stroke="#fff" strokeWidth="0.8" />

              {/* Character Legs in Boots */}
              <path d="M85,195 L80,240 L95,242 L98,198 Z" fill="#18182b" />
              <path d="M110,195 L115,240 L130,242 L122,198 Z" fill="#18182b" />

              {/* Character Head & Anime Hair */}
              <circle cx="100" cy="58" r="18" fill="#ffd1b3" />
              {/* Spiky Anime Hair with Golden Highlights */}
              <path
                d="M82,54 C75,40 90,26 102,28 C115,26 130,40 124,56 C120,48 114,44 105,45 C96,44 90,48 82,54 Z"
                fill="#fde047"
                stroke="#ca8a04"
                strokeWidth="1"
              />
              <path d="M82,54 L88,68 L94,56 L102,68 L108,56 L118,68 L122,54" fill="#fde047" />

              {/* Glowing Starlight Sword / Elemental Catalyst in Hand */}
              <line x1="125" y1="120" x2="165" y2="70" stroke="#fef08a" strokeWidth="4" strokeLinecap="round" />
              <line x1="125" y1="120" x2="165" y2="70" stroke="#2dd4bf" strokeWidth="2" strokeLinecap="round" />
              {/* Sword Crossguard Star */}
              <polygon points="135,115 140,110 135,105 130,110" fill="#f59e0b" />
              {/* Blade Starlight Flare */}
              <circle cx="165" cy="70" r="6" fill="#fff" className="animate-ping" style={{ animationDuration: "2s" }} />

              {/* Gradients */}
              <defs>
                <linearGradient id="capeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#831843" />
                  <stop offset="50%" stopColor="#db2777" />
                  <stop offset="100%" stopColor="#f43f5e" />
                </linearGradient>
                <linearGradient id="anemoSwirl" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#0284c7" stopOpacity="0.2" />
                </linearGradient>
              </defs>
            </svg>

            {/* Foreground Cloud Puff & Sparkles Overlap */}
            <div className="absolute -bottom-2 -left-2 -right-2 h-14 bg-gradient-to-t from-[#101426] via-[#101426]/75 to-transparent pointer-events-none" />
          </div>

          {/* Character Stats & Title Inscription */}
          <div className="pt-2 text-center">
            <h3 className="text-h2 font-display text-[#fef08a] font-semibold tracking-wide filter drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]">
              ELIB &bull; CREATIVE ARTISAN
            </h3>
            <p className="text-micro font-display text-[var(--color-text-secondary)] tracking-widest uppercase mt-0.5">
              Code Architect &bull; 2D World Crafter &bull; Level 99
            </p>
          </div>
        </FantasyFrame>
      </div>
    </div>
  );
}
