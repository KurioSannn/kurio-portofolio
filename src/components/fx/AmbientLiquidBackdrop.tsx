"use client";

import React, { useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";
import { MeshGradient } from "@paper-design/shaders-react";
import { useExperienceStore } from "@/stores";
import { getWebGLSupport } from "./webglSupport";

const emptySubscribe = () => () => {};

function useCanMountWebGLShader(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    getWebGLSupport,
    () => false
  );
}

const SKY_CLOUD_COLORS = ["#ffffff", "#dbeafe", "#93c5fd", "#e0f2fe"];

/**
 * Bright Light Apple Liquid Glass sky-blue cloud atmospheric canvas.
 * Renders soft daylight sky-blue & powder-ice blooms behind frosted glass layers.
 */
export function AmbientLiquidBackdrop() {
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const canRenderWebGL = useCanMountWebGLShader();
  const systemReduced = useReducedMotion();

  return (
    <div className="ios-ambient-canvas" aria-hidden="true">
      {canRenderWebGL && (
        <MeshGradient
          colors={SKY_CLOUD_COLORS}
          speed={reducedMotion || systemReduced ? 0 : 0.08}
          distortion={0.72}
          swirl={0.12}
          grainMixer={0.02}
          grainOverlay={0.015}
          minPixelRatio={1}
          maxPixelCount={1920 * 1080}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            opacity: 0.36,
          }}
        />
      )}
      <div className="ios-ambient-softfade" />
    </div>
  );
}
