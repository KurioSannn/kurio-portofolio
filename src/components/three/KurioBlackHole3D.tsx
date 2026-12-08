"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "motion/react";
import { triggerFrostEdge } from "@/lib/frostEdge";
import { triggerPageShake } from "@/lib/shakeEffect";
import { getThemeEffectStrength, isThemeTransitionActive } from "@/lib/themeTransition";
import {
  AZURE_PALETTE, BLEND_THEME_GLSL, SOLAR_PALETTE,
  createKurioBlackHoleModel, deterministicUnit, resolveThemeWeights, withThemeReveal,
} from "./kurioBlackHoleModel";
import { computeBlackHoleLayout, HOME_CAMERA_FOV, type BlackHoleLayout } from "./kurioBlackHoleLayout";
import type { ThemeMode } from "@/types/scene";

type ExtendedThemeMode = ThemeMode | "light-blue";

export interface KurioBlackHole3DProps {
  theme: ExtendedThemeMode;
  reducedMotion?: boolean;
  paused?: boolean;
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

const SPIRAL_DURATION = 780;
const RETURN_DELAY = 940;
const RETURN_DURATION = 360;
const ORBIT_TILT = -0.13;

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
 * - Theme-colored event horizon with white geodesic wireframe & inner contour rings
 * - Jovian cloud bands in Solar and Keplerian accretion filaments in Light-Blue and Kosmik
 * - Luminous beveled 3D "K" monogram & 16 free-space orbiting SVG tech medallions
 * - Interactive click/tap Bipolar Relativistic Jet eruption + radial shockwave & energy burst
 */
export function KurioBlackHole3D({
  theme,
  reducedMotion: motionOverride = false,
  paused = false,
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
  const activeInView = inView && !paused;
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
    inViewRef.current = activeInView;
  }, [activeInView]);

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
    const camera = new THREE.PerspectiveCamera(HOME_CAMERA_FOV, 1, 0.1, 60);
    camera.position.set(0, 0.05, 6.7);

    const initialWeights = resolveThemeWeights(themeRef.current, new THREE.Vector3());
    const blackHole = createKurioBlackHoleModel(initialWeights, pixelRatio);
    const {
      stageGroup, kGroup, markHeight, wireMesh, photonCollarContour, particles, lensingParticles,
      diskMat, haloMat, particleMat, sphereMat, kMat, kAuraMat,
    } = blackHole;
    scene.add(stageGroup);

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

    // Keep the mark centered independently of sphere rotation while dragging.
    scene.add(kGroup);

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

    const effectMaterials = [jetMat, jetBeamMat];
    for (const material of effectMaterials) {
      material.uniforms.uThemeReveal = { value: 1 };
      material.fragmentShader = withThemeReveal(material.fragmentShader);
    }
    const currentWeights = initialWeights.clone();
    const targetWeights = new THREE.Vector3();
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

      const effectStrength = getThemeEffectStrength();
      const effectWeights = isThemeTransitionActive() ? targetWeights : currentWeights;
      for (const material of effectMaterials) {
        material.uniforms.uThemeReveal.value = effectStrength;
        material.uniforms.uThemeWeights.value.copy(effectWeights);
      }
      blackHole.applyAppearance(currentWeights, effectStrength, burstLevel, 1, effectWeights);
    };

    const timer = new THREE.Timer();
    let animationElapsed = 0;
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
      timer.update(timestamp);
      if (!inViewRef.current || document.visibilityState === "hidden") {
        jetGroup.visible = false;
        jetElapsed = 0;
        return;
      }
      const dt = Math.min(timer.getDelta(), 0.05) || 0.016;
      animationElapsed += dt;
      const elapsed = animationElapsed;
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
      blackHole.dispose();
      jetGeom.dispose();
      jetMat.dispose();
      jetBeamGeom.dispose();
      jetBeamMat.dispose();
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
      if (!reducedMotion && !hoveredTechId && activeInView) {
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
    if (!reducedMotion && activeInView) rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [hoveredTechId, activeInView, layout, reducedMotion, revealTech, stageBounds.anchor]);

  const handleTechClick = (event: React.MouseEvent<HTMLButtonElement>, item: OrbitTech, index: number) => {
    event.stopPropagation();
    setHoveredTechId(null);
    if (reducedMotion || !activeInView) {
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
