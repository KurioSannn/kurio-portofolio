"use client";

import React, { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

export interface TiltedCardProps extends React.HTMLAttributes<HTMLDivElement> {
  maxTilt?: number;
  reducedMotion?: boolean;
  specular?: boolean;
  children: React.ReactNode;
}

/**
 * Light Apple Liquid Glass surface card featuring subtle pointer-tracked
 * 3D perspective tilt and luminous specular white/sky rim sheen.
 */
export function TiltedCard({
  maxTilt = 3.5,
  reducedMotion = false,
  specular = true,
  className = "",
  children,
  onMouseMove,
  onMouseLeave,
  ...props
}: TiltedCardProps) {
  const systemReduced = useReducedMotion();
  const minimal = reducedMotion || systemReduced;
  const cardRef = useRef<HTMLDivElement>(null);
  const [transformStyle, setTransformStyle] = useState<string>(
    "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)"
  );
  const [sheen, setSheen] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 20,
    active: false,
  });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    onMouseMove?.(event);
    if (!cardRef.current || minimal || maxTilt === 0) return;
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) return;

    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = ((event.clientX - rect.left) / rect.width) * 100;
    const py = ((event.clientY - rect.top) / rect.height) * 100;

    const nx = (px / 100 - 0.5) * 2;
    const ny = (py / 100 - 0.5) * 2;

    const rotateX = (-ny * maxTilt).toFixed(2);
    const rotateY = (nx * maxTilt).toFixed(2);

    setTransformStyle(
      `perspective(1100px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.008, 1.008, 1.008)`
    );
    setSheen({ x: px, y: py, active: true });
  };

  const handleMouseLeave = (event: React.MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(event);
    setTransformStyle("perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
    setSheen((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        minimal || maxTilt === 0
          ? undefined
          : {
              transform: transformStyle,
              transition: sheen.active
                ? "transform 140ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
            }
      }
      className={`relative overflow-hidden ios-glass-elevated ${className}`}
      {...props}
    >
      {specular && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-300"
          style={{
            opacity: sheen.active && !minimal ? 1 : 0,
            background: `radial-gradient(420px circle at ${sheen.x}% ${sheen.y}%, rgba(255, 255, 255, 0.55), rgba(147, 197, 253, 0.16) 40%, transparent 72%)`,
          }}
        />
      )}
      <div className="relative z-[2] h-full">{children}</div>
    </div>
  );
}
