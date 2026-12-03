"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { KURIO_K_SVG_PATH } from "@/components/three/kurioKShape";

export interface IntroPreloaderProps {
  sceneReady: boolean;
  reducedMotion?: boolean;
  onDone: () => void;
}

/**
 * Layar pembuka "K mengisi K" (0 -> 100) tanpa kotak card:
 * monogram resmi K terisi naik secara proporsional dengan angka 0-100 di bawahnya,
 * selaras otomatis dengan tema aktif (Terang iOS atau Kosmik) dan menunggu frame WebGL pertama.
 */
export function IntroPreloader({
  sceneReady,
  reducedMotion = false,
  onDone,
}: IntroPreloaderProps) {
  const uid = useId();
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);

  const sceneReadyRef = useRef(sceneReady);
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    sceneReadyRef.current = sceneReady;
  }, [sceneReady]);

  useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    let rafId = 0;
    let holdTimer = 0;
    let exitTimer = 0;
    let settled = false;

    const startTime = performance.now();
    let readyAt: number | null = null;
    const baseDuration = reducedMotion ? 140 : 1120;
    const rampDuration = reducedMotion ? 45 : 180;
    const maxWaitDuration = reducedMotion ? 420 : 2500;

    const tick = (now: number) => {
      if (settled) return;

      const elapsed = now - startTime;
      const t = Math.min(elapsed / baseDuration, 1);
      // Balanced liquid-fill curve so 0 -> 100 and K rise read smoothly without rushing past the middle
      const eased = 1 - Math.pow(1 - t, 1.35);

      let nextValue = 0;
      if (t < 1) {
        nextValue = Math.max(0, Math.min(94, Math.floor(eased * 94)));
      } else if (sceneReadyRef.current || elapsed >= maxWaitDuration) {
        if (readyAt === null) readyAt = now;
        const rampT = Math.min((now - readyAt) / rampDuration, 1);
        nextValue = 94 + Math.round(rampT * 6);
      } else {
        const waitDrift = Math.min(4, Math.floor((elapsed - baseDuration) / 360));
        nextValue = 94 + waitDrift;
      }

      setProgress((prev) => (nextValue > prev ? nextValue : prev));

      if (nextValue >= 100) {
        settled = true;
        holdTimer = window.setTimeout(() => {
          setExiting(true);
          exitTimer = window.setTimeout(() => {
            onDoneRef.current();
          }, reducedMotion ? 90 : 420);
        }, reducedMotion ? 30 : 130);
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      settled = true;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(holdTimer);
      window.clearTimeout(exitTimer);
    };
  }, [reducedMotion]);

  const fraction = Math.max(0, Math.min(1, progress / 100));
  const waterlineY = 93.0 - fraction * 93.2;
  const clipY = fraction >= 1 ? -2 : waterlineY;
  const clipHeight = fraction <= 0 ? 0 : fraction >= 1 ? 97 : 95 - waterlineY;

  const fillClipId = `${uid}-k-fill-clip`;
  const shapeClipId = `${uid}-k-shape-clip`;
  const gradId = `${uid}-k-grad`;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Memuat Kurio Studio"
      data-exiting={exiting ? "true" : "false"}
      data-reduced-motion={reducedMotion ? "true" : "false"}
      className="ios-preloader"
    >
      <div
        role="progressbar"
        aria-label="Progres pemuatan Kurio Studio"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progress}
        className="ios-preloader-stage"
      >
        <div className="ios-preloader-k-wrap" aria-hidden="true">
          <svg
            viewBox="-2 -2 90 97"
            fill="none"
            className="ios-preloader-k-svg"
          >
            <defs>
              <linearGradient id={gradId} x1="25%" y1="100%" x2="75%" y2="0%">
                <stop offset="0%" className="ios-preloader-grad-start" />
                <stop offset="52%" className="ios-preloader-grad-mid" />
                <stop offset="100%" className="ios-preloader-grad-end" />
              </linearGradient>

              <clipPath id={fillClipId}>
                <rect x="-4" y={clipY} width="94" height={clipHeight} />
              </clipPath>

              <clipPath id={shapeClipId}>
                <path d={KURIO_K_SVG_PATH} />
              </clipPath>
            </defs>

            {/* 1. Lapisan Dasar K Kosong: siluet transparan halus + tepi stroke tipis tajam */}
            <path
              d={KURIO_K_SVG_PATH}
              className="ios-preloader-k-empty"
              strokeWidth="1.25"
              strokeLinejoin="round"
            />

            {/* 2. Lapisan K Terisi: monogram identik terklip naik proporsional 0 -> 100 */}
            <g clipPath={`url(#${fillClipId})`}>
              <path
                d={KURIO_K_SVG_PATH}
                fill={`url(#${gradId})`}
                className="ios-preloader-k-filled"
              />
            </g>

            {/* Kilau tipis tepat pada batas permukaan pengisian di dalam siluet K */}
            {progress > 1 && progress < 99 && (
              <g clipPath={`url(#${shapeClipId})`}>
                <rect
                  x="-2"
                  y={waterlineY - 1.1}
                  width="90"
                  height="2.2"
                  className="ios-preloader-k-meniscus"
                />
              </g>
            )}
          </svg>
        </div>

        <span className="ios-preloader-number">{progress}</span>
      </div>
    </div>
  );
}
