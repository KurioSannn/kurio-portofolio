"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "motion/react";
import { triggerFrostEdge } from "@/lib/frostEdge";
import { triggerPageShake } from "@/lib/shakeEffect";
import { getThemeEffectStrength, isThemeTransitionActive } from "@/lib/themeTransition";
import { createKurioKExtrudeGeometry } from "./kurioKShape";
import type { ThemeMode } from "@/types/scene";

type ExtendedThemeMode = ThemeMode | "light-blue";

export interface KurioBlackHole3DProps {
  theme: ExtendedThemeMode;
  reducedMotion?: boolean;
  className?: string;
  onReady?: () => void;
  onTechSelect?: (item: OrbitTechSelection) => void;
  orbitExclusionRef?: React.RefObject<HTMLDivElement | null>;
}

interface OrbitTechItem {
  id: string;
  name: string;
  role: string;
  ring: "inner" | "outer";
  lightFile: string;
  kosmikFile: string;
  invertKosmik?: boolean;
}

const ORBIT_TECH_STACK = [
  // Inner Orbit (8): Game Engine, Web Spatial 3D & Interface Craft
  { id: "godot", name: "Godot 4", role: "Engine Gim Utama", ring: "inner", lightFile: "godot-engine-default.svg", kosmikFile: "godot-engine-default.svg" },
  { id: "react", name: "React", role: "Antarmuka Interaktif", ring: "inner", lightFile: "react-light.svg", kosmikFile: "react-dark.svg" },
  { id: "nextjs", name: "Next.js", role: "Arsitektur Web", ring: "inner", lightFile: "next-js-default.svg", kosmikFile: "next-js-default.svg", invertKosmik: true },
  { id: "typescript", name: "TypeScript", role: "Kode Tipe Aman", ring: "inner", lightFile: "typescript-default.svg", kosmikFile: "typescript-default.svg" },
  { id: "threejs", name: "Three.js", role: "Grafika Ruang 3D", ring: "inner", lightFile: "three-js-light.svg", kosmikFile: "three-js-dark.svg" },
  { id: "tailwind", name: "Tailwind CSS", role: "Sistem Desain UI", ring: "inner", lightFile: "tailwind-css-default.svg", kosmikFile: "tailwind-css-default.svg" },
  { id: "figma", name: "Figma", role: "Perancangan UI dan UX", ring: "inner", lightFile: "figma-default.svg", kosmikFile: "figma-default.svg" },
  { id: "vite", name: "Vite", role: "Perkakas Rakit Cepat", ring: "inner", lightFile: "vite-default.svg", kosmikFile: "vite-default.svg" },

  // Outer Orbit (8): Core Language, AI, Backend, Database & Production Cloud
  { id: "javascript", name: "JavaScript", role: "Logika Web Dinamis", ring: "outer", lightFile: "javascript-default.svg", kosmikFile: "javascript-default.svg" },
  { id: "python", name: "Python", role: "Otomasi dan AI", ring: "outer", lightFile: "python-default.svg", kosmikFile: "python-default.svg" },
  { id: "laravel", name: "Laravel", role: "Layanan Backend Web", ring: "outer", lightFile: "laravel-default.svg", kosmikFile: "laravel-default.svg" },
  { id: "php", name: "PHP", role: "Fondasi Server Web", ring: "outer", lightFile: "php-light.svg", kosmikFile: "php-dark.svg" },
  { id: "supabase", name: "Supabase", role: "Basis Data Awan", ring: "outer", lightFile: "supabase-default.svg", kosmikFile: "supabase-default.svg" },
  { id: "postgresql", name: "PostgreSQL", role: "Basis Data Relasional", ring: "outer", lightFile: "postgresql-default.svg", kosmikFile: "postgresql-default.svg" },
  { id: "git", name: "Git", role: "Kontrol Versi Kode", ring: "outer", lightFile: "git-default.svg", kosmikFile: "git-default.svg" },
  { id: "vercel", name: "Vercel", role: "Infrastruktur Produksi", ring: "outer", lightFile: "vercel-light.svg", kosmikFile: "vercel-dark.svg" },
] as const satisfies readonly OrbitTechItem[];

type OrbitTech = (typeof ORBIT_TECH_STACK)[number];
export type OrbitTechSelection = Pick<OrbitTech, "id" | "name" | "role">;

const HORIZON_RADIUS = 0.916;
const DISK_INNER_RADIUS = 0.935;
const DAY_DISK_RADIUS = 4.42;
const KOSMIK_DISK_RADIUS = 5.55;
const SOLAR_DISK_VISIBLE_RADIUS = DISK_INNER_RADIUS + (DAY_DISK_RADIUS - DISK_INNER_RADIUS) * 0.87;
const KOSMIK_DISK_VISIBLE_RADIUS = DISK_INNER_RADIUS + (KOSMIK_DISK_RADIUS - DISK_INNER_RADIUS) * 0.95;
const HALO_INNER_RADIUS = 0.914;
const DAY_HALO_RADIUS = 2.39;
const KOSMIK_HALO_RADIUS = 3.36;
const MONOGRAM_SCALE = 0.272;
const SPIRAL_DURATION = 780;
const RETURN_DELAY = 940;
const RETURN_DURATION = 360;
const ORBIT_TILT = -0.13;

function withThemeReveal(fragmentShader: string) {
  return `uniform float uThemeReveal;\n${fragmentShader.replace("void main()", "void renderThemeEffect()")}\nvoid main() { renderThemeEffect(); gl_FragColor.a *= uThemeReveal; }`;
}

