"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";
import { useExperienceStore, useHydratedStore } from "@/stores";

const KOSMIK_STARS = ["248, 250, 252", "125, 211, 252", "254, 243, 199"];

const LIGHT_SOLAR_BASE_GRADIENT =
  "radial-gradient(640px circle at 64% 43%, rgba(254, 243, 199, 0.72), rgba(245, 158, 11, 0.28) 42%, rgba(217, 119, 6, 0.14) 68%, transparent 86%), radial-gradient(620px circle at 86% 24%, rgba(245, 158, 11, 0.16), transparent 72%), radial-gradient(660px circle at 18% 18%, rgba(253, 230, 138, 0.56), rgba(245, 158, 11, 0.14) 52%, transparent 78%), radial-gradient(820px circle at 18% 76%, rgba(255, 253, 245, 0.94), rgba(254, 243, 199, 0.42) 56%, transparent 82%), linear-gradient(162deg, #FFFDF5 0%, #FFF7E0 48%, #FEF3C7 100%)";

const LIGHT_BLUE_BASE_GRADIENT =
  "radial-gradient(660px circle at 64% 43%, rgba(96, 165, 250, 0.26), rgba(56, 189, 248, 0.20) 44%, rgba(165, 243, 252, 0.14) 68%, transparent 86%), radial-gradient(640px circle at 84% 22%, rgba(103, 232, 249, 0.22), transparent 72%), radial-gradient(680px circle at 18% 16%, rgba(165, 243, 252, 0.44), rgba(96, 165, 250, 0.14) 54%, transparent 80%), radial-gradient(840px circle at 18% 78%, rgba(255, 255, 255, 0.96), rgba(240, 249, 255, 0.6) 58%, transparent 84%), linear-gradient(165deg, #FFFFFF 0%, #F0F9FF 44%, #E0F2FE 78%, #BAE6FD 100%)";

const LIGHT_COPY_MASK =
  "radial-gradient(ellipse 46% 35% at 18% 80%, rgba(0, 0, 0, 0.18), rgba(0, 0, 0, 0.76) 58%, #000 100%)";

const CANVAS_FRAME_MS = 1000 / 30;
const BH_ORBIT_TILT = -0.14;

function seededUnit(index: number, channel: number): number {
  const x = Math.sin((index + 1) * 19.31 + channel * 91.73) * 43758.5453;
  return x - Math.floor(x);
}

