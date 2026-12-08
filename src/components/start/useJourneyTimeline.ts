"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { LAST_CHAPTER, START_CHAPTERS } from "./startChapters";

const STEP_MS = 620;
const GALLERY_STEP_MS = 820;
const WHEEL_PAUSE_MS = 160;
const WHEEL_STEP_PX = 14;
const SWIPE_STEP_PX = 36;

export interface JourneyFrame {
  position: number;
  flight: number;
}

function canScrollWithin(section: HTMLElement, direction: number) {
  return direction < 0 ? section.scrollTop > 1 : section.scrollTop + section.clientHeight < section.scrollHeight - 1;
}

export function useJourneyTimeline(rootRef: RefObject<HTMLDivElement | null>, minimal: boolean, enabled: boolean) {
  const [{ active, incoming }, setChapter] = useState<{ active: number; incoming: number | null }>({ active: 0, incoming: null });
  const activeRef = useRef(0);
  const motionRef = useRef(minimal);
  const frameRef = useRef(0);
  const timeline = useRef<JourneyFrame>({ position: 0, flight: 0 });

  useEffect(() => { motionRef.current = minimal; }, [minimal]);

  const go = useCallback((requested: number) => {
    const root = rootRef.current;
    const from = activeRef.current;
    const to = Math.max(0, Math.min(LAST_CHAPTER, requested));
    if (!root || frameRef.current || from === to) return;

    const paint = (position: number, flight: number, mix: number) => {
      timeline.current.position = position;
      timeline.current.flight = flight;
      root.dataset.storyPosition = position.toFixed(4);
      root.style.setProperty("--chapter-mix", mix.toFixed(4));
    };
    const settle = () => {
      frameRef.current = 0;
      activeRef.current = to;
      paint(to, 0, 1);
      setChapter({ active: to, incoming: null });
    };

    if (motionRef.current) {
      settle();
      return;
    }

    root.style.setProperty("--chapter-mix", "0");
    root.style.setProperty("--chapter-direction", String(Math.sign(to - from)));
    setChapter({ active: from, incoming: to });
    const earlier = START_CHAPTERS[Math.min(from, to)].id;
    const later = START_CHAPTERS[Math.max(from, to)].id;
    const duration = earlier === "works" && later === "gallery" ? GALLERY_STEP_MS : STEP_MS;
    const started = performance.now();
    const animate = (now: number) => {
      const progress = Math.max(0, (now - started) / duration);
      if (progress >= 1 || motionRef.current) {
        settle();
        return;
      }
      const eased = progress * progress * (3 - 2 * progress);
      paint(from + (to - from) * eased, Math.sin(Math.PI * progress), eased);
      frameRef.current = requestAnimationFrame(animate);
    };
    frameRef.current = requestAnimationFrame(animate);
  }, [rootRef]);

  useEffect(() => {
    const root = rootRef.current;
    const viewport = root?.querySelector<HTMLElement>("[data-story-scrollport]");
    if (!root || !viewport || !enabled) return;
    const section = () => viewport.querySelector<HTMLElement>("[data-story-active]");
    root.dataset.storyPosition = timeline.current.position.toFixed(4);

    let wheelAt = -Infinity;
    let wheelDistance = 0;
    let wheelConsumed = false;
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey || Math.abs(event.deltaX) > Math.abs(event.deltaY) || !event.deltaY) return;
      const now = performance.now();
      if (now - wheelAt > WHEEL_PAUSE_MS) {
        wheelDistance = 0;
        wheelConsumed = false;
      }
      wheelAt = now;

      const panel = section();
      const direction = Math.sign(event.deltaY);
      if (panel && canScrollWithin(panel, direction)) {
        wheelConsumed = true;
        return;
      }
      event.preventDefault();
      if (wheelConsumed) return;

      const pixels = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? viewport.clientHeight : 1;
      wheelDistance += event.deltaY * pixels;
      if (Math.abs(wheelDistance) < WHEEL_STEP_PX) return;
      // A trackpad sends several wheel events for one gesture, including its momentum tail.
      wheelConsumed = true;
      go(activeRef.current + Math.sign(wheelDistance));
    };

    let touch: { id: number; x: number; y: number; panel: HTMLElement; scrollTop: number } | null = null;
    const touchStart = (event: TouchEvent) => {
      const panel = section();
      const finger = event.touches[0];
      touch = panel && event.touches.length === 1
        ? { id: finger.identifier, x: finger.clientX, y: finger.clientY, panel, scrollTop: panel.scrollTop }
        : null;
    };
    const touchCancel = () => { touch = null; };
    const touchEnd = (event: TouchEvent) => {
      const start = touch;
      touch = null;
      const finger = start && Array.from(event.changedTouches).find((item) => item.identifier === start.id);
      if (!start || !finger || Math.abs(start.panel.scrollTop - start.scrollTop) > 2) return;
      const travel = start.y - finger.clientY;
      if (Math.abs(travel) >= SWIPE_STEP_PX && Math.abs(travel) > Math.abs(start.x - finger.clientX)) {
        go(activeRef.current + Math.sign(travel));
      }
    };

    const keyboard = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
      if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        go(event.key === "Home" ? 0 : LAST_CHAPTER);
        return;
      }
      const forward = ["ArrowDown", "ArrowRight", "PageDown"].includes(event.key);
      const backward = ["ArrowUp", "ArrowLeft", "PageUp"].includes(event.key);
      if (!forward && !backward) return;
      const direction = forward ? 1 : -1;
      const panel = section();
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight" && panel && canScrollWithin(panel, direction)) {
        event.preventDefault();
        panel.scrollBy({ top: direction * (event.key.startsWith("Page") ? panel.clientHeight * .85 : 60) });
        return;
      }
      event.preventDefault();
      go(activeRef.current + direction);
    };

    const dialog = root.closest("dialog");
    root.addEventListener("wheel", wheel, { passive: false });
    root.addEventListener("touchstart", touchStart, { passive: true });
    root.addEventListener("touchend", touchEnd, { passive: true });
    root.addEventListener("touchcancel", touchCancel, { passive: true });
    dialog?.addEventListener("keydown", keyboard);
    return () => {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = 0;
      root.removeEventListener("wheel", wheel);
      root.removeEventListener("touchstart", touchStart);
      root.removeEventListener("touchend", touchEnd);
      root.removeEventListener("touchcancel", touchCancel);
      dialog?.removeEventListener("keydown", keyboard);
    };
  }, [enabled, go, rootRef]);

  return { active, incoming, timeline, go };
}