/** Deterministic pseudo-random helper in [0, 1) so particle buffers are pure. */
function deterministicUnit(index: number, channel: number): number {
  const x = Math.sin((index + 1) * 12.9898 + channel * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

interface InteractionState {
  dragging: boolean;
  downX: number;
  downY: number;
  downTime: number;
  prevX: number;
  prevY: number;
  rotX: number;
  rotY: number;
  velX: number;
  velY: number;
  hoverX: number;
  hoverY: number;
}

const SOLAR_PALETTE = /* glsl */ `
  const vec3 SOLAR_WHITE = vec3(255.0, 251.0, 235.0) / 255.0;
  const vec3 SOLAR_YELLOW = vec3(253.0, 230.0, 138.0) / 255.0;
  const vec3 SOLAR_GOLD = vec3(245.0, 158.0, 11.0) / 255.0;
  const vec3 SOLAR_ORANGE = vec3(234.0, 88.0, 12.0) / 255.0;
  const vec3 SOLAR_BRONZE = vec3(124.0, 45.0, 18.0) / 255.0;
`;

const AZURE_PALETTE = /* glsl */ `
  const vec3 AZURE_WHITE = vec3(239.0, 246.0, 255.0) / 255.0;
  const vec3 AZURE_SKY = vec3(125.0, 211.0, 252.0) / 255.0;
  const vec3 AZURE_ELECTRIC = vec3(0.0, 176.0, 255.0) / 255.0;
  const vec3 AZURE_ROYAL = vec3(66.0, 133.0, 244.0) / 255.0;
  const vec3 AZURE_COBALT = vec3(26.0, 115.0, 232.0) / 255.0;
  const vec3 AZURE_ABYSS = vec3(15.0, 23.0, 42.0) / 255.0;
`;

const JOVIAN_CLOUDS_GLSL = /* glsl */ `
  const vec3 JOVIAN_CREAM = vec3(254.0, 243.0, 199.0) / 255.0;
  const vec3 JOVIAN_AMBER = vec3(217.0, 119.0, 6.0) / 255.0;
  const vec3 JOVIAN_SIENNA = vec3(154.0, 52.0, 18.0) / 255.0;

  vec4 jovianClouds(float radius, float angle, float time) {
    float drift = 0.13 + 0.34 * (1.0 - radius) * (1.0 - radius);
    float flow = angle - time * drift;
    float broad = 0.5 + 0.5 * sin(flow * 3.0 + radius * 11.0);
    float strands = 0.5 + 0.5 * sin(flow * 2.0 + radius * 34.0 + broad * 4.8);
    float shade = mix(broad, strands, 0.47);
    vec3 cloud = mix(SOLAR_BRONZE, JOVIAN_SIENNA, smoothstep(0.10, 0.36, shade));
    cloud = mix(cloud, JOVIAN_AMBER, smoothstep(0.26, 0.51, shade));
    cloud = mix(cloud, SOLAR_GOLD, smoothstep(0.43, 0.70, shade));
    cloud = mix(cloud, JOVIAN_CREAM, smoothstep(0.54, 0.84, shade));
    float density = smoothstep(0.19, 0.84, shade) * (0.53 + 0.47 * broad);
    return vec4(cloud, density);
  }
`;

const GAUSSIAN_GLSL = /* glsl */ `
  float gaussian(float distanceFromPeak) {
    return exp(-distanceFromPeak * distanceFromPeak);
  }
`;

const BLEND_THEME_GLSL = /* glsl */ `
  vec4 blendThreeThemes(
    vec3 solarCol,
    float solarAlpha,
    vec3 blueCol,
    float blueAlpha,
    vec3 kosmikCol,
    float kosmikAlpha,
    vec3 weights
  ) {
    float finalAlpha = solarAlpha * weights.x + blueAlpha * weights.y + kosmikAlpha * weights.z;
    if (finalAlpha < 0.004) return vec4(0.0);
    vec3 premul = solarCol * (solarAlpha * weights.x)
                + blueCol * (blueAlpha * weights.y)
                + kosmikCol * (kosmikAlpha * weights.z);
    return vec4(premul / finalAlpha, finalAlpha);
  }
`;

const DISK_VERTEX_SHADER = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const DISK_FRAGMENT_SHADER = /* glsl */ `
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  ${JOVIAN_CLOUDS_GLSL}
  ${GAUSSIAN_GLSL}
  ${BLEND_THEME_GLSL}
  uniform float uTime;
  uniform vec3 uThemeWeights;
  uniform float uBurst;
  uniform float uBurstPhase;
  varying vec3 vPos;

  void main() {
    float r = length(vPos.xy);
    const float innerR = ${DISK_INNER_RADIUS.toFixed(3)};
    const float dayR = ${DAY_DISK_RADIUS.toFixed(2)};
    const float kosmikR = ${KOSMIK_DISK_RADIUS.toFixed(2)};
    if (r < innerR) discard;

    bool useSolar = uThemeWeights.x > 0.002 && r < ${SOLAR_DISK_VISIBLE_RADIUS.toFixed(5)};
    bool useBlue = uThemeWeights.y > 0.002 && r < dayR;
    bool useKosmik = uThemeWeights.z > 0.002 && r < ${KOSMIK_DISK_VISIBLE_RADIUS.toFixed(5)};
    if (!useSolar && !useBlue && !useKosmik) discard;

    float normR = clamp((r - innerR) / (kosmikR - innerR), 0.0, 1.0);
    float lightNormR = clamp((r - innerR) / (dayR - innerR), 0.0, 1.0);
    float angle = atan(vPos.y, vPos.x);

    float lightFade = 0.0;
    vec3 lightCol = vec3(0.0);
    if (useSolar) {
      vec4 cloud = jovianClouds(lightNormR, angle, uTime);
      float innerFade = smoothstep(0.0, 0.025, lightNormR);
      float outerFade = (1.0 - smoothstep(0.12, 0.87, lightNormR)) * (1.0 - smoothstep(0.70, 1.0, lightNormR));
      float lightSide = 0.81 + 0.27 * cos(angle + 0.46);
      float hotRim = exp(-lightNormR * 16.0) * (0.58 + uBurst * 0.7);
      float shock = uBurst > 0.002 ? gaussian((lightNormR - uBurstPhase * 0.92) * 22.0) * uBurst * 1.75 : 0.0;
      float threadPhase = lightNormR * 172.0 + sin(angle * 3.0 + lightNormR * 8.0) * 1.4 - uTime * 1.1;
      float threads = 1.0 - smoothstep(0.10, 0.10 + max(fwidth(threadPhase), 0.08), abs(sin(threadPhase)));
      lightFade = clamp((cloud.a * 1.15 + hotRim + shock + threads * 0.24) * lightSide * innerFade * outerFade, 0.0, 0.98);
      lightCol = mix(cloud.rgb, SOLAR_YELLOW, clamp(hotRim * 0.75, 0.0, 0.8));
      lightCol = mix(lightCol, SOLAR_WHITE, threads * 0.70);
      lightCol = mix(lightCol, SOLAR_WHITE, clamp(shock * 0.6, 0.0, 0.9));
    }

    float blueFade = 0.0;
    vec3 blueCol = vec3(0.0);
    float kosmikAlpha = 0.0;
    vec3 kosmikCol = vec3(0.0);
    if (useBlue || useKosmik) {
      float theta = angle + normR * 4.2 - uTime * (0.39 - normR * 0.18);
      float flow = sin(theta * 3.0 + normR * 8.0);
      float eddy = cos(theta * 5.0 - normR * 13.0 + flow * 1.15);
      float wisps = 0.5 + 0.5 * flow * eddy;

      if (useBlue) {
        float filament = 0.5 + 0.5 * sin(lightNormR * 142.0 - uTime * 1.48 + flow * 2.4);
        float band = 0.5 + 0.5 * cos(lightNormR * 66.0 + uTime * 0.88 + eddy * 2.8);
        float sharpFilamentsB = filament * filament;
        float trackMaskB = clamp(sharpFilamentsB * 0.67 + band * band * 0.40 + wisps * 0.25, 0.0, 1.32);
        float innerBlueFade = smoothstep(0.0, 0.020, lightNormR);
        float outerBlueFade = (1.0 - smoothstep(0.15, 1.0, lightNormR)) * (1.0 - smoothstep(0.80, 1.0, lightNormR));

        float dopplerBlue = 0.60 + 0.60 * smoothstep(-0.85, 0.92, cos(angle + 0.46));
        float innerNeckBlue = exp(-lightNormR * 14.8) * (1.46 + uBurst * 0.86);
        float crispShockBlue = uBurst > 0.002 ? gaussian((lightNormR - uBurstPhase * 0.95) * 26.0) * uBurst * 2.08 : 0.0;

        float blueIntensity = (0.12 + trackMaskB * 0.90 + innerNeckBlue + crispShockBlue) * dopplerBlue * innerBlueFade * outerBlueFade;
        blueFade = clamp(blueIntensity * 1.27, 0.0, 0.98);

        float heatBlue = clamp(sharpFilamentsB * 0.65 + wisps * 0.40 + innerNeckBlue * 0.52, 0.0, 1.0);
        vec3 diskBlue = mix(AZURE_COBALT, AZURE_ROYAL, smoothstep(0.20, 0.64, trackMaskB));
        blueCol = mix(diskBlue, AZURE_ELECTRIC, smoothstep(0.33, 0.75, heatBlue) * 0.72);
        blueCol = mix(blueCol, AZURE_SKY, smoothstep(0.42, 0.81, heatBlue) * 0.84);
        float frost = smoothstep(0.38, 0.91, sharpFilamentsB * 0.63 + wisps * 0.38 + innerNeckBlue * 0.35);
        vec3 iceWhite = mix(AZURE_WHITE, vec3(1.0), smoothstep(0.60, 1.0, frost));
        blueCol = mix(blueCol, iceWhite, clamp(frost * 0.89 + crispShockBlue * 0.72, 0.0, 0.99));
      }

      if (useKosmik) {
        float ringBands = 0.46 + 0.54 * sin(normR * 72.0 - uTime * 1.25 + flow * 2.30);
        float hairlines = 0.52 + 0.48 * sin(normR * 128.0 + uTime * 0.72 + eddy * 2.1);
        float swirl = mix(ringBands, wisps, 0.38) * mix(1.0, hairlines, 0.52);

        float innerFade = smoothstep(0.0, 0.025, normR);
        float edge = 1.0 - smoothstep(0.05, 0.95, normR);
        float outerFade = edge * edge * (1.0 - smoothstep(0.82, 1.0, normR));
        float doppler = 0.84 + 0.24 * cos(angle + 0.42);
        float photonPeak = exp(-normR * 15.5) * (1.38 + uBurst * 0.72);
        float midRidge = gaussian((normR - 0.16) * 9.0) * 0.42;
        float shockWave = uBurst > 0.002 ? gaussian((normR - uBurstPhase * 1.05) * 18.0) * uBurst * 1.65 : 0.0;
        float kosmikIntensity = (swirl * 0.78 + photonPeak + midRidge + shockWave) * doppler * innerFade * outerFade;
        kosmikAlpha = clamp(kosmikIntensity * 0.97, 0.0, 0.98);

        vec3 kosmikCore = vec3(0.99, 0.996, 1.0);
        vec3 kosmikIce = vec3(0.52, 0.84, 0.99);
        vec3 kosmikMid = vec3(0.78, 0.90, 1.0);
        vec3 kosmikOuter = vec3(0.16, 0.36, 0.76);
        kosmikCol = mix(kosmikCore, kosmikMid, smoothstep(0.0, 0.28, normR));
        kosmikCol = mix(kosmikCol, kosmikIce, smoothstep(0.16, 0.54, normR) * 0.64);
        kosmikCol = mix(kosmikCol, kosmikOuter, smoothstep(0.52, 0.96, normR));
        kosmikCol = mix(kosmikCol, vec3(1.0), clamp(hairlines * wisps * 0.38 + shockWave * 0.60, 0.0, 0.84));
      }
    }

    vec4 blended = blendThreeThemes(lightCol, lightFade, blueCol, blueFade, kosmikCol, kosmikAlpha, uThemeWeights);
    if (blended.a < 0.005) discard;
    gl_FragColor = blended;
  }
`;

const HALO_VERTEX_SHADER = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HALO_FRAGMENT_SHADER = /* glsl */ `
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  ${JOVIAN_CLOUDS_GLSL}
  ${GAUSSIAN_GLSL}
  ${BLEND_THEME_GLSL}
  uniform float uTime;
  uniform vec3 uThemeWeights;
  uniform float uBurst;
  varying vec3 vPos;

  void main() {
    float r = length(vPos.xy);
    const float dayHaloR = ${DAY_HALO_RADIUS.toFixed(2)};
    if (r < ${HALO_INNER_RADIUS.toFixed(3)}) discard;
    bool useDay = (uThemeWeights.x > 0.002 || uThemeWeights.y > 0.002) && r < dayHaloR;
    bool useKosmik = uThemeWeights.z > 0.002 && r < ${KOSMIK_HALO_RADIUS.toFixed(2)};
    if (!useDay && !useKosmik) discard;

    float angle = atan(vPos.y, vPos.x);
    float doppler = 0.86 + 0.20 * cos(angle + 0.42);
    float eqFlare = 1.0 + 0.86 * exp(-vPos.y * vPos.y * 1.48);
    vec2 lensCoord = vec2(vPos.x / eqFlare, vPos.y * 0.95);
    float lensR = length(lensCoord);
    float lensNorm = clamp((lensR - 0.925) / 1.75, 0.0, 1.0);
    float polarMask = 0.44 + 0.56 * abs(sin(angle));
    float lensTwist = sin(angle * 2.0);
    float arcWave = 0.5 + 0.5 * sin(lensR * 32.0 - uTime * 0.60 + lensTwist * 1.45);
    float dayFalloff = smoothstep(0.98, 1.25, r) * (1.0 - smoothstep(1.42, dayHaloR, r));
    float cloudRadius = clamp((r - 0.98) / (dayHaloR - 0.98), 0.0, 1.0);
    float arcHighlights = smoothstep(0.66, 1.0, arcWave);

    // 1. SOLAR BRANCH: Photon rings and golden gravitational lensing arcs.
    float lightAlpha = 0.0;
    vec3 lightCol = vec3(0.0);
    if (useDay && uThemeWeights.x > 0.002) {
      float lightDoppler = 0.72 + 0.38 * cos(angle + 0.46);
      float obsidianLip = gaussian((r - 0.922) * 66.0) * 0.92;
      float sharpWhitePhoton = gaussian((r - 0.949) * 80.0) * (1.85 + uBurst * 1.15);
      float opticalGoldCorona = gaussian((r - 1.008) * 62.0) * (1.22 + uBurst * 0.68);
      float outerLensRing = gaussian((r - 1.135) * 25.0) * (0.36 + uBurst * 0.42)
                          * (0.85 + 0.15 * cos(angle * 2.0 - uTime * 0.75));

      float softLensLines = 0.64 + 0.36 * arcWave;
      float lightBellArch = (
        gaussian((lensR - 1.08) * 10.5) * 0.95 +
        gaussian((lensR - 1.25) * 6.8) * 0.54
      ) * polarMask * (softLensLines * 0.68 + arcHighlights * 0.17);

      float lightEdgeFade = 1.0 - smoothstep(1.55, 2.38, r);
      float lightTotal = (obsidianLip + sharpWhitePhoton + opticalGoldCorona + outerLensRing + lightBellArch) * lightDoppler * lightEdgeFade;
      vec4 weather = jovianClouds(cloudRadius, angle + lensNorm * 0.64, uTime * 0.72);
      float cloudGlow = dayFalloff * (0.11 + weather.a * 0.72) * (0.84 + 0.16 * cos(angle + 0.7));
      lightAlpha = clamp((lightTotal + cloudGlow) * 0.96, 0.0, 0.98);

      lightCol = mix(SOLAR_ORANGE, SOLAR_GOLD, smoothstep(0.03, 0.30, lensNorm));
      lightCol = mix(lightCol, SOLAR_BRONZE, clamp(obsidianLip * 0.76, 0.0, 0.85));
      lightCol = mix(lightCol, SOLAR_YELLOW, clamp(opticalGoldCorona * 0.86 + lightBellArch * 0.42, 0.0, 0.92));
      lightCol = mix(lightCol, SOLAR_WHITE, clamp(sharpWhitePhoton * 0.84 + outerLensRing * 0.38 + uBurst * 0.38, 0.0, 0.98));
      lightCol = mix(lightCol, weather.rgb, cloudGlow / max(lightTotal + cloudGlow, 0.001));
      float lensThreadPhase = lensR * 112.0 + lensTwist * 1.1 - uTime * 0.52;
      float lensThreads = 1.0 - smoothstep(0.08, 0.08 + max(fwidth(lensThreadPhase), 0.06), abs(sin(lensThreadPhase)));
      lightCol = mix(lightCol, SOLAR_WHITE, lensThreads * clamp(lightBellArch, 0.0, 1.0) * 0.58);
    }

    // 2. LIGHT-BLUE BRANCH: Dual optical white-cobalt photon rings + crisp precision Einstein lensing arcs.
    float blueAlpha = 0.0;
    vec3 blueCol = vec3(0.0);
    if (useDay && uThemeWeights.y > 0.002) {
      float blueDoppler = 0.74 + 0.36 * cos(angle + 0.46);
      float obsidianLipB = gaussian((r - 0.922) * 70.0) * 0.96;
      float sharpWhitePhotonB = gaussian((r - 0.946) * 84.0) * (1.92 + uBurst * 1.15);
      float opticalCobaltCorona = gaussian((r - 1.004) * 66.0) * (1.28 + uBurst * 0.72);
      float outerLensRingB = gaussian((r - 1.132) * 34.0) * (0.64 + uBurst * 0.42)
                           * (0.86 + 0.14 * cos(angle * 2.0 - uTime * 0.75));

      float iceLensWave = 0.5 + 0.5 * sin(lensR * 100.0 - uTime * 1.14 + lensTwist * 0.65);
      float sharpLensLinesB = iceLensWave * iceLensWave;
      float blueBellArch = (
        gaussian((lensR - 1.08) * 11.0) * 0.96 +
        gaussian((lensR - 1.24) * 7.2) * 0.56
      ) * polarMask * (sharpLensLinesB * 0.88 + arcHighlights * 0.28);

      float blueEdgeFade = 1.0 - smoothstep(1.52, 2.34, r);
      float blueTotal = (obsidianLipB + sharpWhitePhotonB + opticalCobaltCorona + outerLensRingB + blueBellArch) * blueDoppler * blueEdgeFade;
      float blueRipple = 0.5 + 0.5 * sin(lensR * 24.0 - uTime * 1.16 + 1.9 * sin(angle * 3.0 + lensR * 3.1));
      float bluePlume = dayFalloff * (0.27 + 0.19 * blueRipple) * (0.86 + 0.14 * cos(angle + 0.58));
      blueAlpha = clamp((blueTotal + bluePlume) * 1.08, 0.0, 0.98);

      blueCol = mix(AZURE_COBALT, AZURE_ROYAL, smoothstep(0.03, 0.30, lensNorm));
      blueCol = mix(blueCol, AZURE_ABYSS, clamp(obsidianLipB * 0.78, 0.0, 0.88));
      blueCol = mix(blueCol, AZURE_ELECTRIC, clamp(opticalCobaltCorona * 0.82 + blueBellArch * 0.65, 0.0, 0.95));
      blueCol = mix(blueCol, AZURE_SKY, clamp(blueBellArch * 0.62 + outerLensRingB * 0.57, 0.0, 0.84));
      float iceGlint = clamp(sharpWhitePhotonB * 0.92 + outerLensRingB * 0.58 + blueBellArch * 0.53 + uBurst * 0.40, 0.0, 0.99);
      blueCol = mix(blueCol, mix(AZURE_WHITE, vec3(1.0), iceGlint), iceGlint);
      vec3 plumeTint = mix(AZURE_SKY, AZURE_ROYAL, smoothstep(0.22, 0.98, cloudRadius));
      plumeTint = mix(plumeTint, AZURE_WHITE, smoothstep(0.38, 0.95, blueRipple) * (1.0 - cloudRadius) * 0.74);
      blueCol = mix(blueCol, plumeTint, bluePlume / max(blueTotal + bluePlume, 0.001));
    }

    // 3. KOSMIK BRANCH: Preserved cosmic white photon collar + luminous ice-cyan lensing arch.
    float kosmikAlpha = 0.0;
    vec3 kosmikCol = vec3(0.0);
    if (useKosmik) {
      float primaryPhoton = gaussian((r - 0.940) * 34.0) * (1.72 + uBurst * 0.95)
                          + gaussian((r - 0.998) * 16.0) * (0.72 + uBurst * 0.48);
      float arcDetail = 0.76 + 0.24 * arcWave;
      float fineLensStriations = 0.66 + 0.34 * sin(lensR * 74.0 - uTime * 0.92 + lensTwist * 0.55);
      float bellArch = (
        gaussian((lensR - 1.11) * 7.2) * 0.62 +
        gaussian((lensR - 1.32) * 4.8) * 0.36
      ) * polarMask * (arcDetail * fineLensStriations + arcHighlights * 0.20);
      float secondaryRing = gaussian((r - 1.16) * 21.0) * (0.44 + uBurst * 0.34)
                          * (0.88 + 0.12 * cos(angle * 2.0 - uTime * 0.65));
      float lensGlow = exp(-lensNorm * 3.2) * (1.0 - smoothstep(0.24, 1.0, lensNorm)) * polarMask * 0.64;
      float quadEdgeFade = 1.0 - smoothstep(1.9, 3.35, r);
      float totalIntensity = (primaryPhoton + secondaryRing + bellArch + lensGlow) * doppler * quadEdgeFade;
      kosmikAlpha = clamp(totalIntensity * 0.96, 0.0, 0.97);

      vec3 kosmikCore = vec3(0.99, 0.996, 1.0);
      vec3 kosmikIce = vec3(0.52, 0.85, 0.99);
      kosmikCol = mix(kosmikCore, kosmikIce, smoothstep(0.0, 0.62, lensNorm));
      kosmikCol = mix(kosmikCol, vec3(0.24, 0.48, 0.92), smoothstep(0.55, 1.0, lensNorm) * 0.48);
    }

    vec4 blended = blendThreeThemes(lightCol, lightAlpha, blueCol, blueAlpha, kosmikCol, kosmikAlpha, uThemeWeights);
    if (blended.a < 0.008) discard;
    gl_FragColor = blended;
  }
`;

const DUST_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  attribute float aCore;
  uniform float uPixelRatio;
  uniform vec3 uThemeWeights;
  varying float vSeed;
  varying float vCore;

  void main() {
    vSeed = aSeed;
    vCore = aCore;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float chipScale = 1.0 + step(0.84, aSeed) * uThemeWeights.y * 0.24;
    gl_PointSize = clamp(aSize * chipScale * uPixelRatio * (5.6 / max(1.0, -mvPos.z)), 1.6, 8.2);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const DUST_FRAGMENT_SHADER = /* glsl */ `
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  ${BLEND_THEME_GLSL}
  uniform float uTime;
  uniform vec3 uThemeWeights;
  uniform float uBurst;
  varying float vSeed;
  varying float vCore;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;

    // Crisp pinpoint micro-grain particle (zero soft blur puff)
    float core = exp(-d * d * 8.2);
    float isBright = smoothstep(0.48, 0.56, vSeed + vCore * 0.28);
    float twinkle = 0.79 + 0.21 * sin(uTime * (1.3 + vSeed * 3.8) + vSeed * 64.0);

    vec3 lightDarkMote = mix(SOLAR_BRONZE, SOLAR_GOLD, clamp(vSeed * 2.0, 0.0, 1.0));
    vec3 lightBrightSpark = mix(SOLAR_GOLD, SOLAR_WHITE, smoothstep(0.45, 0.96, vCore * 0.6 + vSeed * 0.5));
    vec3 lightCol = mix(lightDarkMote, lightBrightSpark, isBright);
    float edgeFade = mix(0.40, 1.0, smoothstep(0.0, 0.48, vCore));
    float lightAlpha = core * mix(0.62, 0.88, isBright) * twinkle * edgeFade * (1.0 + uBurst * 0.5);

    const vec3 ICE_CRYSTAL = vec3(224.0, 242.0, 254.0) / 255.0;
    float iceShape = core;
    if (uThemeWeights.y > 0.002 && vSeed > 0.84) {
      float spin = uTime * 0.68 + vSeed * 17.0;
      vec2 axis = vec2(cos(spin), sin(spin));
      vec2 chip = abs(vec2(dot(uv, axis), dot(uv, vec2(-axis.y, axis.x)))) * 2.0;
      float facet = max(chip.x + chip.y * 0.56, chip.y * 1.35);
      iceShape = max(core * 0.66, (1.0 - smoothstep(0.30, 0.64, facet)) * 0.91);
    }
    vec3 blueCol = mix(ICE_CRYSTAL, vec3(1.0), 0.24 + 0.76 * isBright);
    float blueAlpha = iceShape * mix(0.84, 1.0, isBright) * twinkle * edgeFade * (1.0 + uBurst * 0.5);

    vec3 kosmikCol = mix(vec3(0.70, 0.90, 1.0), vec3(1.0, 1.0, 1.0), vSeed);
    float kosmikAlpha = core * 0.80 * (1.0 + uBurst * 0.45);

    vec4 blended = blendThreeThemes(lightCol, lightAlpha, blueCol, blueAlpha, kosmikCol, kosmikAlpha, uThemeWeights);
    if (blended.a < 0.004) discard;
    gl_FragColor = vec4(blended.rgb, clamp(blended.a, 0.0, 0.98));
  }
`;

const FRACTURE_SHADER = /* glsl */ `
  uniform float uFracture;
  uniform float uCrackGrowth;
  varying vec2 vCrackCoord;

  float iceFracture(vec2 p) {
    p -= vec2(0.13, -0.07);
    float radius = length(p);
    float angle = atan(p.y, p.x);
    float jag = sin(radius * 33.0 + angle * 2.0) * 0.12 + sin(radius * 69.0) * 0.035;
    float spoke = abs(sin(angle * 3.5 + jag)) * max(radius, 0.03);
    float split = abs(sin(angle * 6.5 - radius * 4.0 + jag * 1.7)) * max(radius, 0.03);
    float line = 1.0 - smoothstep(0.002, 0.008, spoke);
    float branch = (1.0 - smoothstep(0.001, 0.0045, split)) * smoothstep(0.22, 0.40, radius) * 0.7;
    float reveal = 1.0 - smoothstep(uCrackGrowth * 1.6 - 0.10, uCrackGrowth * 1.6, radius);
    return max(line, branch) * reveal;
  }

  vec3 fracturedGlass(vec3 color) {
    if (uFracture <= 0.001) return color;
    float darkEdge = iceFracture(vCrackCoord + vec2(0.008, -0.006));
    float brightEdge = iceFracture(vCrackCoord);
    color = mix(color, color * 0.24, darkEdge * uFracture * 0.8);
    return mix(color, vec3(0.80, 0.97, 1.0), brightEdge * uFracture);
  }
`;

const HORIZON_VERTEX_SHADER = /* glsl */ `
  varying vec2 vCrackCoord;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vCrackCoord = position.xy;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalMatrix * normal;
    vViewDir = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const HORIZON_FRAGMENT_SHADER = /* glsl */ `
  ${FRACTURE_SHADER}
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  uniform vec3 uThemeWeights;
  uniform float uBurst;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vec3 normal = normalize(vNormal);
    float facing = clamp(dot(normal, normalize(vViewDir)), 0.0, 1.0);
    float radius = sqrt(1.0 - facing * facing);
    float falloff = smoothstep(0.0, 0.95, radius);
    vec3 warmCenter = vec3(28.0, 13.0, 4.0) / 255.0;
    vec3 warmEdge = vec3(67.0, 32.0, 10.0) / 255.0;
    vec3 blueCenter = vec3(6.0, 24.0, 59.0) / 255.0;
    vec3 blueEdge = vec3(16.0, 57.0, 130.0) / 255.0;
    vec3 warm = mix(warmCenter, warmEdge, falloff);
    vec3 blue = mix(blueCenter, blueEdge, falloff);
    float highlightSide = smoothstep(-0.54, 0.75, dot(normal, vec3(-0.52, 0.68, 0.34)));
    float shoulder = smoothstep(0.27, 0.92, radius);
    float rim = smoothstep(0.89, 1.0, radius);
    vec3 warmTint = mix(SOLAR_ORANGE, SOLAR_WHITE, rim * (0.60 + highlightSide * 0.34));
    vec3 blueTint = mix(AZURE_ROYAL, AZURE_SKY, shoulder * 0.52 + rim * 0.42);
    warm = mix(warm, warmTint, shoulder * (0.12 + highlightSide * 0.20) + rim * (0.30 + uBurst * 0.20));
    blue = mix(blue, blueTint, shoulder * (0.23 + highlightSide * 0.17) + rim * (0.21 + uBurst * 0.23));

    gl_FragColor = vec4(fracturedGlass(warm * uThemeWeights.x + blue * uThemeWeights.y), 1.0);
  }
`;

const K_AURA_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const K_AURA_FRAGMENT_SHADER = /* glsl */ `
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  uniform vec3 uThemeWeights;
  uniform float uBurst;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - vec2(0.5)) * 2.0;
    float glow = exp(-d * d * 4.8) * (1.0 - smoothstep(0.35, 1.0, d));
    if (glow < 0.01) discard;
    vec3 lightCol = mix(SOLAR_ORANGE, SOLAR_YELLOW, glow);
    vec3 blueCol = mix(AZURE_SKY, AZURE_WHITE, glow);
    vec3 kosmikCol = vec3(0.45, 0.86, 1.0);
    vec3 col = lightCol * uThemeWeights.x + blueCol * uThemeWeights.y + kosmikCol * uThemeWeights.z;
    float baseStrength = 0.34 * uThemeWeights.x + 0.22 * uThemeWeights.y + 0.42 * uThemeWeights.z;
    gl_FragColor = vec4(col, clamp(glow * (baseStrength + uBurst * 0.56), 0.0, 0.96));
  }
