"use client";

import React, { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { LiquidMetal } from "@paper-design/shaders-react";
import { motion, useReducedMotion, useInView } from "motion/react";
import { getWebGLSupport } from "@/components/fx/webglSupport";
import { createKurioKExtrudeGeometry } from "./kurioKShape";
const DAYLIGHT_BACKGROUND = new THREE.Color("#edf6ff");

export type KurioLogoMode = "glass" | "metal" | "prism";

export interface KurioLogo3DProps {
  reducedMotion?: boolean;
  className?: string;
}

const MODE_OPTIONS: { id: KurioLogoMode; label: string; subtitle: string }[] = [
  { id: "glass", label: "Kaca Cair", subtitle: "Refraksi Kaca 3D" },
  { id: "metal", label: "Logam Cair", subtitle: "Pantulan Logam Cair" },
  { id: "prism", label: "Prisma", subtitle: "Spektrum Cahaya 3D" },
];

const emptySubscribe = () => () => {};

function useWebGLSupported(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    getWebGLSupport,
    () => false
  );
}

class CanvasErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface OrbitState {
  dragging: boolean;
  userDragged: boolean;
  prevX: number;
  prevY: number;
  rotX: number;
  rotY: number;
  velX: number;
  velY: number;
  hoverX: number;
  hoverY: number;
}

interface KurioMeshSceneProps {
  mode: "glass" | "prism";
  reducedMotion: boolean;
  orbitRef: React.RefObject<OrbitState>;
}

function KurioExtrudedMesh({ mode, reducedMotion, orbitRef }: KurioMeshSceneProps) {
  const groupRef = useRef<THREE.Group>(null);

  const geometry = useMemo(() => createKurioKExtrudeGeometry(), []);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const targetColor = useMemo(() => new THREE.Color(mode === "prism" ? "#dfecff" : "#f1fbff"), [mode]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state, delta) => {
    if (materialRef.current) {
      materialRef.current.color.lerp(targetColor, 1 - Math.exp(-delta * 5));
      materialRef.current.iridescence = THREE.MathUtils.damp(materialRef.current.iridescence, mode === "prism" ? 1 : 0, 5, delta);
    }
    const orbit = orbitRef.current;
    const t = state.clock.elapsedTime;

    if (!orbit.dragging) {
      if (orbit.userDragged) {
        orbit.rotY += orbit.velY;
        orbit.rotX += orbit.velX;
        orbit.velX *= 0.92;
        orbit.velY *= 0.92;
      } else {
        const targetIdleY = reducedMotion ? -0.3 : -0.28 + Math.sin(t * 0.65) * 0.24;
        const targetIdleX = reducedMotion ? 0.12 : 0.12 + Math.cos(t * 0.48) * 0.06;
        orbit.rotY += (targetIdleY - orbit.rotY) * 0.06;
        orbit.rotX += (targetIdleX - orbit.rotX) * 0.06;
      }
    }

    if (groupRef.current) {
      const targetX = orbit.rotX + orbit.hoverX;
      const targetY = orbit.rotY + orbit.hoverY;
      groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.12;
      groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.12;
    }
  });

  const isPrism = mode === "prism";

  return (
    <>
      <ambientLight intensity={isPrism ? 1.25 : 1.1} />
      <directionalLight position={[4, 6, 5]} intensity={2.9} color="#ffffff" />
      <directionalLight
        position={[-4, -2, 4]}
        intensity={isPrism ? 2.6 : 2.2}
        color={isPrism ? "#38bdf8" : "#2563eb"}
      />
      <pointLight
        position={[0, 0.4, 3.2]}
        intensity={isPrism ? 2.8 : 2.2}
        distance={9}
        color={isPrism ? "#60a5fa" : "#1d4ed8"}
      />

      <Environment resolution={256}>
        <Lightformer
          form="rect"
          intensity={4.5}
          color="#ffffff"
          position={[0, 4.5, 4.2]}
          rotation={[Math.PI / 3.4, 0, 0]}
          scale={[9, 2.8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.2}
          color="#fff9f3"
          position={[0, 0.8, 5.4]}
          rotation={[0, 0, 0]}
          scale={[6.5, 2.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.8}
          color="#2563eb"
          position={[-4.5, 0.8, 2.4]}
          rotation={[0, Math.PI / 2.6, 0]}
          scale={[5.5, 4.2, 1]}
        />
        <Lightformer
          form="rect"
          intensity={3.6}
          color={isPrism ? "#7c3aed" : "#0284c7"}
          position={[4.5, -0.8, 2.2]}
          rotation={[0, -Math.PI / 2.6, 0]}
          scale={[5.5, 4.2, 1]}
        />
        <Lightformer
          form="ring"
          intensity={2.6}
          color="#1e40af"
          position={[0, -4.2, 1.5]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={5.5}
        />
      </Environment>

      <group ref={groupRef}>
        <Float
          speed={reducedMotion ? 0 : 1.5}
          rotationIntensity={reducedMotion ? 0 : 0.14}
          floatIntensity={reducedMotion ? 0 : 0.24}
        >
          <mesh geometry={geometry} castShadow receiveShadow>
            <MeshTransmissionMaterial
              ref={(node) => { materialRef.current = node as unknown as THREE.MeshPhysicalMaterial | null; }}
              background={DAYLIGHT_BACKGROUND}
              backside
              samples={4}
              resolution={512}
              transmission={0.96}
              thickness={0.75}
              roughness={0.055}
              ior={1.44}
              chromaticAberration={mode === "prism" ? 0.16 : 0.04}
              anisotropy={0.15}
              distortion={0.045}
              distortionScale={0.2}
              temporalDistortion={reducedMotion ? 0 : 0.04}
              iridescenceIOR={1.35}
              iridescenceThicknessMinimum={120}
              iridescenceThicknessMaximum={480}
              clearcoat={1}
              clearcoatRoughness={0.03}
              color="#f1fbff"
              attenuationColor="#85bdf2"
              attenuationDistance={4}
              envMapIntensity={1.8}
            />
          </mesh>
        </Float>
      </group>

      <EffectComposer multisampling={0}>
        <Bloom
          mipmapBlur
          luminanceThreshold={0.92}
          luminanceSmoothing={0.25}
          intensity={isPrism ? 0.34 : 0.24}
          radius={0.5}
        />
      </EffectComposer>
    </>
  );
}

function KurioFallbackMark() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
      <div
        className="w-28 h-32 bg-gradient-to-br from-[#0b1220] via-[#1d4ed8] to-[#0284c7] drop-shadow-[0_18px_36px_rgba(37,99,235,0.28)]"
        style={{
          WebkitMask: "url(/images/kurio/kurio-k-mark.svg) center / contain no-repeat",
          mask: "url(/images/kurio/kurio-k-mark.svg) center / contain no-repeat",
        }}
        role="img"
        aria-label="Monogram K Kurio"
      />
    </div>
  );
}

