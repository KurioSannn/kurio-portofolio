import { clearFrostEdge } from "./frostEdge";
import type { ThemeMode } from "@/types/scene";

const FADE_OUT_MS = 160;
const CLEAR_MS = 70;
const REVEAL_MS = 760;

let frameId = 0;
let strength = 1;
let pending: { theme: ThemeMode; commit: () => void; committed: boolean } | null = null;
let removeListeners: (() => void) | undefined;

const ease = (value: number) => value * value * (3 - 2 * value);

function publish(value: number, phase: "clearing" | "revealing" | "idle") {
  strength = Math.max(0, Math.min(1, value));
  const root = document.documentElement;
  root.style.setProperty("--theme-fx-intensity", strength.toFixed(3));
  root.dataset.themeTransition = phase;
  root.dataset.themeProgress = String(Math.round(strength * 100));
}

export function getThemeEffectStrength() { return strength; }
export function isThemeTransitionActive() { return pending !== null; }

export function finishThemeTransition() {
  if (typeof document === "undefined") return;
  cancelAnimationFrame(frameId);
  frameId = 0;
  removeListeners?.();
  removeListeners = undefined;
  const job = pending;
  pending = null;
  if (job && !job.committed) job.commit();
  publish(1, "idle");
}

/** One shared clock fades out the old atmosphere before building the next one. */
export function transitionTheme(theme: ThemeMode, commit: () => void, reducedMotion: boolean) {
  if (typeof document === "undefined") { commit(); return; }
  if (pending?.theme === theme) return;
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  const unchanged = !pending && document.documentElement.dataset.theme === theme;
  cancelAnimationFrame(frameId);
  removeListeners?.();
  removeListeners = undefined;
  clearFrostEdge();
  const job = { theme, commit, committed: false };
  pending = job;
  if (unchanged || reducedMotion || media.matches || document.hidden) {
    finishThemeTransition();
    return;
  }

  const initialStrength = strength;
  const fadeDuration = FADE_OUT_MS * initialStrength;
  const started = performance.now();
  let clearedAt = 0;
  const settleWhenHidden = () => { if (document.hidden) finishThemeTransition(); };
  const settleWhenReduced = () => { if (media.matches) finishThemeTransition(); };
  document.addEventListener("visibilitychange", settleWhenHidden);
  media.addEventListener("change", settleWhenReduced);
  removeListeners = () => {
    document.removeEventListener("visibilitychange", settleWhenHidden);
    media.removeEventListener("change", settleWhenReduced);
  };
  publish(initialStrength, "clearing");

  const tick = (now: number) => {
    if (pending !== job) return;
    const elapsed = now - started;
    if (elapsed < fadeDuration) {
      publish(initialStrength * (1 - ease(elapsed / fadeDuration)), "clearing");
    } else {
      if (!job.committed) {
        publish(0, "clearing");
        clearedAt = now;
        job.committed = true;
        job.commit();
        // Keep a painted zero-effects frame even when a slow frame skips the fade boundary.
        frameId = requestAnimationFrame(tick);
        return;
      }
      const progress = Math.max(0, Math.min(1, (now - clearedAt - CLEAR_MS) / REVEAL_MS));
      publish(ease(progress), progress === 0 ? "clearing" : "revealing");
      if (progress === 1) { finishThemeTransition(); return; }
    }
    frameId = requestAnimationFrame(tick);
  };
  frameId = requestAnimationFrame(tick);
}