`;

const K_VERTEX_SHADER = /* glsl */ `
  varying vec2 vCrackCoord;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying float vGradCoord;
  varying float vFaceWeight;
  void main() {
    vCrackCoord = position.xy;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    vGradCoord = clamp((position.y * 1.22 + position.x * 0.74) + 0.5, 0.0, 1.0);
    vFaceWeight = smoothstep(0.12, 0.88, abs(normal.z));
    gl_Position = projectionMatrix * mvPos;
  }
`;

const K_FRAGMENT_SHADER = /* glsl */ `
  ${FRACTURE_SHADER}
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  uniform vec3 uThemeWeights;
  uniform float uBurst;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying float vGradCoord;
  varying float vFaceWeight;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewDir);
    float ndotv = clamp(abs(dot(n, v)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 1.65);

    vec3 keyDir = normalize(vec3(0.54, 0.74, 0.66));
    vec3 fillDir = normalize(vec3(-0.68, -0.42, 0.46));
    float keyDiff = smoothstep(-0.15, 0.95, dot(n, keyDir));
    float fillDiff = smoothstep(-0.1, 0.95, dot(n, fillDir));
    float keySpec = pow(max(dot(reflect(-keyDir, n), v), 0.0), 34.0);
    float rimSpec = pow(max(dot(reflect(-fillDir, n), v), 0.0), 18.0);

    vec3 lightDeep = mix(SOLAR_BRONZE, SOLAR_ORANGE, 0.42);
    vec3 lightMid = SOLAR_GOLD;
    vec3 lightTop = SOLAR_WHITE;
    vec3 lightGrad = mix(lightDeep, lightMid, smoothstep(0.04, 0.52, vGradCoord));
    lightGrad = mix(lightGrad, lightTop, smoothstep(0.48, 0.96, vGradCoord));

    // Kosmik: #0284C7 -> #7DD3FC -> #FFFFFF
    vec3 kosmikDeep = vec3(0.008, 0.518, 0.780);
    vec3 kosmikMid = vec3(0.490, 0.827, 0.988);
    vec3 kosmikTop = vec3(1.000, 1.000, 1.000);
    vec3 kosmikGrad = mix(kosmikDeep, kosmikMid, smoothstep(0.05, 0.54, vGradCoord));
    kosmikGrad = mix(kosmikGrad, kosmikTop, smoothstep(0.48, 0.96, vGradCoord));

    float faceLight = 0.62 + keyDiff * 0.54 + fillDiff * 0.24;
    float specular = keySpec * 0.72 + rimSpec * 0.30;
    float burstLight = uBurst * (0.52 + fresnel * 0.85);
    vec3 lightColor = lightGrad * faceLight + SOLAR_YELLOW * (fresnel * 0.88 + specular) + SOLAR_WHITE * burstLight;

    vec3 cobalt = vec3(29.0, 78.0, 216.0) / 255.0;
    vec3 brightBlue = vec3(37.0, 99.0, 235.0) / 255.0;
    vec3 electricBlue = vec3(14.0, 165.0, 233.0) / 255.0;
    vec3 skyCyan = vec3(56.0, 189.0, 248.0) / 255.0;
    vec3 iceBlue = vec3(92.0, 193.0, 248.0) / 255.0;
    vec3 blueFace = mix(cobalt, brightBlue, smoothstep(0.04, 0.33, vGradCoord));
    blueFace = mix(blueFace, electricBlue, smoothstep(0.27, 0.61, vGradCoord));
    blueFace = mix(blueFace, skyCyan, smoothstep(0.51, 0.79, vGradCoord));
    blueFace = mix(blueFace, iceBlue, smoothstep(0.74, 1.0, vGradCoord) * 0.68);

    vec3 bevelLow = vec3(30.0, 64.0, 175.0) / 255.0;
    vec3 bevelHigh = vec3(2.0, 132.0, 199.0) / 255.0;
    vec3 blueBevel = mix(bevelLow, bevelHigh, smoothstep(0.05, 0.92, vGradCoord));
    vec3 blueColor = mix(blueBevel, blueFace, vFaceWeight) * (0.89 + keyDiff * 0.17 + fillDiff * 0.07);
    float iceGlint = clamp(specular * 0.42 + fresnel * (0.10 + vGradCoord * 0.08) + burstLight * 0.22, 0.0, 0.48);
    blueColor = mix(blueColor, AZURE_WHITE, iceGlint);

    vec3 kosmikColor = kosmikGrad * faceLight + vec3(0.92, 0.98, 1.0) * (fresnel * 0.72 + specular)
                     + vec3(0.82, 0.97, 1.0) * burstLight;
    gl_FragColor = vec4(fracturedGlass(lightColor * uThemeWeights.x + blueColor * uThemeWeights.y + kosmikColor * uThemeWeights.z), 1.0);
  }
