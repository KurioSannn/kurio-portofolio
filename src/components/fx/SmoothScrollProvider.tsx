"use client";

import React, { useEffect } from "react";
import Lenis from "lenis";
import { useExperienceStore } from "@/stores";

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

/**
 * Global Lenis smooth-scroll controller respecting reducedMotion and OS motion settings.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const reducedMotion = useExperienceStore((s) => s.reducedMotion);
  const currentScene = useExperienceStore((s) => s.currentScene);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (currentScene === "home") return;
    const isArchive = currentScene === "works" || currentScene === "gallery";
    if (isArchive && !window.matchMedia("(any-pointer: fine)").matches) return;
    const osReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || osReduced) return;

    const lenis = new Lenis({
      content: isArchive ? document.body : document.documentElement,
      autoResize: !isArchive,
      duration: isArchive ? 0.28 : 1.05,
      easing: isArchive
        ? (t) => 1 - (1 - t) ** 3
        : (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.35,
    });

    // Archive panels mount lazily and can change height when a filter is selected.
    const archiveResize = isArchive ? new ResizeObserver(() => lenis.resize()) : null;
    archiveResize?.observe(document.body);
    archiveResize?.observe(document.documentElement);

    // Modal and command-palette scroll locks also pause programmatic wheel scrolling.
    const syncModalState = () => {
      if (document.querySelector('dialog[open]') || document.body.hasAttribute('data-scroll-locked') || document.documentElement.classList.contains('yarl__no_scroll') || document.body.classList.contains('yarl__no_scroll')) lenis.stop();
      else lenis.start();
    };
    const observer = new MutationObserver(syncModalState);
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['open', 'data-scroll-locked', 'class'] });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    syncModalState();
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      archiveResize?.disconnect();
      observer.disconnect();
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, [reducedMotion, currentScene]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [currentScene]);

  return <>{children}</>;
}
