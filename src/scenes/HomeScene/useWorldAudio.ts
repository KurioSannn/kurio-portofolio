"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { WorldMapId } from "@/stores/useExperienceStore";
import { useExperienceStore } from "@/stores";

const AMBIENT_NOTES: Record<WorldMapId, readonly number[]> = {
  meadow: [261.63, 329.63, 392],
  archiveValley: [220, 293.66, 349.23],
  galleryGarden: [293.66, 369.99, 440],
  messageHill: [246.94, 329.63, 493.88],
};

type WorldSound = "interact" | "travel" | "complete";

export function useWorldAudio(mapId: WorldMapId, active: boolean) {
  const enabled = useExperienceStore((state) => state.audioEnabled);
  const setEnabled = useExperienceStore((state) => state.setAudioEnabled);
  const [unlocked, setUnlocked] = useState(false);
  const contextRef = useRef<AudioContext | null>(null);
  const activeRef = useRef(active);

  useEffect(() => { activeRef.current = active; }, [active]);

  const tone = useCallback((frequency: number, duration: number, gain: number, delay = 0) => {
    const context = contextRef.current;
    if (!context || context.state !== "running") return;
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    const start = context.currentTime + delay;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, start);
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(Math.max(gain, 0.0002), start + 0.07);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(envelope).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
    oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
  }, []);

  const play = useCallback((sound: WorldSound) => {
    const state = useExperienceStore.getState();
    if (!state.audioEnabled || !activeRef.current || contextRef.current?.state !== "running") return;
    const level = state.bgmVolume;
    if (sound === "interact") {
      tone(659.25, 0.25, 0.045 * level);
      tone(987.77, 0.38, 0.035 * level, 0.07);
    } else if (sound === "travel") {
      tone(392, 0.6, 0.05 * level);
      tone(587.33, 0.7, 0.04 * level, 0.13);
      tone(783.99, 0.8, 0.03 * level, 0.26);
    } else {
      tone(523.25, 0.65, 0.045 * level);
      tone(659.25, 0.75, 0.04 * level, 0.12);
      tone(783.99, 0.9, 0.035 * level, 0.24);
    }
  }, [tone]);

  const toggle = useCallback(async () => {
    if (enabled && unlocked) {
      setEnabled(false);
      void contextRef.current?.suspend();
      return;
    }
    try {
      const context = contextRef.current ?? new AudioContext();
      contextRef.current = context;
      await context.resume();
      setUnlocked(true);
      setEnabled(true);
    } catch {
      setUnlocked(false);
      setEnabled(false);
    }
  }, [enabled, setEnabled, unlocked]);

  useEffect(() => {
    const context = contextRef.current;
    if (!context || !unlocked) return;
    if (!enabled || !active) {
      void context.suspend();
      return;
    }
    void context.resume();
    const notes = AMBIENT_NOTES[mapId];
    let step = 0;
    const ambient = () => {
      const level = useExperienceStore.getState().bgmVolume;
      tone(notes[step % notes.length], 2.7, 0.018 * level);
      tone(notes[(step + 1) % notes.length] / 2, 3.1, 0.012 * level, 0.18);
      step += 1;
    };
    ambient();
    const interval = window.setInterval(ambient, 3600);
    return () => window.clearInterval(interval);
  }, [active, enabled, mapId, tone, unlocked]);

  useEffect(() => () => {
    const context = contextRef.current;
    contextRef.current = null;
    if (context) void context.close();
  }, []);

  return { audioOn: enabled && unlocked, toggleAudio: toggle, playSound: play };
}