`;

const STARFIELD_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  attribute float aLayer;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec2 uParallax;
  varying float vSeed;
  varying float vLayer;

  void main() {
    vSeed = aSeed;
    vLayer = aLayer;

    vec3 p = position;
    float driftAngle = uTime * (0.022 + aLayer * 0.020);
    float ca = cos(driftAngle);
    float sa = sin(driftAngle);
    p.xy = vec2(p.x * ca - p.y * sa, p.x * sa + p.y * ca);
    p.x += sin(uTime * 0.26 + aSeed * 6.283) * 0.20 * aLayer;
    p.y += cos(uTime * 0.22 + aSeed * 6.283) * 0.16 * aLayer;
    p.xy += uParallax * (0.38 + aLayer * 0.85);

    vec4 mvPos = modelViewMatrix * vec4(p, 1.0);
    gl_PointSize = clamp(aSize * uPixelRatio * (5.2 / max(1.0, -mvPos.z)), 1.6, 10.5);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const STARFIELD_FRAGMENT_SHADER = /* glsl */ `
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  uniform float uTime;
  uniform vec3 uThemeWeights;
  varying float vSeed;
  varying float vLayer;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;

    float core = exp(-d * d * 6.8);
    float glint = max(exp(-abs(uv.x) * 58.0 - abs(uv.y) * 7.0), exp(-abs(uv.y) * 58.0 - abs(uv.x) * 7.0));
    float shape = max(core, glint * step(0.95, vSeed) * 0.7);
    float twinkle = 0.64 + 0.36 * sin(uTime * (0.8 + vSeed * 1.8) + vSeed * 24.0);

    vec3 lightStar = mix(vec3(0.26, 0.37, 0.53), SOLAR_BRONZE, smoothstep(0.51, 0.65, vSeed));
    lightStar = mix(lightStar, SOLAR_GOLD, smoothstep(0.73, 0.96, vSeed));

    vec3 blueStar = mix(AZURE_COBALT, AZURE_ROYAL, smoothstep(0.32, 0.62, vSeed));
    blueStar = mix(blueStar, AZURE_SKY, smoothstep(0.64, 0.86, vSeed));
    blueStar = mix(blueStar, AZURE_WHITE, smoothstep(0.88, 0.98, vSeed));

    vec3 kosmikStar = mix(vec3(0.94, 0.97, 1.0), vec3(0.52, 0.86, 1.0), vSeed);
    vec3 col = lightStar * uThemeWeights.x + blueStar * uThemeWeights.y + kosmikStar * uThemeWeights.z;

    float layerAlpha = (0.43 + vLayer * 0.24) * uThemeWeights.x
                     + (0.50 + vLayer * 0.28) * uThemeWeights.y
                     + (0.60 + vLayer * 0.39) * uThemeWeights.z;
    float alpha = shape * twinkle * layerAlpha;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.96));
  }
`;

const JET_VERTEX_SHADER = /* glsl */ `
  attribute float aPolarity;
  attribute float aDelay;
  attribute float aSpeed;
  attribute float aSpread;
  attribute float aAngle;
  attribute float aSize;
  attribute float aSeed;
  uniform float uJetTime;
  uniform float uPixelRatio;
  varying float vLifeAlpha;
  varying float vHot;
  varying float vSeed;

  void main() {
    vSeed = aSeed;
    if (uJetTime <= aDelay) {
      vLifeAlpha = 0.0;
      vHot = 0.0;
      gl_PointSize = 0.0;
      gl_Position = vec4(0.0, 0.0, -2.0, 1.0);
      return;
    }

    float localT = uJetTime - aDelay;
    float duration = 2.15;
    if (localT >= duration) {
      vLifeAlpha = 0.0;
      vHot = 0.0;
      gl_PointSize = 0.0;
      gl_Position = vec4(0.0, 0.0, -2.0, 1.0);
      return;
    }

    float normT = localT / duration;
    float dist = localT * aSpeed;
    // Tight collimated helical stream along tilted polar axis
    float twist = aAngle + localT * 7.2 * aPolarity;
    float coneR = 0.022 + dist * aSpread;

    vec3 jetPos = vec3(
      cos(twist) * coneR,
      aPolarity * (0.86 + dist),
      sin(twist) * coneR
    );

    float fadeIn = smoothstep(0.0, 0.04, normT);
    float fadeOut = pow(1.0 - smoothstep(0.24, 1.0, normT), 1.32);
    vLifeAlpha = fadeIn * fadeOut;
    vHot = 1.0 - smoothstep(0.0, 0.72, normT);

    vec4 mvPos = modelViewMatrix * vec4(jetPos, 1.0);
    gl_PointSize = clamp(aSize * uPixelRatio * (7.2 / max(1.0, -mvPos.z)) * (0.85 + 0.65 * vHot), 2.4, 24.0);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const JET_FRAGMENT_SHADER = /* glsl */ `
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  uniform vec3 uThemeWeights;
  varying float vLifeAlpha;
  varying float vHot;
  varying float vSeed;

  void main() {
    if (vLifeAlpha < 0.01) discard;
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;

    // Razor-sharp spark core (crystalline spark, not blurry puff)
    float core = exp(-d * d * 5.2);

    vec3 solarSheath = mix(SOLAR_BRONZE, SOLAR_ORANGE, vHot);
    vec3 solarSpark = mix(SOLAR_GOLD, SOLAR_WHITE, smoothstep(0.32, 0.88, core * 0.72 + vHot * 0.52));
    vec3 lightCol = mix(solarSheath, solarSpark, smoothstep(0.34, 0.68, vSeed + vHot * 0.30));

    vec3 blueSheath = mix(AZURE_COBALT, AZURE_ROYAL, vHot);
    vec3 blueSpark = mix(AZURE_ELECTRIC, AZURE_WHITE, smoothstep(0.30, 0.88, core * 0.72 + vHot * 0.52));
    vec3 blueCol = mix(blueSheath, blueSpark, smoothstep(0.32, 0.68, vSeed + vHot * 0.30));

    vec3 kosmikCol = mix(vec3(0.28, 0.78, 1.0), vec3(1.0, 1.0, 1.0), clamp(vHot * 0.76 + core * 0.55, 0.0, 1.0));
    vec3 col = lightCol * uThemeWeights.x + blueCol * uThemeWeights.y + kosmikCol * uThemeWeights.z;
    float alphaBoost = 1.38 * uThemeWeights.x + 1.38 * uThemeWeights.y + 1.18 * uThemeWeights.z;

    gl_FragColor = vec4(col, clamp(core * vLifeAlpha * alphaBoost, 0.0, 1.0));
  }
`;

const JET_BEAM_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const JET_BEAM_FRAGMENT_SHADER = /* glsl */ `
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  ${BLEND_THEME_GLSL}
  uniform vec3 uThemeWeights;
  uniform float uBurst;
  varying vec2 vUv;

  void main() {
    if (uBurst < 0.01) discard;
    // Plane height = 16.0 -> centered at 0, polar emergence for |y| >= 0.85
    float dy = abs(vUv.y - 0.5) * 16.0;
    if (dy < 0.84) discard;
    float axialNorm = clamp((dy - 0.84) / 7.1, 0.0, 1.0);
    float dx = abs(vUv.x - 0.5) * 2.0;

    float lightLengthFade = smoothstep(0.0, 0.025, axialNorm) * pow(1.0 - axialNorm, 0.98);
    float kosmikLengthFade = smoothstep(0.0, 0.03, axialNorm) * pow(1.0 - axialNorm, 1.25);

    // 1. Solar collimated jet beam
    float lightSheathWidth = 0.22 + axialNorm * 0.32;
    float lightCoreWidth = 0.049 + axialNorm * 0.075;
    float lightSheath = exp(-pow(dx / lightSheathWidth, 2.0) * 4.4);
    float lightCore = exp(-pow(dx / lightCoreWidth, 2.0) * 5.6);
    float lightBurst = min(1.0, uBurst * 1.32);
    float lightIntensity = (lightSheath * 0.98 + lightCore * 1.16) * lightLengthFade * lightBurst;
    vec3 lightBeam = mix(SOLAR_ORANGE, SOLAR_YELLOW, 1.0 - axialNorm);
    lightBeam = mix(lightBeam, SOLAR_WHITE, clamp(lightCore * 1.24, 0.0, 1.0));

    // 2. Light-Blue collimated cobalt-blue and crisp white jet beam
    float blueSheathWidth = 0.21 + axialNorm * 0.31;
    float blueCoreWidth = 0.048 + axialNorm * 0.072;
    float blueSheath = exp(-pow(dx / blueSheathWidth, 2.0) * 4.5);
    float blueCore = exp(-pow(dx / blueCoreWidth, 2.0) * 5.8);
    float blueBurst = min(1.0, uBurst * 1.34);
    float blueIntensity = (blueSheath * 0.96 + blueCore * 1.18) * lightLengthFade * blueBurst;
    vec3 blueBeam = mix(AZURE_COBALT, AZURE_ELECTRIC, 1.0 - axialNorm);
    blueBeam = mix(blueBeam, AZURE_SKY, clamp(blueSheath * 0.45, 0.0, 1.0));
    blueBeam = mix(blueBeam, AZURE_WHITE, clamp(blueCore * 1.26, 0.0, 1.0));

    // 3. Kosmik intense white-cyan beam
    float kosmikWidth = 0.17 + axialNorm * 0.31;
    float kosmikRadial = exp(-pow(dx / kosmikWidth, 2.0) * 4.1);
    float kosmikIntensity = kosmikRadial * kosmikLengthFade * uBurst * 0.92;
    vec3 kosmikBeam = mix(vec3(0.32, 0.80, 1.0), vec3(0.98, 0.995, 1.0), 1.0 - axialNorm);

    vec4 blended = blendThreeThemes(
      lightBeam,
      clamp(lightIntensity * 1.05, 0.0, 0.95),
      blueBeam,
      clamp(blueIntensity * 1.05, 0.0, 0.95),
      kosmikBeam,
      clamp(kosmikIntensity, 0.0, 0.95),
      uThemeWeights
    );
    if (blended.a < 0.008) discard;
    gl_FragColor = blended;
  }
`;

function createContourLoop(radius: number, segments: number, colorHex: number, opacity: number): THREE.LineLoop {
  const pts: number[] = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(Math.cos(a) * radius, Math.sin(a) * radius, 0);
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  const mat = new THREE.LineBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity,
    depthWrite: false,
    toneMapped: false,
  });
  return new THREE.LineLoop(geom, mat);
}

/**
 * Builds unbroken spherical geodesic triangle lines hugging the outer sphere shell
 * so triangle edges follow great-circle arcs and never sink inside the #000000 horizon sphere.
 */