/**
 * Boxless open-canvas 3D centerpiece rendering Kurio's exact "K" monogram from
 * logokk.webp in sapphire Three.js Liquid Glass and Paper Design LiquidMetal.
 */
export function KurioLogo3D({ reducedMotion: motionOverride = false, className = "" }: KurioLogo3DProps) {
  const systemReduced = useReducedMotion();
  const reducedMotion = motionOverride || Boolean(systemReduced);
  const [mode, setMode] = useState<KurioLogoMode>("glass");
  const webglSupported = useWebGLSupported();
  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { margin: "120px" });
  const [metalTilt, setMetalTilt] = useState({ rx: 0, ry: 0 });

  const orbitRef = useRef<OrbitState>({
    dragging: false,
    userDragged: false,
    prevX: 0,
    prevY: 0,
    rotX: 0.12,
    rotY: -0.28,
    velX: 0,
    velY: 0,
    hoverX: 0,
    hoverY: 0,
  });

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (mode === "metal") return;
    orbitRef.current.dragging = true;
    orbitRef.current.userDragged = true;
    orbitRef.current.prevX = event.clientX;
    orbitRef.current.prevY = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect && rect.width > 0 && rect.height > 0) {
      const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      orbitRef.current.hoverY = nx * 0.24;
      orbitRef.current.hoverX = ny * 0.18;

      if (mode === "metal" && !reducedMotion) {
        setMetalTilt({ rx: -ny * 10, ry: nx * 12 });
      }
    }

    if (!orbitRef.current.dragging || mode === "metal") return;
    const dx = event.clientX - orbitRef.current.prevX;
    const dy = event.clientY - orbitRef.current.prevY;
    orbitRef.current.prevX = event.clientX;
    orbitRef.current.prevY = event.clientY;
    orbitRef.current.velY = dx * 0.011;
    orbitRef.current.velX = dy * 0.011;
    orbitRef.current.rotY += orbitRef.current.velY;
    orbitRef.current.rotX = Math.max(-1.05, Math.min(1.05, orbitRef.current.rotX + orbitRef.current.velX));
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    orbitRef.current.dragging = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  const handlePointerLeave = () => {
    orbitRef.current.hoverX = 0;
    orbitRef.current.hoverY = 0;
    if (mode === "metal") {
      setMetalTilt({ rx: 0, ry: 0 });
    }
  };

  const activeMeta = MODE_OPTIONS.find((item) => item.id === mode) ?? MODE_OPTIONS[0];

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        aria-label="Tampilan interaktif 3D monogram K Kurio"
        className={`relative w-full h-[300px] sm:h-[360px] lg:h-[390px] overflow-visible select-none ${
          mode === "metal" ? "cursor-default" : "cursor-grab active:cursor-grabbing touch-none"
        }`}
      >
        {/* Soft luminous sky halo behind open-canvas 3D K */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              mode === "prism"
                ? "radial-gradient(circle at 50% 48%, rgba(56, 189, 248, 0.34), rgba(147, 197, 253, 0.22) 44%, transparent 72%)"
                : "radial-gradient(circle at 50% 48%, rgba(96, 165, 250, 0.32), rgba(191, 219, 254, 0.24) 46%, transparent 72%)",
          }}
        />

        {!webglSupported ? (
          <KurioFallbackMark />
        ) : (
          <CanvasErrorBoundary fallback={<KurioFallbackMark />}>
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${
                mode === "metal" ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              <Canvas
                dpr={[1, 1.75]}
                camera={{ position: [0, 0.05, 4.7], fov: 35 }}
                frameloop={mode === "metal" || !inView ? "never" : "always"}
                gl={{
                  antialias: true,
                  alpha: true,
                  powerPreference: "high-performance",
                  toneMapping: THREE.ACESFilmicToneMapping,
                  toneMappingExposure: 1.08,
                }}
              >
                <KurioExtrudedMesh
                  mode={mode === "prism" ? "prism" : "glass"}
                  reducedMotion={reducedMotion}
                  orbitRef={orbitRef}
                />
              </Canvas>
            </div>

            {mode === "metal" && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reducedMotion ? 0 : 0.5 }} className="absolute inset-0 flex items-center justify-center p-4">
                <div
                  className="relative w-full h-full max-w-[330px] max-h-[330px] transition-transform duration-200 ease-out drop-shadow-[0_24px_38px_rgba(15,35,85,0.2)]"
                  style={{
                    transform: reducedMotion
                      ? undefined
                      : `perspective(900px) rotateX(${metalTilt.rx.toFixed(2)}deg) rotateY(${metalTilt.ry.toFixed(2)}deg)`,
                  }}
                >
                  <LiquidMetal
                    image="/images/kurio/kurio-k-mask.webp"
                    fit="contain"
                    scale={0.86}
                    speed={reducedMotion || !inView ? 0 : 0.48}
                    colorBack="#00000000"
                    colorTint="#3b82f6"
                    repetition={2.5}
                    softness={0.14}
                    shiftRed={0.28}
                    shiftBlue={0.48}
                    distortion={0.09}
                    contour={0.6}
                    angle={65}
                    minPixelRatio={1}
                    maxPixelCount={1024 * 1024}
                    style={{ width: "100%", height: "100%" }}
                  />
                </div>
              </motion.div>
            )}
          </CanvasErrorBoundary>
        )}
      </div>

      {/* Floating frosted Light pill switcher centered below the boxless 3D K */}
      <div className="relative z-[2] mt-1 flex flex-col items-center gap-2">
        <div
          role="tablist"
          aria-label="Mode material monogram 3D"
          className="inline-flex items-center gap-1 p-1.5 rounded-full ios-glass-elevated"
        >
          {MODE_OPTIONS.map((item) => {
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  if (item.id !== "metal") {
                    orbitRef.current.userDragged = false;
                  }
                  setMode(item.id);
                }}
                className={`relative px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active ? "text-white" : "text-slate-600 hover:text-[#0b1220]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="kurio-3d-mode-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#0b1220] shadow-[0_6px_16px_-4px_rgba(11,18,32,0.3)]"
                  />
                )}
                <span className="relative z-[1]">{item.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-[11px] font-medium text-slate-500">
          {activeMeta.subtitle} {mode === "metal" ? "(arahkan kursor)" : "(geser untuk putar)"}
        </span>
      </div>
    </div>
  );
}