function clamp01(v: number): number {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function hash2D(ix: number, iy: number): number {
  const h = Math.sin(ix * 127.1 + iy * 311.7) * 43758.5453123;
  return h - Math.floor(h);
}

function valueNoise2D(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2D(ix, iy);
  const b = hash2D(ix + 1, iy);
  const c = hash2D(ix, iy + 1);
  const d = hash2D(ix + 1, iy + 1);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm2D(x: number, y: number): number {
  let value = 0;
  let amp = 0.5;
  let freqX = x;
  let freqY = y;
  for (let o = 0; o < 4; o++) {
    value += amp * valueNoise2D(freqX, freqY);
    const nx = freqX * 1.98 - freqY * 0.42;
    const ny = freqX * 0.42 + freqY * 1.98;
    freqX = nx;
    freqY = ny;
    amp *= 0.5;
  }
  return value;
}

interface StarPoint {
  x: number;
  y: number;
  r: number;
  opacity: number;
  tone: "primary" | "secondary" | "warm";
  glint: boolean;
}

const DEEP_STAR_POINTS: readonly StarPoint[] = Array.from({ length: 186 }, (_, i) => {
  const toneRoll = seededUnit(i, 5);
  return {
    x: Number((seededUnit(i, 1) * 1440).toFixed(1)),
    y: Number((seededUnit(i, 2) * 900).toFixed(1)),
    r: Number((0.42 + Math.pow(seededUnit(i, 3), 1.8) * 1.38).toFixed(2)),
    opacity: Number((0.32 + seededUnit(i, 4) * 0.56).toFixed(2)),
    tone: toneRoll > 0.62 ? "warm" : toneRoll > 0.3 ? "secondary" : "primary",
    glint: i % 19 === 0,
  };
});

interface TwinkleStar {
  nx: number;
  ny: number;
  radius: number;
  baseAlpha: number;
  speed: number;
  phase: number;
  depth: number;
  tone: 0 | 1 | 2;
  glint: boolean;
}

const TWINKLE_STARS: readonly TwinkleStar[] = Array.from({ length: 440 }, (_, i) => {
  const layerRoll = seededUnit(i, 16);
  const depth = 0.25 + layerRoll * 0.95;
  const toneRoll = seededUnit(i, 17);
  const tone: 0 | 1 | 2 = toneRoll > 0.62 ? 2 : toneRoll > 0.32 ? 1 : 0;
  return {
    nx: seededUnit(i, 11),
    ny: seededUnit(i, 12),
    radius: 0.47 + Math.pow(seededUnit(i, 13), 1.85) * 1.64,
    baseAlpha: 0.36 + seededUnit(i, 14) * 0.54,
    speed: 0.62 + seededUnit(i, 15) * 1.84,
    phase: seededUnit(i, 18) * Math.PI * 2,
    depth,
    tone,
    glint: i % 18 === 0,
  };
});

interface JovianEddy {
  orbitRxFrac: number;
  orbitRyFrac: number;
  angularSpeed: number;
  phase: number;
  tiltOffset: number;
  scaleX: number;
  scaleY: number;
  variant: 0 | 1;
  alpha: number;
  skyLiftY: number;
}

// 10 gumpalan pusaran awan kotor Jupiter berputar terpusat mengelilingi bunderan Black Hole.
const JOVIAN_EDDIES: readonly JovianEddy[] = [
  { orbitRxFrac: 0.22, orbitRyFrac: 0.14, angularSpeed: 0.095, phase: 0.2, tiltOffset: 0.08, scaleX: 1.48, scaleY: 0.68, variant: 0, alpha: 0.52, skyLiftY: 0 },
  { orbitRxFrac: 0.26, orbitRyFrac: 0.17, angularSpeed: -0.072, phase: 1.5, tiltOffset: -0.14, scaleX: 1.58, scaleY: 0.64, variant: 1, alpha: 0.48, skyLiftY: 0 },
  { orbitRxFrac: 0.30, orbitRyFrac: 0.20, angularSpeed: 0.084, phase: 2.7, tiltOffset: 0.18, scaleX: 1.42, scaleY: 0.72, variant: 0, alpha: 0.46, skyLiftY: 0 },
  { orbitRxFrac: 0.20, orbitRyFrac: 0.12, angularSpeed: -0.105, phase: 3.9, tiltOffset: -0.10, scaleX: 1.36, scaleY: 0.70, variant: 1, alpha: 0.50, skyLiftY: 0 },
  { orbitRxFrac: 0.33, orbitRyFrac: 0.22, angularSpeed: 0.068, phase: 5.1, tiltOffset: 0.22, scaleX: 1.54, scaleY: 0.62, variant: 1, alpha: 0.42, skyLiftY: 0 },
  { orbitRxFrac: 0.24, orbitRyFrac: 0.15, angularSpeed: 0.088, phase: 4.3, tiltOffset: -0.16, scaleX: 1.40, scaleY: 0.66, variant: 0, alpha: 0.48, skyLiftY: 0 },
  { orbitRxFrac: 0.35, orbitRyFrac: 0.24, angularSpeed: -0.058, phase: 0.9, tiltOffset: 0.12, scaleX: 1.50, scaleY: 0.66, variant: 0, alpha: 0.38, skyLiftY: -0.04 },
  { orbitRxFrac: 0.29, orbitRyFrac: 0.19, angularSpeed: 0.074, phase: 2.1, tiltOffset: -0.08, scaleX: 1.44, scaleY: 0.68, variant: 1, alpha: 0.42, skyLiftY: -0.03 },
  { orbitRxFrac: 0.37, orbitRyFrac: 0.25, angularSpeed: -0.052, phase: 3.4, tiltOffset: 0.26, scaleX: 1.60, scaleY: 0.60, variant: 1, alpha: 0.34, skyLiftY: -0.05 },
  { orbitRxFrac: 0.18, orbitRyFrac: 0.11, angularSpeed: 0.112, phase: 5.7, tiltOffset: -0.12, scaleX: 1.34, scaleY: 0.72, variant: 0, alpha: 0.44, skyLiftY: 0 },
];

interface OrbitWinterParticle {
  kind: "snow" | "ice";
  variant: 0 | 1 | 2;
  rxFrac: number;
  ryFrac: number;
  orbitSpeed: number;
  phase: number;
  radialAmp: number;
  radialSpeed: number;
  size: number;
  spinRate: number;
  baseAngle: number;
  alpha: number;
}

// 38 partikel butiran putih salju (#FFFFFF) & kristal heksagonal es yang ikut mengitari zona Black Hole.
const ORBIT_WINTER_PARTICLES: readonly OrbitWinterParticle[] = Array.from({ length: 38 }, (_, i) => {
  const isSnow = i < 22;
  const ringSpread = 0.14 + Math.pow(seededUnit(i, 71), 0.85) * 0.28;
  return {
    kind: isSnow ? "snow" : "ice",
    variant: (isSnow ? i % 2 : i % 3) as 0 | 1 | 2,
    rxFrac: ringSpread,
    ryFrac: ringSpread * (0.56 + seededUnit(i, 72) * 0.24),
    orbitSpeed: (0.09 + seededUnit(i, 73) * 0.11) * (i % 4 === 0 ? 0.78 : 1),
    phase: seededUnit(i, 74) * Math.PI * 2,
    radialAmp: 4 + seededUnit(i, 75) * 10,
    radialSpeed: 0.7 + seededUnit(i, 76) * 1.1,
    size: isSnow ? 9 + seededUnit(i, 77) * 13 : 16 + seededUnit(i, 77) * 18,
    spinRate: (seededUnit(i, 78) - 0.5) * 0.55,
    baseAngle: seededUnit(i, 79) * Math.PI * 2,
    alpha: isSnow ? 0.65 + seededUnit(i, 80) * 0.33 : 0.54 + seededUnit(i, 80) * 0.38,
  };
});

interface SkyWinterParticle {
  kind: "snow" | "ice";
  variant: 0 | 1 | 2;
  nx: number;
  ny: number;
  driftX: number;
  driftY: number;
  size: number;
  shimmerSpeed: number;
  phase: number;
  alpha: number;
  depth: number;
}

// 20 serpihan salju putih lembut + kristal es menyapu langit hingga sudut kiri-atas di belakang logo.
const SKY_WINTER_PARTICLES: readonly SkyWinterParticle[] = Array.from({ length: 20 }, (_, i) => {
  const isSnow = i < 12;
  const depth = 0.3 + seededUnit(i, 81) * 0.7;
  const upperLeftBias = i % 2 === 0;
  return {
    kind: isSnow ? "snow" : "ice",
    variant: (isSnow ? i % 2 : i % 3) as 0 | 1 | 2,
    nx: upperLeftBias ? 0.04 + seededUnit(i, 82) * 0.46 : seededUnit(i, 82),
    ny: upperLeftBias ? 0.06 + seededUnit(i, 83) * 0.36 : seededUnit(i, 83) * 0.72,
    driftX: 8 + seededUnit(i, 84) * 10,
    driftY: 11 + seededUnit(i, 85) * 12,
    size: isSnow ? 8 + seededUnit(i, 86) * 11 : 14 + seededUnit(i, 86) * 16,
    shimmerSpeed: 0.75 + seededUnit(i, 87) * 1.2,
    phase: seededUnit(i, 88) * Math.PI * 2,
    alpha: isSnow ? 0.56 + depth * 0.36 : 0.44 + depth * 0.38,
    depth,
  };
});

interface AtmosphericSpriteBank {
  jovianOuterSwirl: HTMLCanvasElement;
  jovianInnerSwirl: HTMLCanvasElement;
  jovianEddies: readonly HTMLCanvasElement[];
  snowPuffs: readonly HTMLCanvasElement[];
  iceCrystals: readonly HTMLCanvasElement[];
  kosmikGlint: HTMLCanvasElement;
}

const cachedSprites: Partial<AtmosphericSpriteBank> = {};

function createOffscreenCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D | null] {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  return [c, c.getContext("2d")];
}

// Ramp RGB awan atmosfer Jupiter: cream hangat, kuning ochre, amber hangat, terracotta/sienna kotor lembut.
const JOVIAN_STOPS: readonly (readonly [number, number, number])[] = [
  [254, 243, 199], // #FEF3C7 cream hangat
  [245, 158, 11],  // #F59E0B kuning ochre
  [217, 119, 6],   // #D97706 amber
  [180, 83, 9],    // #B45309 tembaga kotor
  [154, 52, 18],   // #9A3412 terracotta/sienna lembut
];

function sampleJovianColor(t: number): readonly [number, number, number] {
  const clamped = clamp01(t) * (JOVIAN_STOPS.length - 1);
  const i0 = Math.floor(clamped);
  const i1 = Math.min(JOVIAN_STOPS.length - 1, i0 + 1);
  const f = clamped - i0;
  const c0 = JOVIAN_STOPS[i0];
  const c1 = JOVIAN_STOPS[i1];
  return [
    Math.round(c0[0] + (c1[0] - c0[0]) * f),
    Math.round(c0[1] + (c1[1] - c0[1]) * f),
    Math.round(c0[2] + (c1[2] - c0[2]) * f),
  ];
}

function bakeJovianSwirlSprite(size: number, twistAmount: number, seedOffset: number, bandFreq: number): HTMLCanvasElement {
  const [canvas, ctx] = createOffscreenCanvas(size);
  if (!ctx) return canvas;

  const img = ctx.createImageData(size, size);
  const data = img.data;
  const half = size * 0.5;

  for (let y = 0; y < size; y++) {
    const dy = (y - half) / half;
    for (let x = 0; x < size; x++) {
      const dx = (x - half) / half;
      const r = Math.hypot(dx, dy);
      const offset = (y * size + x) * 4;
      if (r >= 0.99) {
        data[offset + 3] = 0;
        continue;
      }

      const ang = Math.atan2(dy, dx);
      const baseWarp = fbm2D(dx * 2.2 + seedOffset, dy * 2.2 - seedOffset * 0.6);
      const spiralAng = ang + (1.0 - smoothstep(0.05, 0.96, r)) * twistAmount + baseWarp * 2.4;
      const sx = Math.cos(spiralAng) * (1.35 + r * 2.9);
      const sy = Math.sin(spiralAng) * (1.35 + r * 2.9);

      const swirlNoise = fbm2D(sx + seedOffset * 0.7, sy - seedOffset * 0.4);
      const dustDetail = fbm2D(sx * 1.85 + swirlNoise * 2.1, sy * 1.85 - swirlNoise * 1.65);

      const cloudBillow = 0.5 + 0.5 * Math.sin(r * bandFreq + swirlNoise * 5.2 + Math.cos(ang * 2 + r * 3.5) * 0.9);
      const eddyCurl = 0.5 + 0.5 * Math.sin((dustDetail - 0.45) * 8.6 + baseWarp * 4.0);

      const colorMix = clamp01(cloudBillow * 0.46 + swirlNoise * 0.34 + (1 - eddyCurl) * 0.24);
      const [cr, cg, cb] = sampleJovianColor(colorMix);

      // Ring cloud halo focus around the sphere edge (r ~ 0.32..0.95)
      const ringProfile = smoothstep(0.22, 0.44, r) * (1 - smoothstep(0.56, 0.97, r));
      const puffDensity = clamp01(0.24 + eddyCurl * 0.48 + (1 - cloudBillow) * 0.3);
      data[offset] = cr;
      data[offset + 1] = cg;
      data[offset + 2] = cb;
      data[offset + 3] = Math.round(clamp01(ringProfile * puffDensity) * 225);
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas;
}

function bakeJovianEddyWisp(seedOffset: number): HTMLCanvasElement {
  const size = 168;
  const [canvas, ctx] = createOffscreenCanvas(size);
  if (!ctx) return canvas;

  const img = ctx.createImageData(size, size);
  const data = img.data;
  const half = size * 0.5;

  for (let y = 0; y < size; y++) {
    const dy = (y - half) / half;
    for (let x = 0; x < size; x++) {
      const dx = (x - half) / half;
      const r = Math.hypot(dx * 0.9, dy * 1.2);
      const offset = (y * size + x) * 4;
      if (r >= 0.98) {
        data[offset + 3] = 0;
        continue;
      }

      const ang = Math.atan2(dy, dx);
      const curl = ang + (1 - r) * 3.8 + seedOffset;
      const fx = Math.cos(curl) * (1.15 + r * 2.5);
      const fy = Math.sin(curl) * (1.15 + r * 2.5);
      const n1 = fbm2D(fx + seedOffset, fy - seedOffset);
      const n2 = fbm2D(fx * 2.1 + n1 * 1.8, fy * 2.1 - n1 * 1.6);

      const bandMask = 0.5 + 0.5 * Math.sin(r * 9.5 + n1 * 4.5);
      const colorMix = clamp01(bandMask * 0.42 + n2 * 0.58);
      const [cr, cg, cb] = sampleJovianColor(colorMix);

      const falloff = 1 - smoothstep(0.14, 0.96, r);
      const density = smoothstep(0.22, 0.84, n2 * 0.65 + (1 - bandMask) * 0.35);
      data[offset] = cr;
      data[offset + 1] = cg;
      data[offset + 2] = cb;
      data[offset + 3] = Math.round(clamp01(falloff * density) * 215);
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas;
}

function bakeSnowPuffSprite(variant: 0 | 1): HTMLCanvasElement {
  const size = 48;
  const [canvas, ctx] = createOffscreenCanvas(size);
  if (!ctx) return canvas;

  const half = size * 0.5;
  if (variant === 0) {
    // Serpihan/gumpalan salju putih cerah bercahaya lembut
    const grad = ctx.createRadialGradient(half, half, 1, half, half, half - 2);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.36, "rgba(255, 255, 255, 0.86)");
    grad.addColorStop(0.7, "rgba(224, 242, 254, 0.34)");
    grad.addColorStop(1, "rgba(224, 242, 254, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
  } else {
    // Butiran salju putih tajam berkilau dengan core padat
    const grad = ctx.createRadialGradient(half, half, 1, half, half, half - 4);
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.28, "rgba(240, 249, 255, 0.9)");
    grad.addColorStop(0.6, "rgba(186, 230, 253, 0.25)");
    grad.addColorStop(1, "rgba(186, 230, 253, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(half, half, 4.2, 0, Math.PI * 2);
    ctx.fill();
  }
  return canvas;
}

function bakeIceCrystalSprite(variant: 0 | 1 | 2): HTMLCanvasElement {
  const size = 64;
  const [canvas, ctx] = createOffscreenCanvas(size);
  if (!ctx) return canvas;

  const half = size * 0.5;
  ctx.save();
  ctx.translate(half, half);

  const halo = ctx.createRadialGradient(0, 0, 1, 0, 0, 28);
  halo.addColorStop(0, "rgba(255, 255, 255, 0.82)");
  halo.addColorStop(0.42, "rgba(224, 242, 254, 0.44)");
  halo.addColorStop(1, "rgba(103, 232, 249, 0)");
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, 28, 0, Math.PI * 2);
  ctx.fill();

  if (variant === 0) {
    ctx.strokeStyle = "rgba(255, 255, 255, 0.98)";
    ctx.lineCap = "round";
    ctx.lineWidth = 1.6;
    for (let k = 0; k < 6; k++) {
      ctx.save();
      ctx.rotate((k * Math.PI) / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -21);
      ctx.moveTo(-4.2, -13);
      ctx.lineTo(0, -16.5);
      ctx.lineTo(4.2, -13);
      ctx.moveTo(-2.8, -7.5);
      ctx.lineTo(0, -10);
      ctx.lineTo(2.8, -7.5);
      ctx.stroke();
      ctx.restore();
    }
    ctx.strokeStyle = "rgba(56, 189, 248, 0.72)";
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3;
      const px = Math.cos(a) * 6.5;
      const py = Math.sin(a) * 6.5;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  } else if (variant === 1) {
    const prismGrad = ctx.createLinearGradient(-16, -16, 16, 16);
    prismGrad.addColorStop(0, "rgba(255, 255, 255, 0.98)");
    prismGrad.addColorStop(0.5, "rgba(224, 242, 254, 0.88)");
    prismGrad.addColorStop(1, "rgba(103, 232, 249, 0.78)");
    ctx.fillStyle = prismGrad;
    ctx.beginPath();
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 3 - Math.PI / 6;
      const px = Math.cos(a) * 15;
      const py = Math.sin(a) * 15;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(96, 165, 250, 0.56)";
    ctx.lineWidth = 1.15;
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
    ctx.lineWidth = 0.95;
    ctx.beginPath();
    ctx.moveTo(-12, -7);
    ctx.lineTo(12, 7);
    ctx.moveTo(12, -7);
    ctx.lineTo(-12, 7);
    ctx.moveTo(0, -14);
    ctx.lineTo(0, 14);
    ctx.stroke();
  } else {
    const starGrad = ctx.createLinearGradient(-18, -18, 18, 18);
    starGrad.addColorStop(0, "#FFFFFF");
    starGrad.addColorStop(0.55, "#A5F3FC");
    starGrad.addColorStop(1, "#60A5FA");
    ctx.fillStyle = starGrad;
    ctx.beginPath();
    const spikes = 8;
    for (let k = 0; k < spikes; k++) {
      const a = (k * Math.PI) / (spikes / 2);
      const r = k % 2 === 0 ? 19 : 4.2;
      const px = Math.cos(a) * r;
      const py = Math.sin(a) * r;
      if (k === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(0, 0, 3.6, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
  return canvas;
}

function bakeKosmikGlintSprite(): HTMLCanvasElement {
  const size = 32;
  const [canvas, ctx] = createOffscreenCanvas(size);
  if (!ctx) return canvas;

  const half = size * 0.5;
  const grad = ctx.createRadialGradient(half, half, 0.5, half, half, half);
  grad.addColorStop(0, "rgba(248, 250, 252, 0.9)");
  grad.addColorStop(0.35, "rgba(125, 211, 252, 0.34)");
  grad.addColorStop(1, "rgba(125, 211, 252, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

// Bake only the active theme's sprites when they are first drawn.
const atmosphericSprites: AtmosphericSpriteBank = {
  get jovianOuterSwirl() { return cachedSprites.jovianOuterSwirl ??= bakeJovianSwirlSprite(288, 2.8, 1.4, 14.5); },
  get jovianInnerSwirl() { return cachedSprites.jovianInnerSwirl ??= bakeJovianSwirlSprite(256, -3.4, 4.9, 17.5); },
  get jovianEddies() { return cachedSprites.jovianEddies ??= [bakeJovianEddyWisp(1.2), bakeJovianEddyWisp(3.8)]; },
  get snowPuffs() { return cachedSprites.snowPuffs ??= [bakeSnowPuffSprite(0), bakeSnowPuffSprite(1)]; },
  get iceCrystals() { return cachedSprites.iceCrystals ??= [bakeIceCrystalSprite(0), bakeIceCrystalSprite(1), bakeIceCrystalSprite(2)]; },
  get kosmikGlint() { return cachedSprites.kosmikGlint ??= bakeKosmikGlintSprite(); },
};

const HeroAtmosphere = React.memo(function HeroAtmosphere() {
  return (
    <div className="ios-hero-atmosphere" aria-hidden="true">
      <div className="ios-hero-cloud ios-hero-cloud-primary"><span /></div>
      <div className="ios-hero-cloud ios-hero-cloud-secondary"><span /></div>
      <div className="ios-hero-cloud ios-hero-cloud-tail"><span /></div>
      <div className="ios-hero-snow">
        {Array.from({ length: 20 }, (_, index) => (
          <span
            key={index}
            style={{
              left: `${(seededUnit(index, 101) * 100).toFixed(2)}%`,
              top: `${(seededUnit(index, 102) * 72).toFixed(2)}%`,
              width: `${index % 4 === 0 ? 5 : 2}px`,
              height: `${index % 4 === 0 ? 5 : 2}px`,
              animationDelay: `${index * -1.7}s`,
              animationDuration: `${18 + index % 7 * 2}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
});

function isLightBlueTheme(mode: string): boolean {
  return mode === "light-blue";
}

/**
 * Kanvas atmosferik tiga mode:
 * - light: Pusaran awan kotor ala Jupiter mengelilingi bunderan Black Hole sambil menjaga teks kiri lega.
 * - light-blue: Langit putih-biru es terang + butiran putih salju & kristal es heksagonal yang mengitari Black Hole.
 * - kosmik: Langit malam penuh bintang edge-to-edge 100% viewport.
 */
export function AmbientLiquidBackdrop({ hero = false }: { hero?: boolean }) {
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const theme = useHydratedStore((s) => s.theme, "light");
  const systemReduced = useReducedMotion();
  const isKosmik = theme === "kosmik";
  const isLightBlue = isLightBlueTheme(theme);
  const minimal = reducedMotion || Boolean(systemReduced);

  const parallaxRef = useRef<HTMLDivElement>(null);
  const twinkleCanvasRef = useRef<HTMLCanvasElement>(null);
  const pointerTargetRef = useRef({ x: 0, y: 0 });
  const pointerCurrentRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const el = parallaxRef.current;
    if (hero) return;
    if (minimal) {
      pointerTargetRef.current = { x: 0, y: 0 };
      pointerCurrentRef.current = { x: 0, y: 0 };
      if (el) el.style.transform = "translate3d(0px, 0px, 0)";
      return;
    }

    const onPointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      pointerTargetRef.current.x = -nx * 20;
      pointerTargetRef.current.y = -ny * 14;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [hero, minimal]);

  useEffect(() => {
    if (hero) return;
    const canvas = twinkleCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sprites = atmosphericSprites;
    let width = window.innerWidth || 1440;
    let height = window.innerHeight || 900;
    let starCount = 0;

    const renderParticles = (timeSec: number) => {
      ctx.clearRect(0, 0, width, height);

      const pEl = parallaxRef.current;
      const cur = pointerCurrentRef.current;
      const tgt = pointerTargetRef.current;
      if (!minimal) {
        const dx = tgt.x - cur.x;
        const dy = tgt.y - cur.y;
        if (Math.abs(dx) > 0.02 || Math.abs(dy) > 0.02) {
          cur.x += dx * 0.07;
          cur.y += dy * 0.07;
          if (pEl) {
            pEl.style.transform = `translate3d(${cur.x.toFixed(2)}px, ${cur.y.toFixed(2)}px, 0)`;
          }
        }
      }

      if (isKosmik) {
        for (let i = 0; i < starCount; i++) {
          const star = TWINKLE_STARS[i];
          const driftX = minimal ? 0 : Math.sin(timeSec * 0.14 + star.phase) * 5.5 * star.depth;
          const driftY = minimal ? 0 : Math.cos(timeSec * 0.11 + star.phase) * 4.0 * star.depth;
          const px = ((star.nx * width + cur.x * (0.55 + star.depth * 0.9) + driftX) % width + width) % width;
          const py = ((star.ny * height + cur.y * (0.55 + star.depth * 0.9) + driftY) % height + height) % height;

          const twinkle = minimal
            ? 0.85
            : 0.42 + 0.58 * (0.5 + 0.5 * Math.sin(timeSec * star.speed + star.phase));
          const alpha = star.baseAlpha * twinkle;
          if (alpha < 0.05) continue;

          const fillStyle = `rgba(${KOSMIK_STARS[star.tone]}, ${alpha.toFixed(3)})`;
          ctx.fillStyle = fillStyle;
          ctx.beginPath();
          ctx.arc(px, py, star.radius, 0, Math.PI * 2);
          ctx.fill();

          if (star.glint) {
            const glowSize = star.radius * 5.6;
            ctx.globalAlpha = alpha * 0.45;
            ctx.drawImage(sprites.kosmikGlint, px - glowSize * 0.5, py - glowSize * 0.5, glowSize, glowSize);
            ctx.globalAlpha = 1;

            const arm = star.radius * 2.65 + (minimal ? 1.4 : twinkle * 2.2);
            ctx.strokeStyle = fillStyle;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(px - arm, py);
            ctx.lineTo(px + arm, py);
            ctx.moveTo(px, py - arm);
            ctx.lineTo(px, py + arm);
            ctx.stroke();
          }
        }
        return;
      }

      const isCompact = width < 768;
      const centerX = width * (isCompact ? 0.5 : 0.64) + cur.x * 0.55;
      const centerY = height * (isCompact ? 0.36 : 0.44) + cur.y * 0.45;
      const stageScale = Math.max(width, height);
      const t = minimal ? 2.4 : timeSec;

      if (isLightBlue) {
        const cosTilt = Math.cos(BH_ORBIT_TILT);
        const sinTilt = Math.sin(BH_ORBIT_TILT);

        // 1. Butiran putih salju (#FFFFFF) & kristal heksagonal es mengitari zona Black Hole
        for (let i = 0; i < ORBIT_WINTER_PARTICLES.length; i++) {
          const p = ORBIT_WINTER_PARTICLES[i];
          const theta = p.phase + t * p.orbitSpeed;
          const wobble = Math.sin(t * p.radialSpeed + p.phase) * p.radialAmp;
          const baseScale = isCompact ? width * 0.92 : stageScale * 0.88;
          const ox = Math.cos(theta) * (baseScale * p.rxFrac + wobble);
          const oy = Math.sin(theta) * (baseScale * p.ryFrac + wobble * 0.55);

          const px = centerX + ox * cosTilt - oy * sinTilt;
          const py = centerY + ox * sinTilt + oy * cosTilt;
          const shimmer = minimal ? 0.92 : 0.72 + 0.28 * Math.sin(t * p.radialSpeed + p.phase);
          const sprite =
            p.kind === "snow"
              ? sprites.snowPuffs[p.variant % 2]
              : sprites.iceCrystals[p.variant];

          ctx.save();
          ctx.translate(px, py);
          if (p.kind === "ice") {
            ctx.rotate(p.baseAngle + (minimal ? 0 : t * p.spinRate));
          }
          ctx.globalAlpha = p.alpha * shimmer;
          ctx.drawImage(sprite, -p.size * 0.5, -p.size * 0.5, p.size, p.size);
          ctx.restore();
        }

        // 2. Serpihan salju putih & kristal es lembut melayang di langit cerah
        const spanW = width + 64;
        const spanH = height + 64;
        for (let i = 0; i < SKY_WINTER_PARTICLES.length; i++) {
          const p = SKY_WINTER_PARTICLES[i];
          const sway = Math.sin(t * 0.48 + p.phase) * 14 * p.depth;
          const rawX = p.nx * spanW + p.driftX * t * p.depth + sway + cur.x * (0.35 + p.depth * 0.55);
          const rawY = p.ny * spanH + p.driftY * t * p.depth + cur.y * (0.3 + p.depth * 0.45);
          const px = ((rawX % spanW) + spanW) % spanW - 32;
          const py = ((rawY % spanH) + spanH) % spanH - 32;
          const shimmer = minimal ? 0.9 : 0.68 + 0.32 * Math.sin(t * p.shimmerSpeed + p.phase);
          const sprite =
            p.kind === "snow"
              ? sprites.snowPuffs[p.variant % 2]
              : sprites.iceCrystals[p.variant];

          ctx.save();
          ctx.translate(px, py);
          if (p.kind === "ice") {
            ctx.rotate(p.phase + t * 0.16);
          }
          ctx.globalAlpha = p.alpha * shimmer;
          ctx.drawImage(sprite, -p.size * 0.5, -p.size * 0.5, p.size, p.size);
          ctx.restore();
        }
        return;
      }

      // Tema light (Kuning / Solar): Awan kotor ala Jupiter berputar terpusat mengelilingi bunderan + ekor kabut lembut kiri-atas
      const outerSize = stageScale * (isCompact ? 0.72 : 0.54);
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(0.24 + t * 0.048);
      ctx.scale(1.18, 0.82);
      ctx.globalAlpha = 0.64;
      ctx.drawImage(sprites.jovianOuterSwirl, -outerSize * 0.5, -outerSize * 0.5, outerSize, outerSize);
      ctx.restore();

      const innerSize = stageScale * (isCompact ? 0.52 : 0.39);
      ctx.save();
      ctx.translate(centerX + width * 0.01, centerY);
      ctx.rotate(-0.38 - t * 0.072);
      ctx.scale(1.22, 0.78);
      ctx.globalAlpha = 0.58;
      ctx.drawImage(sprites.jovianInnerSwirl, -innerSize * 0.5, -innerSize * 0.5, innerSize, innerSize);
      ctx.restore();

      // Ekor kabut awan Jupiter halus di sudut kiri-atas belakang logo & di atas judul (desktop & mobile atas)
      const tailSize = stageScale * (isCompact ? 0.56 : 0.46);
      ctx.save();
      ctx.translate(width * (isCompact ? 0.24 : 0.19) + cur.x * 0.25, height * (isCompact ? 0.16 : 0.18) + cur.y * 0.22);
      ctx.rotate(0.62 + t * 0.022);
      ctx.scale(1.36, 0.72);
      ctx.globalAlpha = 0.26;
      ctx.drawImage(sprites.jovianOuterSwirl, -tailSize * 0.5, -tailSize * 0.5, tailSize, tailSize);
      ctx.restore();

      ctx.save();
      ctx.translate(width * (isCompact ? 0.42 : 0.34) + cur.x * 0.22, height * (isCompact ? 0.12 : 0.22) + cur.y * 0.2);
      ctx.rotate(-0.18 - t * 0.032);
      ctx.scale(1.42, 0.64);
      ctx.globalAlpha = 0.28;
      ctx.drawImage(sprites.jovianEddies[1], -tailSize * 0.28, -tailSize * 0.28, tailSize * 0.56, tailSize * 0.56);
      ctx.restore();

      // 10 gumpalan eddy awan kotor Jupiter berputar di cincin orbit sekeliling bola Black Hole
      const cosOrbit = Math.cos(BH_ORBIT_TILT);
      const sinOrbit = Math.sin(BH_ORBIT_TILT);
      const ringBasis = isCompact ? width * 0.9 : stageScale * 0.84;

      for (let i = 0; i < JOVIAN_EDDIES.length; i++) {
        const eddy = JOVIAN_EDDIES[i];
        const a = eddy.phase + t * eddy.angularSpeed;
        const ox = Math.cos(a) * (ringBasis * eddy.orbitRxFrac);
        const oy = Math.sin(a) * (ringBasis * eddy.orbitRyFrac);
        const ex = centerX + ox * cosOrbit - oy * sinOrbit + cur.x * 0.35;
        const ey = centerY + ox * sinOrbit + oy * cosOrbit + height * eddy.skyLiftY + cur.y * 0.28;
        const baseSize = Math.min(185, Math.max(96, stageScale * 0.115));

        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(BH_ORBIT_TILT + eddy.tiltOffset + a * 0.35);
        ctx.scale(eddy.scaleX, eddy.scaleY);
        ctx.globalAlpha = eddy.alpha;
        ctx.drawImage(sprites.jovianEddies[eddy.variant], -baseSize * 0.5, -baseSize * 0.5, baseSize, baseSize);
        ctx.restore();
      }
    };

    const hostEl = canvas.parentElement ?? canvas;
    const resize = () => {
      const rect = hostEl.getBoundingClientRect();
      width = Math.max(
        Math.round(rect.width) || 0,
        hostEl.clientWidth || 0,
        document.documentElement.clientWidth || 0,
        window.innerWidth || 1440
      );
      height = Math.max(
        Math.round(rect.height) || 0,
        hostEl.clientHeight || 0,
        document.documentElement.clientHeight || 0,
        window.innerHeight || 900
      );
      const dpr = Math.min(window.devicePixelRatio || 1, 1.4);
      const density = Math.min(1, Math.max(0.56, Math.sqrt((width * height) / (1440 * 900))));
      starCount = Math.round(TWINKLE_STARS.length * density);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      renderParticles(0);
    };

    resize();
    window.addEventListener("resize", resize);
    const resizeObserver = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(hostEl);

    if (minimal) {
      return () => {
        resizeObserver?.disconnect();
        window.removeEventListener("resize", resize);
      };
    }

    let rafId = 0;
    const startMs = performance.now();
    let lastFrame = -Infinity;
    const tick = (now: number) => {
      if (document.visibilityState !== "hidden" && now - lastFrame >= CANVAS_FRAME_MS) {
        lastFrame = now;
        renderParticles((now - startMs) * 0.001);
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(rafId);
    };
  }, [hero, isKosmik, isLightBlue, minimal]);

  const resolveKosmikStarColor = (tone: StarPoint["tone"]) => {
    if (tone === "warm") return "#fde68a";
    if (tone === "secondary") return "#7dd3fc";
    return "#f8fafc";
  };


  return (
    <div
      className="ios-ambient-canvas"
      data-reduced-motion={minimal ? "true" : "false"}
      style={{
        opacity: "var(--theme-fx-intensity, 1)",
        background: isKosmik
          ? undefined
          : isLightBlue
            ? LIGHT_BLUE_BASE_GRADIENT
            : LIGHT_SOLAR_BASE_GRADIENT,
      }}
      aria-hidden="true"
    >

      <div ref={parallaxRef} className="ios-ambient-parallax">
        <div className="ios-ambient-aurora" />

        <div
          style={{
            position: "absolute",
            inset: "-6%",
            pointerEvents: "none",
            background: isKosmik
              ? "radial-gradient(ellipse 56% 40% at 72% 28%, rgba(56, 189, 248, 0.16), transparent 68%), radial-gradient(ellipse 48% 36% at 24% 68%, rgba(99, 102, 241, 0.14), transparent 66%), radial-gradient(ellipse 42% 32% at 62% 76%, rgba(37, 99, 235, 0.16), transparent 65%)"
              : isLightBlue
                ? "radial-gradient(ellipse 46% 44% at 64% 43%, rgba(96, 165, 250, 0.24), rgba(56, 189, 248, 0.18) 44%, rgba(165, 243, 252, 0.12) 68%, transparent 84%), radial-gradient(ellipse 44% 38% at 84% 24%, rgba(103, 232, 249, 0.26), transparent 72%), radial-gradient(ellipse 48% 36% at 18% 18%, rgba(165, 243, 252, 0.38), rgba(96, 165, 250, 0.12) 54%, transparent 78%), radial-gradient(ellipse 52% 44% at 18% 78%, rgba(255, 255, 255, 0.74), transparent 72%)"
                : "radial-gradient(ellipse 46% 44% at 64% 43%, rgba(245, 158, 11, 0.28), rgba(217, 119, 6, 0.16) 44%, rgba(254, 243, 199, 0.22) 68%, transparent 84%), radial-gradient(ellipse 44% 38% at 86% 24%, rgba(253, 230, 138, 0.34), transparent 72%), radial-gradient(ellipse 48% 36% at 18% 18%, rgba(253, 230, 138, 0.38), rgba(245, 158, 11, 0.12) 54%, transparent 78%), radial-gradient(ellipse 52% 44% at 18% 78%, rgba(255, 253, 245, 0.76), transparent 72%)",
          }}
        />

        {hero && <HeroAtmosphere />}

        {isLightBlue && (
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            className="ios-ambient-stars"
            style={{ inset: "-2%", width: "104%", height: "104%", opacity: 0.92 }}
          >
            <defs>
              <linearGradient id="kurio-icy-aurora-a" x1="2%" y1="14%" x2="96%" y2="46%">
                <stop offset="0%" stopColor="#A5F3FC" stopOpacity="0.16" />
                <stop offset="22%" stopColor="#67E8F9" stopOpacity="0.48" />
                <stop offset="54%" stopColor="#67E8F9" stopOpacity="0.54" />
                <stop offset="78%" stopColor="#60A5FA" stopOpacity="0.44" />
                <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.12" />
              </linearGradient>
              <linearGradient id="kurio-icy-aurora-b" x1="8%" y1="4%" x2="94%" y2="58%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
                <stop offset="26%" stopColor="#A5F3FC" stopOpacity="0.52" />
                <stop offset="58%" stopColor="#38BDF8" stopOpacity="0.46" />
                <stop offset="86%" stopColor="#60A5FA" stopOpacity="0.34" />
                <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="kurio-aurora-fade-v" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="white" stopOpacity="0.24" />
                <stop offset="30%" stopColor="white" stopOpacity="1" />
                <stop offset="74%" stopColor="white" stopOpacity="0.6" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </linearGradient>
              <mask id="kurio-aurora-mask">
                <rect x="0" y="0" width="1440" height="900" fill="url(#kurio-aurora-fade-v)" />
              </mask>
            </defs>
            <g mask="url(#kurio-aurora-mask)">
              <path
                d="M-60,210 C190,95 470,285 795,165 C1060,64 1280,215 1510,140 L1510,450 C1255,500 995,340 735,435 C425,548 165,335 -60,405 Z"
                fill="url(#kurio-icy-aurora-a)"
              />
              <path
                d="M-30,75 C270,215 585,48 935,175 C1175,262 1350,110 1510,210 L1510,510 C1305,410 1070,550 845,415 C525,222 210,365 -30,245 Z"
                fill="url(#kurio-icy-aurora-b)"
              />
            </g>
          </svg>
        )}

        {isKosmik && (
          <svg
            viewBox="0 0 1440 900"
            preserveAspectRatio="xMidYMid slice"
            className="ios-ambient-stars"
            style={{ inset: "-2%", width: "104%", height: "104%" }}
          >
            {DEEP_STAR_POINTS.map((pt, idx) => {
              const color = resolveKosmikStarColor(pt.tone);
              return (
                <g key={idx} opacity={pt.opacity * 0.92}>
                  <circle cx={pt.x} cy={pt.y} r={pt.r} fill={color} />
                  {pt.glint && (
                    <path
                      d={`M ${pt.x - 4.2} ${pt.y} L ${pt.x + 4.2} ${pt.y} M ${pt.x} ${pt.y - 4.2} L ${pt.x} ${pt.y + 4.2}`}
                      stroke={color}
                      strokeWidth="0.7"
                      opacity="0.78"
                    />
                  )}
                </g>
              );
            })}
          </svg>
        )}
      </div>

      {isLightBlue && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            boxShadow:
              "inset 0 0 100px rgba(186, 230, 253, 0.32), inset 0 0 42px rgba(255, 255, 255, 0.72), inset 0 1px 0 #ffffff",
          }}
        />
      )}

      <div className="ios-ambient-softfade" />

      {!hero && (
      <canvas
        ref={twinkleCanvasRef}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          WebkitMaskImage: isKosmik ? "none" : LIGHT_COPY_MASK,
          maskImage: isKosmik ? "none" : LIGHT_COPY_MASK,
        }}
      />
      )}
    </div>
  );
}