function createGeodesicWireframe(
  radius: number,
  detail: number,
  subSegments: number,
  colorHex: number,
  opacity: number
): THREE.LineSegments {
  const baseGeom = new THREE.IcosahedronGeometry(1, detail);
  const posAttr = baseGeom.getAttribute("position");
  const uniqueEdges = new Map<string, [THREE.Vector3, THREE.Vector3]>();

  const vKey = (v: THREE.Vector3) =>
    `${Math.round(v.x * 10000)},${Math.round(v.y * 10000)},${Math.round(v.z * 10000)}`;

  const registerEdge = (a: THREE.Vector3, b: THREE.Vector3) => {
    const ka = vKey(a);
    const kb = vKey(b);
    const key = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
    if (!uniqueEdges.has(key)) {
      uniqueEdges.set(key, [a.clone().normalize(), b.clone().normalize()]);
    }
  };

  for (let i = 0; i < posAttr.count; i += 3) {
    const a = new THREE.Vector3().fromBufferAttribute(posAttr, i);
    const b = new THREE.Vector3().fromBufferAttribute(posAttr, i + 1);
    const c = new THREE.Vector3().fromBufferAttribute(posAttr, i + 2);
    registerEdge(a, b);
    registerEdge(b, c);
    registerEdge(c, a);
  }
  baseGeom.dispose();

  const linePositions: number[] = [];
  const p0 = new THREE.Vector3();
  const p1 = new THREE.Vector3();

  uniqueEdges.forEach(([start, end]) => {
    for (let s = 0; s < subSegments; s++) {
      const t0 = s / subSegments;
      const t1 = (s + 1) / subSegments;
      p0.lerpVectors(start, end, t0).normalize().multiplyScalar(radius);
      p1.lerpVectors(start, end, t1).normalize().multiplyScalar(radius);
      linePositions.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
    }
  });

  const lineGeom = new THREE.BufferGeometry();
  lineGeom.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity,
    depthWrite: false,
    toneMapped: false,
  });
  return new THREE.LineSegments(lineGeom, lineMat);
}

function resolveThemeWeights(theme: ExtendedThemeMode, target: THREE.Vector3): THREE.Vector3 {
  if (theme === "kosmik") return target.set(0, 0, 1);
  if (theme === "light-blue") return target.set(0, 1, 0);
  return target.set(1, 0, 0);
}

function BlackHoleFallback({
  theme,
  centerX,
  centerY,
  horizonRadius,
  markRef,
}: {
  theme: ExtendedThemeMode;
  centerX: number;
  centerY: number;
  horizonRadius: number;
  markRef: React.RefObject<HTMLDivElement | null>;
}) {
  const isKosmik = theme === "kosmik";
  const isLightBlue = theme === "light-blue";
  return (
    <div
      className="absolute pointer-events-none -translate-x-1/2 -translate-y-1/2"
      style={{ left: `${centerX}px`, top: `${centerY}px` }}
    >
      <div
        className="relative rounded-full flex items-center justify-center"
        style={{
          width: horizonRadius * 3,
          height: horizonRadius * 3,
          background: isKosmik
            ? "radial-gradient(circle, #000000 49%, rgba(248,250,252,0.88) 53%, rgba(96,165,250,0.26) 64%, transparent 74%)"
            : isLightBlue
              ? "radial-gradient(circle, #06183b 4%, #103982 34%, #245da8 43%, #7dd3fc 47%, #eff6ff 49%, #00b0ff 52%, #4285f4 56%, rgba(26,115,232,0.28) 67%, transparent 79%)"
              : "radial-gradient(circle, #1c0d04 4%, #43200a 34%, #8c471d 43%, #f59e0b 47%, #fff7e9 49%, #d97706 55%, rgba(154,52,18,0.24) 68%, transparent 79%)",
        }}
      >
        <div
          ref={markRef}
          className="w-[35%] h-[37%]"
          style={{
            background: isKosmik
              ? "linear-gradient(155deg, #ffffff 0%, #7dd3fc 52%, #0284c7 100%)"
              : isLightBlue
                ? "linear-gradient(155deg, #eff6ff 0%, #bae6fd 16%, #38bdf8 42%, #0ea5e9 60%, #2563eb 79%, #1d4ed8 100%)"
                : "linear-gradient(155deg, #fffbeb 0%, #fde68a 38%, #f59e0b 70%, #ea580c 100%)",
            WebkitMask: "url(/images/kurio/kurio-k-mark.svg) center / contain no-repeat",
            mask: "url(/images/kurio/kurio-k-mark.svg) center / contain no-repeat",
          }}
          role="img"
          aria-label="Monogram K Kurio"
        />
      </div>
    </div>
  );
}

interface BlackHoleLayout {
  centerX: number;
  centerY: number;
  targetUnitPx: number;
  horizonRadius: number;
  cameraZ: number;
  rxInner: number;
  ryInner: number;
  rxOuter: number;
  ryOuter: number;
}

function computeBlackHoleLayout(w: number, h: number): BlackHoleLayout {
  const compact = w < 768;
  const tablet = w < 1120;
  const top = Math.min(92, h * 0.16);
  const bottom = h - Math.min(h * 0.49, 375);
  const orbitHeight = Math.max(38, (bottom - top) * 0.5);
  const centerX = w * (compact ? 0.5 : tablet ? 0.57 : 0.625);
  const centerY = compact ? top + orbitHeight : Math.max(h * 0.39, 170);
  const targetUnitPx = compact
    ? Math.min(w * 0.226, h * 0.117, orbitHeight * 0.97)
    : Math.min(w * (tablet ? 0.146 : 0.125), h * 0.186);
  const cameraZ = h / (2 * targetUnitPx * Math.tan(THREE.MathUtils.degToRad(19)));
  const horizonRadius = (HORIZON_RADIUS * targetUnitPx) / Math.sqrt(1 - (HORIZON_RADIUS / cameraZ) ** 2);
  const maxRx = Math.min(centerX, w - centerX) - 24;
  const rxOuter = Math.min(maxRx, targetUnitPx * (compact ? 2.16 : 2.65));
  const ryOuter = compact
    ? Math.min(orbitHeight - 10, targetUnitPx * 1.57)
    : Math.min(centerY - 72, targetUnitPx * 1.51);

  return {
    centerX,
    centerY,
    targetUnitPx,
    horizonRadius,
    cameraZ,
    rxInner: rxOuter * 0.70,
    ryInner: ryOuter * 0.65,
    rxOuter,
    ryOuter,
  };
}

function computeOrbitCoords(item: OrbitTech, angle: number, layout: BlackHoleLayout) {
  const inner = item.ring === "inner";
  const depth = Math.sin(angle);
  // The rear arc passes closer to the projected horizon than the front arc.
  const rearCompression = depth < 0 ? (inner ? 0.73 : 0.90) : 1;
  const flatX = Math.cos(angle) * (inner ? layout.rxInner : layout.rxOuter);
  const flatY = depth * (inner ? layout.ryInner : layout.ryOuter) * rearCompression;
  const x = flatX * Math.cos(ORBIT_TILT) - flatY * Math.sin(ORBIT_TILT);
  const y = flatX * Math.sin(ORBIT_TILT) + flatY * Math.cos(ORBIT_TILT);
  const front = depth >= 0;
  const clearance = THREE.MathUtils.smoothstep(
    Math.hypot(x, y),
    layout.horizonRadius * 0.82,
    layout.horizonRadius * 1.08
  );

  return {
    x,
    y,
    front,
    scale: front ? 1 : 1 + depth * 0.28,
    opacity: front ? 1 : THREE.MathUtils.lerp(0.08, 1 + depth * 0.23, clearance),
  };
}

function getOrbitAngle(index: number, phase: number) {
  // Equal angular speeds keep the half-step stagger between the inner and outer rings.
  return ((index % 8) * Math.PI) / 4 + (index < 8 ? Math.PI / 8 : 0) + phase;
}

interface OrbitSelection {
  index: number;
  angle: number;
  startedAt: number;
  impacted: boolean;
}

/**
 * Spatial 3D Gargantua Black Hole centerpiece powered by native Three.js WebGLRenderer + Timer:
 * - Full-viewport animated 3D starfield responding to drift + pointer parallax
 * - Theme-colored event horizon with white geodesic wireframe & inner contour rings
 * - Jovian cloud bands in Solar and Keplerian accretion filaments in Light-Blue and Kosmik
 * - Luminous beveled 3D "K" monogram & 16 free-space orbiting SVG tech medallions
 * - Interactive click/tap Bipolar Relativistic Jet eruption + radial shockwave & energy burst
 */
export function KurioBlackHole3D({
  theme,
  reducedMotion: motionOverride = false,
  className = "",
  onReady,
  onTechSelect,
  orbitExclusionRef,
}: KurioBlackHole3DProps) {
  const systemReduced = useReducedMotion();
  const reducedMotion = motionOverride || Boolean(systemReduced);

  const stageRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);
  const [hoveredTechId, setHoveredTechId] = useState<string | null>(null);
  const orbitPhaseRef = useRef(0);
  const orbitButtonsRef = useRef<Array<HTMLButtonElement | null>>([]);
  const selectionRef = useRef<OrbitSelection | null>(null);
  const orbitImpactRef = useRef<number | null>(null);
  const fallbackMarkRef = useRef<HTMLDivElement>(null);
  const [stageBounds, setStageBounds] = useState<{ w: number; h: number; anchor: DOMRect | null }>({
    w: 1280,
    h: 800,
    anchor: null,
  });
  const [webglFailed, setWebglFailed] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [bootAllowed, setBootAllowed] = useState(false);

  // Give the lightweight K screen a painted frame before creating the GPU scene.
  useEffect(() => {
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => setBootAllowed(true));
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  const themeRef = useRef<ExtendedThemeMode>(theme);
  const reducedRef = useRef<boolean>(reducedMotion);
  const inViewRef = useRef<boolean>(inView);
  const onReadyRef = useRef<(() => void) | undefined>(onReady);
  const burstTriggerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    inViewRef.current = inView;
  }, [inView]);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  const interactionRef = useRef<InteractionState>({
    dragging: false,
    downX: 0,
    downY: 0,
    downTime: 0,
    prevX: 0,
    prevY: 0,
    rotX: 0,
    rotY: 0,
    velX: 0,
    velY: 0,
    hoverX: 0,
    hoverY: 0,
  });

  // Track stage bounding box & intersection visibility
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const anchorRect = orbitExclusionRef?.current?.getBoundingClientRect();
      const anchor = anchorRect
        ? new DOMRect(anchorRect.left - rect.left, anchorRect.top - rect.top, anchorRect.width, anchorRect.height)
        : null;
      setStageBounds((previous) => {
        const oldAnchor = previous.anchor;
        const sameAnchor = anchor === null
          ? oldAnchor === null
          : oldAnchor?.x === anchor.x && oldAnchor.y === anchor.y &&
            oldAnchor.width === anchor.width && oldAnchor.height === anchor.height;
        if (previous.w === rect.width && previous.h === rect.height && sameAnchor) return previous;
        return { w: rect.width, h: rect.height, anchor };
      });
    };
    updateSize();

    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    if (orbitExclusionRef?.current) ro.observe(orbitExclusionRef.current);

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry) setInView(entry.isIntersecting);
      },
      { rootMargin: "120px" }
    );
    io.observe(el);

    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [orbitExclusionRef]);

  // Native Three.js scene lifecycle
  useEffect(() => {
    if (!bootAllowed) return;
    performance.mark("kurio:hero-init");

    const host = canvasHostRef.current;
    if (!host) return;

    // Preserve native CSS-pixel detail on large screens; only cap supersampling.
    const resolvePixelRatio = (width: number, height: number) =>
      Math.min(Math.max(1, window.devicePixelRatio || 1), 1.35, Math.max(1, Math.sqrt(2_100_000 / Math.max(1, width * height))));
    let pixelRatio = resolvePixelRatio(window.innerWidth, window.innerHeight);
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => {
        setWebglFailed(true);
        onReadyRef.current?.();
      });
      return;
    }

    renderer.setPixelRatio(pixelRatio);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.domElement.style.position = "absolute";
    renderer.domElement.style.inset = "0";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    renderer.domElement.style.opacity = "0";
    renderer.domElement.style.transition = "opacity 220ms ease";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
    camera.position.set(0, 0.05, 6.7);

    // 0. Full-Viewport 3D Moving Starfield & Space Dust (1200 particles behind and around the Black Hole)
    const bgStarGroup = new THREE.Group();
    scene.add(bgStarGroup);

    const starCount = 1200;
    const starPositions = new Float32Array(starCount * 3);
    const starSizes = new Float32Array(starCount);
    const starSeeds = new Float32Array(starCount);
    const starLayers = new Float32Array(starCount);
    for (let i = 0; i < starCount; i++) {
      starPositions[i * 3] = (deterministicUnit(i, 10) - 0.59) * 33.0;
      starPositions[i * 3 + 1] = (deterministicUnit(i, 11) - 0.5) * 18.0;
      starPositions[i * 3 + 2] = -1.3 - deterministicUnit(i, 12) * 10.2;
      starSizes[i] = 2.0 + Math.pow(deterministicUnit(i, 13), 1.55) * 5.6;
      starSeeds[i] = deterministicUnit(i, 14);
      starLayers[i] = 0.25 + deterministicUnit(i, 15) * 0.75;
    }
    const bgStarGeom = new THREE.BufferGeometry();
    bgStarGeom.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
    bgStarGeom.setAttribute("aSize", new THREE.BufferAttribute(starSizes, 1));
    bgStarGeom.setAttribute("aSeed", new THREE.BufferAttribute(starSeeds, 1));
    bgStarGeom.setAttribute("aLayer", new THREE.BufferAttribute(starLayers, 1));

    const initialWeights = resolveThemeWeights(themeRef.current, new THREE.Vector3());

    const bgStarMat = new THREE.ShaderMaterial({
      vertexShader: STARFIELD_VERTEX_SHADER,
      fragmentShader: STARFIELD_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uThemeWeights: { value: initialWeights.clone() },
        uPixelRatio: { value: pixelRatio },
        uParallax: { value: new THREE.Vector2(0, 0) },
      },
      transparent: true,
      depthWrite: false,
    });
    const bgStars = new THREE.Points(bgStarGeom, bgStarMat);
    bgStarGroup.add(bgStars);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    // 1. Multi-layer Gargantua gravitational lensing halo, bell arch & photon rings
    const dayHaloGeom = new THREE.RingGeometry(HALO_INNER_RADIUS - 0.004, DAY_HALO_RADIUS + 0.01, 64);
    const kosmikHaloGeom = new THREE.RingGeometry(HALO_INNER_RADIUS - 0.004, KOSMIK_HALO_RADIUS + 0.01, 64);
    const haloMat = new THREE.ShaderMaterial({
      vertexShader: HALO_VERTEX_SHADER,
      fragmentShader: HALO_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uThemeWeights: { value: initialWeights.clone() },
        uBurst: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const haloMesh = new THREE.Mesh(dayHaloGeom, haloMat);
    haloMesh.position.set(0, 0, -0.05);
    stageGroup.add(haloMesh);

    // Lensing arch micro-particle sparkles (480 particles tracing upper & lower Einstein lensing curve)
    const lensDustCount = 480;
    const lensDustPos = new Float32Array(lensDustCount * 3);
    const lensDustSizes = new Float32Array(lensDustCount);
    const lensDustSeeds = new Float32Array(lensDustCount);
    const lensDustCore = new Float32Array(lensDustCount);
    for (let i = 0; i < lensDustCount; i++) {
      const ang = deterministicUnit(i, 31) * Math.PI * 2;
      const lensR = 0.99 + Math.pow(deterministicUnit(i, 32), 1.35) * 0.48;
      const cos = Math.cos(ang);
      const sin = Math.sin(ang);
      const eqFlare = 1.0 + 0.72 * Math.pow(Math.abs(cos), 2.2);
      lensDustPos[i * 3] = cos * lensR * eqFlare;
      lensDustPos[i * 3 + 1] = sin * lensR;
      lensDustPos[i * 3 + 2] = -0.02 + (deterministicUnit(i, 33) - 0.5) * 0.05;
      lensDustSizes[i] = 1.8 + deterministicUnit(i, 34) * 3.4;
      lensDustSeeds[i] = deterministicUnit(i, 35);
      lensDustCore[i] = 1.0 - (lensR - 0.99) / 0.48;
    }
    const lensDustGeom = new THREE.BufferGeometry();
    lensDustGeom.setAttribute("position", new THREE.BufferAttribute(lensDustPos, 3));
    lensDustGeom.setAttribute("aSize", new THREE.BufferAttribute(lensDustSizes, 1));
    lensDustGeom.setAttribute("aSeed", new THREE.BufferAttribute(lensDustSeeds, 1));
    lensDustGeom.setAttribute("aCore", new THREE.BufferAttribute(lensDustCore, 1));

    const particleMat = new THREE.ShaderMaterial({
      vertexShader: DUST_VERTEX_SHADER,
      fragmentShader: DUST_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uThemeWeights: { value: initialWeights.clone() },
        uBurst: { value: 0 },
        uPixelRatio: { value: pixelRatio },
      },
      transparent: true,
      depthWrite: false,
    });
    const lensingParticles = new THREE.Points(lensDustGeom, particleMat);
    stageGroup.add(lensingParticles);

    // 2. Wide tilted equatorial accretion disk + 1650 orbiting micro-particle streams
    const diskGroup = new THREE.Group();
    diskGroup.rotation.order = "ZYX";
    diskGroup.rotation.set(-1.26, 0.04, -0.11);
    stageGroup.add(diskGroup);

    const solarDiskGeom = new THREE.RingGeometry(DISK_INNER_RADIUS - 0.004, SOLAR_DISK_VISIBLE_RADIUS + 0.01, 64);
    const blueDiskGeom = new THREE.RingGeometry(DISK_INNER_RADIUS - 0.004, DAY_DISK_RADIUS + 0.01, 64);
    const kosmikDiskGeom = new THREE.RingGeometry(DISK_INNER_RADIUS - 0.004, KOSMIK_DISK_VISIBLE_RADIUS + 0.01, 64);
    const diskMat = new THREE.ShaderMaterial({
      vertexShader: DISK_VERTEX_SHADER,
      fragmentShader: DISK_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uThemeWeights: { value: initialWeights.clone() },
        uBurst: { value: 0 },
        uBurstPhase: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const diskMesh = new THREE.Mesh(solarDiskGeom, diskMat);
    diskGroup.add(diskMesh);

    const count = 1650;
    const positions = new Float32Array(count * 3);
    const dustSizes = new Float32Array(count);
    const dustSeeds = new Float32Array(count);
    const dustCore = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const radialFrac = Math.pow(deterministicUnit(i, 1), 0.92);
      const radius = 1.01 + radialFrac * 3.45;
      const theta = deterministicUnit(i, 2) * Math.PI * 2;
      const verticalSpread = (deterministicUnit(i, 3) - 0.5) * 0.11;
      const cos = Math.cos(theta);
      const sin = Math.sin(theta);
      positions[i * 3] = cos * radius;
      positions[i * 3 + 1] = sin * radius;
      positions[i * 3 + 2] = verticalSpread;
      dustSizes[i] = 1.6 + Math.pow(deterministicUnit(i, 4), 1.4) * 3.8;
      dustSeeds[i] = deterministicUnit(i, 5);
      dustCore[i] = 1.0 - radialFrac;
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeom.setAttribute("aSize", new THREE.BufferAttribute(dustSizes, 1));
    particleGeom.setAttribute("aSeed", new THREE.BufferAttribute(dustSeeds, 1));
    particleGeom.setAttribute("aCore", new THREE.BufferAttribute(dustCore, 1));
    const particles = new THREE.Points(particleGeom, particleMat);
    diskGroup.add(particles);

    // Two crisp inner contour rings hugging the photon collar / accretion throat (zero extra outer orbit rings)
    const innerThroatContour = createContourLoop(1.075, 160, 0xffffff, 0.38);
    diskGroup.add(innerThroatContour);

    const photonCollarContour = createContourLoop(0.946, 160, 0xffffff, 0.48);
    photonCollarContour.position.set(0, 0, 0.024);
    photonCollarContour.rotation.set(0.03, -0.03, 0);
    stageGroup.add(photonCollarContour);

    // 3. Event horizon core behind the white spherical geodesic wireframe
    const sphereGeom = new THREE.SphereGeometry(HORIZON_RADIUS, 64, 64);
    const sphereMat = new THREE.ShaderMaterial({
      vertexShader: HORIZON_VERTEX_SHADER,
      fragmentShader: HORIZON_FRAGMENT_SHADER,
      uniforms: {
        uThemeWeights: { value: initialWeights.clone() },
        uBurst: { value: 0 },
        uFracture: { value: 0 },
        uCrackGrowth: { value: 0 },
      },
      toneMapped: false,
    });
    const sphereMesh = new THREE.Mesh(sphereGeom, sphereMat);
    stageGroup.add(sphereMesh);

    const wireMesh = createGeodesicWireframe(
      0.922,
      2,
      8,
      0xffffff,
      themeRef.current === "kosmik" ? 0.28 : 0.46
    );
    stageGroup.add(wireMesh);

    // 4. Bipolar Relativistic Polar Jet Stream (1550 sharp particles + collimated dual-layer core beam)
    const jetGroup = new THREE.Group();
    jetGroup.rotation.order = "ZYX";
    jetGroup.rotation.set(0.16, 0, -0.19);
    stageGroup.add(jetGroup);

    const jetCount = 1550;
    const jetDummyPos = new Float32Array(jetCount * 3);
    const jetPolarity = new Float32Array(jetCount);
    const jetDelay = new Float32Array(jetCount);
    const jetSpeed = new Float32Array(jetCount);
    const jetSpread = new Float32Array(jetCount);
    const jetAngle = new Float32Array(jetCount);
    const jetSize = new Float32Array(jetCount);
    const jetSeed = new Float32Array(jetCount);

    for (let i = 0; i < jetCount; i++) {
      jetPolarity[i] = i % 2 === 0 ? 1 : -1;
      jetDelay[i] = deterministicUnit(i, 21) * 0.20;
      jetSpeed[i] = 3.8 + Math.pow(deterministicUnit(i, 22), 0.85) * 10.6;
      jetSpread[i] = 0.014 + Math.pow(deterministicUnit(i, 23), 1.35) * 0.145;
      jetAngle[i] = deterministicUnit(i, 24) * Math.PI * 2;
      jetSize[i] = 4.2 + deterministicUnit(i, 25) * 10.5;
      jetSeed[i] = deterministicUnit(i, 26);
    }

    const jetGeom = new THREE.BufferGeometry();
    jetGeom.setAttribute("position", new THREE.BufferAttribute(jetDummyPos, 3));
    jetGeom.setAttribute("aPolarity", new THREE.BufferAttribute(jetPolarity, 1));
    jetGeom.setAttribute("aDelay", new THREE.BufferAttribute(jetDelay, 1));
    jetGeom.setAttribute("aSpeed", new THREE.BufferAttribute(jetSpeed, 1));
    jetGeom.setAttribute("aSpread", new THREE.BufferAttribute(jetSpread, 1));
    jetGeom.setAttribute("aAngle", new THREE.BufferAttribute(jetAngle, 1));
    jetGeom.setAttribute("aSize", new THREE.BufferAttribute(jetSize, 1));
    jetGeom.setAttribute("aSeed", new THREE.BufferAttribute(jetSeed, 1));

    const jetMat = new THREE.ShaderMaterial({
      vertexShader: JET_VERTEX_SHADER,
      fragmentShader: JET_FRAGMENT_SHADER,
      uniforms: {
        uJetTime: { value: 0 },
        uThemeWeights: { value: initialWeights.clone() },
        uPixelRatio: { value: pixelRatio },
      },
      transparent: true,
      depthWrite: false,
    });
    const jetPoints = new THREE.Points(jetGeom, jetMat);
    jetPoints.frustumCulled = false;
    jetGroup.add(jetPoints);

    const jetBeamGeom = new THREE.PlaneGeometry(1.08, 16.0, 1, 1);
    const jetBeamMat = new THREE.ShaderMaterial({
      vertexShader: JET_BEAM_VERTEX_SHADER,
      fragmentShader: JET_BEAM_FRAGMENT_SHADER,
      uniforms: {
        uThemeWeights: { value: initialWeights.clone() },
        uBurst: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const jetBeamMesh = new THREE.Mesh(jetBeamGeom, jetBeamMat);
    jetBeamMesh.frustumCulled = false;
    jetGroup.add(jetBeamMesh);

    const jetBeamCross = new THREE.Mesh(jetBeamGeom, jetBeamMat);
    jetBeamCross.rotation.y = Math.PI * 0.5;
    jetBeamCross.frustumCulled = false;
    jetGroup.add(jetBeamCross);

    // 5. Luminous glass-metallic 3D Kurio "K" monogram floating inside the hollow event horizon
    const kGroup = new THREE.Group();
    // Place the mark on the center viewing ray so dragging the sphere cannot push it over the rim.
    scene.add(kGroup);

    const kAuraGeom = new THREE.PlaneGeometry(0.97, 0.97, 1, 1);
    const kAuraMat = new THREE.ShaderMaterial({
      vertexShader: K_AURA_VERTEX_SHADER,
      fragmentShader: K_AURA_FRAGMENT_SHADER,
      uniforms: {
        uThemeWeights: { value: initialWeights.clone() },
        uBurst: { value: 0 },
      },
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const kAuraMesh = new THREE.Mesh(kAuraGeom, kAuraMat);
    kAuraMesh.position.set(0, 0, -0.09);
    kGroup.add(kAuraMesh);

    const kGeom = createKurioKExtrudeGeometry();
    kGeom.scale(MONOGRAM_SCALE, MONOGRAM_SCALE, MONOGRAM_SCALE);
    kGeom.computeBoundingBox();
    const markHeight = kGeom.boundingBox?.getSize(new THREE.Vector3()).y ?? 2.564 * MONOGRAM_SCALE;
    const kMat = new THREE.ShaderMaterial({
      vertexShader: K_VERTEX_SHADER,
      fragmentShader: K_FRAGMENT_SHADER,
      uniforms: {
        uThemeWeights: { value: initialWeights.clone() },
        uBurst: { value: 0 },
        uFracture: { value: 0 },
        uCrackGrowth: { value: 0 },
      },
    });
    const kMesh = new THREE.Mesh(kGeom, kMat);
    kGroup.add(kMesh);

    let renderedWidth = 0;
    let renderedHeight = 0;
    const syncSize = () => {
      const rect = host.getBoundingClientRect();
      const w = Math.round(rect.width) || host.clientWidth || window.innerWidth || 1280;
      const h = Math.round(rect.height) || host.clientHeight || window.innerHeight || 800;
      const nextPixelRatio = resolvePixelRatio(w, h);
      if (w === renderedWidth && h === renderedHeight && Math.abs(pixelRatio - nextPixelRatio) < 0.001) return;
      renderedWidth = w;
      renderedHeight = h;
      const layout = computeBlackHoleLayout(w, h);

      pixelRatio = nextPixelRatio;
      renderer.setPixelRatio(pixelRatio);
      bgStarMat.uniforms.uPixelRatio.value = pixelRatio;
      particleMat.uniforms.uPixelRatio.value = pixelRatio;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.position.set(0, 0, layout.cameraZ);
      const markCoverage = (markHeight * layout.targetUnitPx) / (layout.horizonRadius * 2 * 0.56);
      kGroup.position.z = layout.cameraZ * (1 - markCoverage);
      camera.setViewOffset(w, h, w * 0.5 - layout.centerX, h * 0.5 - layout.centerY, w, h);
      camera.updateProjectionMatrix();
    };
    syncSize();
    const ro = new ResizeObserver(syncSize);
    ro.observe(host);
    window.addEventListener("resize", syncSize);

    const wireMat = wireMesh.material as THREE.LineBasicMaterial;
    const innerThroatMat = innerThroatContour.material as THREE.LineBasicMaterial;
    const photonCollarMat = photonCollarContour.material as THREE.LineBasicMaterial;

    const themeMaterials = [diskMat, haloMat, particleMat, sphereMat, kMat, kAuraMat, bgStarMat, jetMat, jetBeamMat];
    const effectMaterials = [diskMat, haloMat, particleMat, kAuraMat, bgStarMat, jetMat, jetBeamMat];
    for (const material of effectMaterials) {
      material.uniforms.uThemeReveal = { value: 1 };
      material.fragmentShader = withThemeReveal(material.fragmentShader);
    }
    const currentWeights = initialWeights.clone();
    const targetWeights = new THREE.Vector3();
    const throatSolar = new THREE.Color(0xfff3ce);
    const throatBlue = new THREE.Color(0x7dd3fc);
    const throatKosmik = new THREE.Color(0xffffff);
    const collarSolar = new THREE.Color(0xfffbeb);
    const collarBlue = new THREE.Color(0xeff6ff);
    const collarKosmik = new THREE.Color(0xffffff);

    const applyMaterialsForTheme = (
      activeTheme: ExtendedThemeMode,
      dt: number,
      snap: boolean,
      burstLevel: number
    ) => {
      resolveThemeWeights(activeTheme, targetWeights);
      if (snap) {
        currentWeights.copy(targetWeights);
      } else {
        currentWeights.x = THREE.MathUtils.damp(currentWeights.x, targetWeights.x, 6, dt);
        currentWeights.y = THREE.MathUtils.damp(currentWeights.y, targetWeights.y, 6, dt);
        currentWeights.z = THREE.MathUtils.damp(currentWeights.z, targetWeights.z, 6, dt);
        const weightSum = currentWeights.x + currentWeights.y + currentWeights.z;
        if (weightSum > 0.0001) {
          currentWeights.divideScalar(weightSum);
        } else {
          currentWeights.copy(targetWeights);
        }
      }

      for (const mat of themeMaterials) {
        (mat.uniforms.uThemeWeights.value as THREE.Vector3).copy(currentWeights);
      }
      const effectStrength = getThemeEffectStrength();
      for (const material of effectMaterials) {
        material.uniforms.uThemeReveal.value = effectStrength;
        if (isThemeTransitionActive()) {
          (material.uniforms.uThemeWeights.value as THREE.Vector3).copy(targetWeights);
        }
      }

      // Match the drawn geometry to the shader bounds, including fading Kosmik frames.
      const showKosmik = currentWeights.z > 0.002;
      const dayDiskGeom = currentWeights.y > 0.002 ? blueDiskGeom : solarDiskGeom;
      diskMesh.geometry = showKosmik ? kosmikDiskGeom : dayDiskGeom;
      haloMesh.geometry = showKosmik ? kosmikHaloGeom : dayHaloGeom;

      // White geodesic triangles & contour rings
      wireMat.color.setHex(0xffffff);
      wireMat.opacity = effectStrength * (
        currentWeights.x * 0.46 +
        currentWeights.y * 0.28 +
        currentWeights.z * 0.28 +
        burstLevel * 0.24);

      innerThroatMat.color.setRGB(
        throatSolar.r * currentWeights.x + throatBlue.r * currentWeights.y + throatKosmik.r * currentWeights.z,
        throatSolar.g * currentWeights.x + throatBlue.g * currentWeights.y + throatKosmik.g * currentWeights.z,
        throatSolar.b * currentWeights.x + throatBlue.b * currentWeights.y + throatKosmik.b * currentWeights.z
      );
      innerThroatMat.opacity = effectStrength * (
        currentWeights.x * 0.46 +
        currentWeights.y * 0.48 +
        currentWeights.z * 0.28 +
        burstLevel * 0.28);

      photonCollarMat.color.setRGB(
        collarSolar.r * currentWeights.x + collarBlue.r * currentWeights.y + collarKosmik.r * currentWeights.z,
        collarSolar.g * currentWeights.x + collarBlue.g * currentWeights.y + collarKosmik.g * currentWeights.z,
        collarSolar.b * currentWeights.x + collarBlue.b * currentWeights.y + collarKosmik.b * currentWeights.z
      );
      photonCollarMat.opacity = effectStrength * (
        currentWeights.x * 0.56 +
        currentWeights.y * 0.62 +
        currentWeights.z * 0.38 +
        burstLevel * 0.30);
    };

    const timer = new THREE.Timer();
    let rafId = 0;
    let extraSpin = 0;
    let iceOrbitTime = 0;
    let jetElapsed = 0;
    const jetDuration = 2.35;

    burstTriggerRef.current = () => {
      if (isThemeTransitionActive()) return;
      jetGroup.visible = true;
      jetElapsed = 0;
    };

    let disposed = false;
    let readyFrame = 0;
    jetGroup.visible = false;

    const renderLoop = (timestamp: number) => {
      rafId = window.requestAnimationFrame(renderLoop);
      if (!inViewRef.current || document.visibilityState === "hidden") return;

      timer.update(timestamp);
      const dt = Math.min(timer.getDelta(), 0.05) || 0.016;
      const elapsed = timer.getElapsed();
      const activeTheme = themeRef.current;
      const minimal = reducedRef.current;
      if (isThemeTransitionActive()) {
        jetGroup.visible = false;
        jetElapsed = 0;
        orbitImpactRef.current = null;
      }

      let burstLevel = 0;
      let burstPhase = 0;
      if (jetGroup.visible) {
        jetElapsed += dt;
        if (jetElapsed >= jetDuration) {
          jetGroup.visible = false;
          jetElapsed = 0;
        } else {
          const norm = jetElapsed / jetDuration;
          burstLevel = Math.sin(Math.min(1, norm * 4.5) * Math.PI * 0.5) * Math.exp(-norm * 2.05);
          burstPhase = Math.min(1, jetElapsed / 1.35);
        }
      }

      const impactTime = orbitImpactRef.current;
      const impactAge = impactTime === null ? 1 : Math.max(0, (timestamp - impactTime) / 750);
      const impact = impactAge < 1 ? Math.sin(Math.PI * impactAge) * (1 - impactAge) : 0;
      const pulse = Math.max(burstLevel, impact * (minimal ? 0.68 : 1.32));

      if (!minimal && burstLevel > 0.01) {
        extraSpin += dt * burstLevel * 2.8;
      }

      applyMaterialsForTheme(activeTheme, dt, minimal, pulse);

      diskMat.uniforms.uBurst.value = pulse;
      diskMat.uniforms.uBurstPhase.value = impact > burstLevel ? Math.min(1, impactAge * 1.28) : burstPhase;
      haloMat.uniforms.uBurst.value = pulse;
      particleMat.uniforms.uBurst.value = pulse;
      sphereMat.uniforms.uBurst.value = pulse;
      kMat.uniforms.uBurst.value = pulse;
      kAuraMat.uniforms.uBurst.value = pulse;
      const fracture = !minimal && activeTheme === "light-blue" && jetGroup.visible
        ? Math.min(1, jetElapsed / 0.18) * (1 - THREE.MathUtils.smoothstep(jetElapsed, 1.4, jetDuration))
        : 0;
      sphereMat.uniforms.uFracture.value = fracture;
      kMat.uniforms.uFracture.value = fracture;
      const crackGrowth = Math.min(1, jetElapsed / 0.62);
      sphereMat.uniforms.uCrackGrowth.value = crackGrowth;
      kMat.uniforms.uCrackGrowth.value = crackGrowth;
      const fractureState = fracture > 0.02 ? "active" : "idle";
      if (host.dataset.fracture !== fractureState) host.dataset.fracture = fractureState;
      jetBeamMat.uniforms.uBurst.value = minimal ? burstLevel * 0.5 : burstLevel;

      jetMat.uniforms.uJetTime.value = jetElapsed;

      if (!minimal) {
        const animTime = elapsed + extraSpin * 0.45;
        diskMat.uniforms.uTime.value = animTime;
        haloMat.uniforms.uTime.value = animTime;
        particleMat.uniforms.uTime.value = animTime;
        bgStarMat.uniforms.uTime.value = elapsed;

        wireMesh.rotation.y = elapsed * 0.14 + extraSpin * 0.35;
        wireMesh.rotation.x = Math.sin(elapsed * 0.19) * 0.14;
        photonCollarContour.rotation.z = elapsed * 0.09;
        iceOrbitTime += dt * currentWeights.y;
        particles.rotation.z = elapsed * 0.18 + iceOrbitTime * 0.13 + extraSpin * 0.4;
        lensingParticles.rotation.z = elapsed * 0.04 + iceOrbitTime * 0.12;
      }

      const inter = interactionRef.current;
      if (!inter.dragging) {
        inter.rotY += inter.velY;
        inter.rotX += inter.velX;
        inter.velX *= 0.92;
        inter.velY *= 0.92;
        if (!minimal) {
          inter.rotY += (0 - inter.rotY) * 0.025;
          inter.rotX += (0 - inter.rotX) * 0.025;
        }
      }

      const tx = THREE.MathUtils.clamp(inter.rotX + inter.hoverX, -0.45, 0.45);
      const ty = THREE.MathUtils.clamp(inter.rotY + inter.hoverY, -0.55, 0.55);
      stageGroup.rotation.x = THREE.MathUtils.damp(stageGroup.rotation.x, tx, 7, dt);
      stageGroup.rotation.y = THREE.MathUtils.damp(stageGroup.rotation.y, ty, 7, dt);

      // Full-viewport 3D background stars respond smoothly to cursor parallax & stage rotation
      bgStarGroup.rotation.x = THREE.MathUtils.damp(bgStarGroup.rotation.x, tx * 0.24, 5, dt);
      bgStarGroup.rotation.y = THREE.MathUtils.damp(bgStarGroup.rotation.y, ty * 0.24, 5, dt);
      bgStarMat.uniforms.uParallax.value.x = THREE.MathUtils.damp(bgStarMat.uniforms.uParallax.value.x, -inter.hoverY * 2.6, 5, dt);
      bgStarMat.uniforms.uParallax.value.y = THREE.MathUtils.damp(bgStarMat.uniforms.uParallax.value.y, inter.hoverX * 2.6, 5, dt);

      const idleRy = minimal ? -0.12 : -0.10 + Math.sin(elapsed * 0.72) * 0.14;
      const idleRx = minimal ? 0.08 : 0.06 + Math.cos(elapsed * 0.56) * 0.06;
      const floatY = minimal ? 0 : Math.sin(elapsed * 1.4) * 0.028;
      kGroup.rotation.y = THREE.MathUtils.damp(kGroup.rotation.y, idleRy + ty * 0.62, 8, dt);
      kGroup.rotation.x = THREE.MathUtils.damp(kGroup.rotation.x, idleRx + tx * 0.58, 8, dt);
      kGroup.position.y = floatY;

      renderer.render(scene, camera);
    };

    // KHR_parallel_shader_compile lets the loader keep moving while programs link.
    void renderer.compileAsync(scene, camera).then(() => {
      if (disposed) return;
      applyMaterialsForTheme(themeRef.current, 0.016, true, 0);
      renderer.render(scene, camera);
      readyFrame = requestAnimationFrame(() => {
        if (disposed) return;
        renderer.domElement.style.opacity = "1";
        host.dataset.ready = "true";
        setCanvasReady(true);
        performance.mark("kurio:hero-ready");
        performance.measure("kurio:hero-boot", "kurio:hero-init", "kurio:hero-ready");
        onReadyRef.current?.();
        rafId = requestAnimationFrame(renderLoop);
      });
    }).catch(() => {
      if (!disposed) {
        setWebglFailed(true);
        onReadyRef.current?.();
      }
    });

    return () => {
      disposed = true;
      cancelAnimationFrame(readyFrame);
      delete host.dataset.ready;
      burstTriggerRef.current = null;
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", syncSize);
      bgStarGeom.dispose();
      bgStarMat.dispose();
      dayHaloGeom.dispose();
      kosmikHaloGeom.dispose();
      haloMat.dispose();
      lensDustGeom.dispose();
      solarDiskGeom.dispose();
      blueDiskGeom.dispose();
      kosmikDiskGeom.dispose();
      diskMat.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      innerThroatContour.geometry.dispose();
      innerThroatMat.dispose();
      photonCollarContour.geometry.dispose();
      photonCollarMat.dispose();
      sphereGeom.dispose();
      sphereMat.dispose();
      wireMesh.geometry.dispose();
      wireMat.dispose();
      jetGeom.dispose();
      jetMat.dispose();
      jetBeamGeom.dispose();
      jetBeamMat.dispose();
      kAuraGeom.dispose();
      kAuraMat.dispose();
      kGeom.dispose();
      kMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [bootAllowed]);

  const layout = useMemo(
    () => computeBlackHoleLayout(stageBounds.w, stageBounds.h),
    [stageBounds.w, stageBounds.h]
  );

  const revealTech = useCallback((item: OrbitTech) => {
    orbitImpactRef.current = performance.now();
    fallbackMarkRef.current?.animate(
      [{ filter: "brightness(1.8)" }, { filter: "brightness(1)" }],
      { duration: 580, easing: "ease-out" }
    );
    onTechSelect?.(item);
  }, [onTechSelect]);

  useEffect(() => {
    let rafId = 0;
    let previousTime = performance.now();
    const previousTransforms: string[] = [];
    const anchor = stageBounds.anchor;

    const updateOrbit = (now: number) => {
      const dt = Math.min((now - previousTime) / 1000, 0.05);
      previousTime = now;
      if (!reducedMotion && !hoveredTechId && inView) {
        orbitPhaseRef.current = (orbitPhaseRef.current + dt * 0.2) % (Math.PI * 2);
      }

      const selection = selectionRef.current;
      ORBIT_TECH_STACK.forEach((item, index) => {
        const button = orbitButtonsRef.current[index];
        if (!button) return;

        const angle = getOrbitAngle(index, orbitPhaseRef.current);
        let { x, y, front, scale, opacity } = computeOrbitCoords(item, angle, layout);
        const absorbing = selection?.index === index;

        if (absorbing) {
          const age = now - selection.startedAt;
          if (age < SPIRAL_DURATION) {
            const progress = THREE.MathUtils.clamp(age / SPIRAL_DURATION, 0, 1);
            const sweep = (Math.PI * 2) * progress ** 1.3;
            const spiral = computeOrbitCoords(item, selection.angle + sweep, layout);
            const remaining = (1 - progress) ** 1.45;
            x = spiral.x * remaining;
            y = spiral.y * remaining;
            front = spiral.front;
            opacity = (1 - THREE.MathUtils.smoothstep(progress, 0.64, 1)) * Math.max(spiral.opacity, 0.4);
            scale = spiral.scale * (0.20 + remaining * 0.80);
          } else if (!selection.impacted) {
            selection.impacted = true;
            revealTech(item);
          }

          if (age >= SPIRAL_DURATION) {
            const restored = THREE.MathUtils.smoothstep(age, RETURN_DELAY, RETURN_DELAY + RETURN_DURATION);
            opacity *= restored;
            scale *= 0.72 + restored * 0.28;
            if (restored >= 1) selectionRef.current = null;
          }
        }

        if (anchor) {
          const px = layout.centerX + x;
          const py = layout.centerY + y;
          const dx = Math.max(anchor.left - px, px - anchor.right, 0);
          const dy = Math.max(anchor.top - py, py - anchor.bottom, 0);
          opacity *= THREE.MathUtils.smoothstep(Math.hypot(dx, dy), 13, 31);
        }

        const style = button.style;
        const zIndex = front ? "22" : "4";
        const visibleOpacity = String(Math.round(opacity * 1000) / 1000);
        const pointerEvents = absorbing || opacity < 0.24 ? "none" : "auto";
        const transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;

        if (style.zIndex !== zIndex) style.zIndex = zIndex;
        if (style.opacity !== visibleOpacity) style.opacity = visibleOpacity;
        if (style.pointerEvents !== pointerEvents) style.pointerEvents = pointerEvents;
        if (previousTransforms[index] !== transform) {
          style.transform = transform;
          previousTransforms[index] = transform;
        }
        if (style.visibility !== "visible") style.visibility = "visible";
      });
    };

    const tick = (now: number) => {
      if (document.visibilityState === "hidden" || (hoveredTechId && !selectionRef.current)) {
        previousTime = now;
      } else {
        updateOrbit(now);
      }
      rafId = window.requestAnimationFrame(tick);
    };

    if (reducedMotion && selectionRef.current) {
      const selection = selectionRef.current;
      selectionRef.current = null;
      if (!selection.impacted) revealTech(ORBIT_TECH_STACK[selection.index]);
    }
    updateOrbit(previousTime);
    if (!reducedMotion && inView) rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [hoveredTechId, inView, layout, reducedMotion, revealTech, stageBounds.anchor]);

  const handleTechClick = (event: React.MouseEvent<HTMLButtonElement>, item: OrbitTech, index: number) => {
    event.stopPropagation();
    setHoveredTechId(null);
    if (reducedMotion || !inView) {
      revealTech(item);
      return;
    }
    if (selectionRef.current?.index === index) return;
    selectionRef.current = {
      index,
      angle: getOrbitAngle(index, orbitPhaseRef.current),
      startedAt: event.timeStamp,
      impacted: false,
    };
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    interactionRef.current.dragging = true;
    interactionRef.current.downX = event.clientX;
    interactionRef.current.downY = event.clientY;
    interactionRef.current.downTime = performance.now();
    interactionRef.current.prevX = event.clientX;
    interactionRef.current.prevY = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      const { offsetX, offsetY } = event.nativeEvent;
      const nx = THREE.MathUtils.clamp((offsetX - layout.centerX) / (stageBounds.w * 0.45), -1, 1);
      const ny = THREE.MathUtils.clamp((offsetY - layout.centerY) / (stageBounds.h * 0.45), -1, 1);
      interactionRef.current.hoverY = nx * 0.2;
      interactionRef.current.hoverX = ny * 0.14;
    }

    if (!interactionRef.current.dragging) return;
    const dx = event.clientX - interactionRef.current.prevX;
    const dy = event.clientY - interactionRef.current.prevY;
    interactionRef.current.prevX = event.clientX;
    interactionRef.current.prevY = event.clientY;
    interactionRef.current.velY = dx * 0.008;
    interactionRef.current.velX = dy * 0.008;
    interactionRef.current.rotY = THREE.MathUtils.clamp(interactionRef.current.rotY + interactionRef.current.velY, -0.5, 0.5);
    interactionRef.current.rotX = THREE.MathUtils.clamp(interactionRef.current.rotX + interactionRef.current.velX, -0.35, 0.35);
  };

  const activateCore = () => {
    if (isThemeTransitionActive()) return;
    burstTriggerRef.current?.();
    if (theme === "light-blue" && !reducedRef.current) triggerFrostEdge();
    if (theme === "light" && !reducedRef.current) triggerPageShake();
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const wasDragging = interactionRef.current.dragging;
    interactionRef.current.dragging = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    if (!wasDragging) return;
    const moveDist = Math.hypot(
      event.clientX - interactionRef.current.downX,
      event.clientY - interactionRef.current.downY
    );
    const holdMs = performance.now() - interactionRef.current.downTime;

    if (moveDist < 8 && holdMs < 1800) {
      const { offsetX, offsetY } = event.nativeEvent;
      const distCenter = Math.hypot(offsetX - layout.centerX, offsetY - layout.centerY);
      if (distCenter <= Math.max(layout.rxOuter * 1.45, layout.targetUnitPx * 3.4)) {
        activateCore();
      }
    }
  };

  const handlePointerCancel = (event: React.PointerEvent<HTMLDivElement>) => {
    interactionRef.current.dragging = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handlePointerLeave = () => {
    interactionRef.current.hoverX = 0;
    interactionRef.current.hoverY = 0;
  };

  const isKosmik = theme === "kosmik";
  const isLightBlue = theme === "light-blue";

  const hoveredItem = hoveredTechId
    ? ORBIT_TECH_STACK.find((item) => item.id === hoveredTechId) ?? null
    : null;

  const tooltipTop = Math.max(66, layout.centerY - layout.ryOuter - 28);

  return (
    <div className={`w-full h-full ${className}`}>
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onPointerLeave={handlePointerLeave}
        aria-label="Black Hole 3D interaktif Kurio dengan inti monogram K dan dua orbit teknologi, klik untuk memancarkan semburan jet kutub"
        className="relative isolate w-full h-full select-none cursor-grab active:cursor-grabbing overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: isKosmik
              ? `radial-gradient(720px circle at ${layout.centerX.toFixed(0)}px ${layout.centerY.toFixed(0)}px, rgba(125, 211, 252, 0.16), rgba(37, 99, 235, 0.1) 46%, transparent 74%)`
              : isLightBlue
                ? `radial-gradient(clamp(190px, 31vw, 480px) circle at ${layout.centerX.toFixed(0)}px ${layout.centerY.toFixed(0)}px, rgba(255, 255, 255, 0.66), rgba(125, 211, 252, 0.26) 42%, rgba(66, 133, 244, 0.11) 60%, transparent 76%)`
                : `radial-gradient(clamp(180px, 29vw, 440px) circle at ${layout.centerX.toFixed(0)}px ${layout.centerY.toFixed(0)}px, rgba(254, 243, 199, 0.44), rgba(245, 158, 11, 0.21) 42%, rgba(154, 52, 18, 0.10) 61%, transparent 76%)`,
          }}
        />

        <div ref={canvasHostRef} className="pointer-events-none absolute inset-0 z-10">
          {(!canvasReady || webglFailed) && (
            <BlackHoleFallback
              theme={theme}
              centerX={layout.centerX}
              centerY={layout.centerY}
              horizonRadius={layout.horizonRadius}
              markRef={fallbackMarkRef}
            />
          )}
        </div>

        <button
          type="button"
          aria-label="Aktifkan monogram K"
          onClick={activateCore}
          className="pointer-events-none absolute z-20 rounded-full bg-transparent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-accent-interactive)]"
          style={{ left: layout.centerX - layout.horizonRadius, top: layout.centerY - layout.horizonRadius, width: layout.horizonRadius * 2, height: layout.horizonRadius * 2 }}
        />

        {ORBIT_TECH_STACK.map((item, index) => {
          const svgSrc = `/images/tech/${isKosmik ? item.kosmikFile : item.lightFile}`;
          return (
            <button
              key={item.id}
              ref={(node) => { orbitButtonsRef.current[index] = node; }}
              type="button"
              onMouseEnter={() => setHoveredTechId(item.id)}
              onMouseLeave={() => setHoveredTechId((cur) => (cur === item.id ? null : cur))}
              onFocus={(event) => {
                if (event.currentTarget.matches(":focus-visible")) setHoveredTechId(item.id);
              }}
              onBlur={() => setHoveredTechId((cur) => (cur === item.id ? null : cur))}
              onPointerDown={(event) => event.stopPropagation()}
              onClick={(event) => handleTechClick(event, item, index)}
              aria-label={`${item.name}: ${item.role}. Buka karya terkait`}
              className="orbit-medallion"
              style={{ left: layout.centerX, top: layout.centerY }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={svgSrc}
                alt={item.name}
                width={17}
                height={17}
                data-tech-invert={"invertKosmik" in item && item.invertKosmik ? "kosmik" : undefined}
                className="w-[14px] h-[14px] sm:w-[17px] sm:h-[17px] object-contain pointer-events-none"
                loading="eager"
              />
            </button>
          );
        })}

        {hoveredItem && (
          <div
            role="status"
            style={{ left: `${layout.centerX.toFixed(1)}px`, top: `${tooltipTop.toFixed(1)}px` }}
            className="pointer-events-none absolute -translate-x-1/2 z-30 px-3.5 py-1.5 rounded-full ios-glass-elevated flex items-center gap-2 whitespace-nowrap shadow-lg"
          >
            <span className="text-xs font-semibold text-[var(--color-text-primary)]">
              {hoveredItem.name}
            </span>
            <span className="text-[11px] font-medium text-[var(--color-accent-interactive)]">
              {hoveredItem.role}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
