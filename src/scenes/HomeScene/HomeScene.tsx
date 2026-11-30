"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import Image from "next/image";
import { SoundToggle } from "@/components/ui";
import { INITIAL_WORLD_PROGRESS, useExperienceStore, useHydratedStore } from "@/stores";
import type { WorldFacing, WorldMapId, WorldPosition } from "@/stores";
import type { SceneProps } from "@/types/scene";
import {
  MAP_COLS,
  MAP_ROWS,
  PIXEL_MAPS,
  PIXEL_SCALE,
  T,
  TILE_PX,
} from "./pixelMaps";
import {
  GALLERY_STANDS,
  LANDMARK_ATLAS,
  PIXEL_WORLD_ASSETS,
  WORLD_INTERACTABLES,
  WORLD_MAPS,
  cameraFor,
  canStandAt,
  distance,
  getNearbyInteractable,
  moveWithCollision,
  worldScale,
} from "./world";
import type { WorldInteractable, WorldInteractableId } from "./world";
import { WORLD_STORY } from "./worldStory";
import type { StoryChoice } from "./worldStory";
import { WorldJournal } from "./WorldJournal";
import { useWorldAudio } from "./useWorldAudio";
import styles from "./HomeScene.module.css";

type Phase = "loading" | "greeting" | "sign" | "story" | "farewell" | "playing" | "travel";
type Nearby = WorldInteractableId | null;
type CameraState = { x: number; y: number; scale: number };

const KEY_DIRECTION: Record<string, WorldFacing> = {
  w: "up",
  arrowup: "up",
  s: "down",
  arrowdown: "down",
  a: "left",
  arrowleft: "left",
  d: "right",
  arrowright: "right",
};

const SPRITE_ROW_FOR_FACING: Record<WorldFacing, number> = {
  down: 0,
  right: 1,
  up: 2,
  left: 3,
};

const GUIDE_FOR_MAP: Record<WorldMapId, WorldInteractableId> = {
  meadow: "guide",
  archiveValley: "archiveGuide",
  galleryGarden: "galleryGuide",
  messageHill: "epilogueGuide",
};

const GATE_LABEL: Record<string, string> = {
  gateToMeadow: "PADANG AWAL",
  gateToArchive: "LEMBAH KARYA",
  gateToValley: "LEMBAH KARYA",
  gateToGarden: "TAMAN GALERI",
  gateToGallery: "TAMAN GALERI",
  gateToMessage: "BUKIT PESAN",
};

const PLAYER_SPEED = 240;
const GAIT_FRAME_DISTANCE = 30;
const NATIVE_WIDTH = MAP_COLS * TILE_PX;  // 768
const NATIVE_HEIGHT = MAP_ROWS * TILE_PX; // 512

type LoadedSprites = {
  tileset: HTMLImageElement;
  landmarks: HTMLImageElement;
  kurio: HTMLImageElement;
  luma: HTMLImageElement;
};

type RenderDrawable = {
  y: number;
  draw: (ctx: CanvasRenderingContext2D) => void;
};

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function HomeScene({ isActive, onNavigate }: SceneProps) {
  const worldEntered = useExperienceStore((state) => state.worldEntered);
  const mapId = useExperienceStore((state) => state.worldMapId);
  const savedPosition = useExperienceStore((state) => state.worldPositions[state.worldMapId]);
  const progress = useHydratedStore((state) => state.worldProgress, INITIAL_WORLD_PROGRESS);
  const reducedMotion = useHydratedStore((state) => state.reducedMotion, false);
  const bgmVolume = useHydratedStore((state) => state.bgmVolume, 0.65);
  const setWorldEntered = useExperienceStore((state) => state.setWorldEntered);
  const setWorldPosition = useExperienceStore((state) => state.setWorldPosition);
  const setWorldMapId = useExperienceStore((state) => state.setWorldMapId);
  const markLumaMet = useExperienceStore((state) => state.markLumaMet);
  const markFarewellHeard = useExperienceStore((state) => state.markFarewellHeard);
  const markLocationVisited = useExperienceStore((state) => state.markLocationVisited);
  const markArtworkViewed = useExperienceStore((state) => state.markArtworkViewed);
  const setWorldGallerySelection = useExperienceStore((state) => state.setWorldGallerySelection);
  const setReducedMotion = useExperienceStore((state) => state.setReducedMotion);
  const setBgmVolume = useExperienceStore((state) => state.setBgmVolume);

  const map = WORLD_MAPS[mapId];
  const { audioOn, toggleAudio, playSound } = useWorldAudio(mapId, isActive);

  const [phaseState, setPhase] = useState<Phase>(() => (worldEntered ? "playing" : "loading"));
  const [assetsReady, setAssetsReady] = useState(false);
  const [minimumElapsed, setMinimumElapsed] = useState(() => worldEntered);
  const [cameraReady, setCameraReady] = useState(false);
  const [nearby, setNearby] = useState<Nearby>(null);
  const [travelDestination, setTravelDestination] = useState<WorldMapId | null>(null);
  const [journalOpen, setJournalOpen] = useState(false);
  const [storyChoice, setStoryChoice] = useState<StoryChoice | null>(null);

  const phase: Phase =
    phaseState === "loading" && assetsReady && minimumElapsed ? "greeting" : phaseState;

  const stageRef = useRef<HTMLDivElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const groundBufferRef = useRef<HTMLCanvasElement | null>(null);
  const spritesRef = useRef<LoadedSprites | null>(null);
  const dialogueRef = useRef<HTMLDivElement>(null);

  const player = useRef<WorldPosition>({ ...savedPosition });
  const facingRef = useRef<WorldFacing>(savedPosition.facing);
  const walkFrameRef = useRef(0);
  const walkingRef = useRef(false);
  const nearbyRef = useRef<Nearby>(null);
  const held = useRef(new Set<WorldFacing>());
  const target = useRef<{ x: number; y: number } | null>(null);
  const autoInteract = useRef<WorldInteractableId | null>(null);
  const camera = useRef<CameraState>({ x: 0, y: 0, scale: 1 });

  // Load the 4 lightweight pixel atlases once
  useEffect(() => {
    let mounted = true;
    const minTimer = window.setTimeout(() => {
      if (mounted) setMinimumElapsed(true);
    }, worldEntered ? 0 : 850);
    const safetyTimer = window.setTimeout(() => {
      if (mounted) {
        setAssetsReady(true);
        setMinimumElapsed(true);
      }
    }, 6000);

    Promise.all([
      loadImage(PIXEL_WORLD_ASSETS.tileset),
      loadImage(PIXEL_WORLD_ASSETS.landmarks),
      loadImage(PIXEL_WORLD_ASSETS.kurio),
      loadImage(PIXEL_WORLD_ASSETS.luma),
    ]).then(([tileset, landmarks, kurio, luma]) => {
      if (!mounted) return;
      if (tileset && landmarks && kurio && luma) {
        spritesRef.current = { tileset, landmarks, kurio, luma };
      }
      setAssetsReady(true);
    });

    return () => {
      mounted = false;
      window.clearTimeout(minTimer);
      window.clearTimeout(safetyTimer);
    };
  }, [worldEntered]);

  // Bake static pixel ground tilemap for the active area
  const bakeGround = useCallback((targetMapId: WorldMapId) => {
    const sprites = spritesRef.current;
    if (!sprites) return;
    if (!groundBufferRef.current) {
      groundBufferRef.current = document.createElement("canvas");
      groundBufferRef.current.width = NATIVE_WIDTH;
      groundBufferRef.current.height = NATIVE_HEIGHT;
    }
    const ctx = groundBufferRef.current.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, NATIVE_WIDTH, NATIVE_HEIGHT);

    const pixelMap = PIXEL_MAPS[targetMapId];
    for (let r = 0; r < MAP_ROWS; r++) {
      for (let c = 0; c < MAP_COLS; c++) {
        const [tc, tr] = pixelMap.ground[r][c];
        ctx.drawImage(
          sprites.tileset,
          tc * TILE_PX,
          tr * TILE_PX,
          TILE_PX,
          TILE_PX,
          c * TILE_PX,
          r * TILE_PX,
          TILE_PX,
          TILE_PX
        );
      }
    }
  }, []);

  // Render one crisp pixel frame (animated water + Y-sorted props/buildings/Luma/Kurio)
  const renderWorldFrame = useCallback(
    (timeMs: number) => {
      const canvas = canvasRef.current;
      const sprites = spritesRef.current;
      const groundBuffer = groundBufferRef.current;
      if (!canvas || !sprites || !groundBuffer) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.imageSmoothingEnabled = false;

      // 1. Copy static ground buffer
      ctx.drawImage(groundBuffer, 0, 0);

      const pixelMap = PIXEL_MAPS[mapId];
      const animTick = reducedMotion ? 0 : Math.floor(timeMs / 460);

      // 2. Subtle water shimmer & campfire glow
      if (!reducedMotion && animTick % 2 === 1) {
        for (const [wc, wr] of pixelMap.waterTiles) {
          if ((wc + wr) % 3 === 0) {
            const [sc, sr] = T.WATER_B;
            const currentGround = pixelMap.ground[wr][wc];
            if (currentGround[0] === T.WATER_A[0] && currentGround[1] === T.WATER_A[1]) {
              ctx.drawImage(
                sprites.tileset,
                sc * TILE_PX,
                sr * TILE_PX,
                TILE_PX,
                TILE_PX,
                wc * TILE_PX,
                wr * TILE_PX,
                TILE_PX,
                TILE_PX
              );
            }
          }
        }
      }

      // 3. Collect Y-sorted drawables in native pixel space
      const drawables: RenderDrawable[] = [];

      for (let r = 0; r < MAP_ROWS; r++) {
        for (let c = 0; c < MAP_COLS; c++) {
          const tile = pixelMap.decor[r][c];
          if (!tile) continue;
          const [tc, tr] = tile;
          const dx = c * TILE_PX;
          const dy = r * TILE_PX;
          drawables.push({
            y: dy + TILE_PX,
            draw: (c2d) => {
              c2d.drawImage(
                sprites.tileset,
                tc * TILE_PX,
                tr * TILE_PX,
                TILE_PX,
                TILE_PX,
                dx,
                dy,
                TILE_PX,
                TILE_PX
              );
            },
          });
        }
      }

      // Landmarks & sign
      for (const item of WORLD_MAPS[mapId].interactables) {
        if (item.id === "sign") {
          const [sc, sr] = T.SIGNPOST;
          const sx = Math.round(item.anchor.x / PIXEL_SCALE - TILE_PX / 2);
          const sy = Math.round(item.anchor.y / PIXEL_SCALE - TILE_PX);
          drawables.push({
            y: Math.round(item.depth / PIXEL_SCALE),
            draw: (c2d) => {
              c2d.drawImage(
                sprites.tileset,
                sc * TILE_PX,
                sr * TILE_PX,
                TILE_PX,
                TILE_PX,
                sx,
                sy,
                TILE_PX,
                TILE_PX
              );
            },
          });
          continue;
        }
        if (!item.sprite) continue;
        const crop = LANDMARK_ATLAS.crops[item.sprite];
        const lx = Math.round(item.anchor.x / PIXEL_SCALE - crop.width / 2);
        const ly = Math.round(item.anchor.y / PIXEL_SCALE - crop.height);
        drawables.push({
          y: Math.round(item.depth / PIXEL_SCALE),
          draw: (c2d) => {
            // Soft pixel ground shadow
            c2d.fillStyle = "rgba(18, 28, 34, 0.22)";
            c2d.fillRect(lx + 4, ly + crop.height - 3, crop.width - 8, 4);
            c2d.drawImage(
              sprites.landmarks,
              crop.x,
              crop.y,
              crop.width,
              crop.height,
              lx,
              ly,
              crop.width,
              crop.height
            );
          },
        });
      }

      // Luma NPC for current map
      const guideId = GUIDE_FOR_MAP[mapId];
      const guideItem = WORLD_INTERACTABLES[guideId];
      const lumaFrame = reducedMotion ? 0 : animTick % 2;
      const gx = Math.round(guideItem.anchor.x / PIXEL_SCALE - 12);
      const gy = Math.round(guideItem.anchor.y / PIXEL_SCALE - 24);
      drawables.push({
        y: Math.round(guideItem.depth / PIXEL_SCALE),
        draw: (c2d) => {
          c2d.fillStyle = "rgba(18, 28, 34, 0.25)";
          c2d.fillRect(gx + 6, gy + 21, 12, 3);
          c2d.drawImage(sprites.luma, lumaFrame * 24, 0, 24, 24, gx, gy, 24, 24);
        },
      });

      // Player Kurio (24x24)
      const px = Math.round(player.current.x / PIXEL_SCALE - 12);
      const py = Math.round(player.current.y / PIXEL_SCALE - 22);
      const spriteRow = SPRITE_ROW_FOR_FACING[facingRef.current];
      const spriteCol = !reducedMotion && walkingRef.current ? walkFrameRef.current % 4 : 0;
      drawables.push({
        y: Math.round(player.current.y / PIXEL_SCALE),
        draw: (c2d) => {
          c2d.fillStyle = "rgba(18, 28, 34, 0.32)";
          c2d.fillRect(px + 6, py + 21, 12, 3);
          c2d.drawImage(
            sprites.kurio,
            spriteCol * 24,
            spriteRow * 24,
            24,
            24,
            px,
            py,
            24,
            24
          );
        },
      });

      drawables.sort((a, b) => a.y - b.y);
      for (const d of drawables) {
        d.draw(ctx);
      }

      // 4. Soft circular pixel glow around campfires
      if (!reducedMotion) {
        const radius = animTick % 2 === 0 ? 11 : 13;
        for (const [fc, fr] of pixelMap.campfireTiles) {
          const cx = fc * TILE_PX + TILE_PX / 2;
          const cy = fr * TILE_PX + TILE_PX / 2;
          const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, radius);
          grad.addColorStop(0, "rgba(254, 240, 138, 0.28)");
          grad.addColorStop(1, "rgba(254, 215, 102, 0)");
          ctx.fillStyle = grad;
          ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);
        }
      }
    },
    [mapId, reducedMotion]
  );

  // Sync baked ground & initial draw whenever assets or mapId change
  useEffect(() => {
    if (!assetsReady) return;
    bakeGround(mapId);
    renderWorldFrame(performance.now());
  }, [assetsReady, bakeGround, mapId, renderWorldFrame]);

  const updateCamera = useCallback(() => {
    const stage = stageRef.current;
    const plane = planeRef.current;
    if (!stage || !plane) return;
    const viewport = { width: stage.clientWidth, height: stage.clientHeight };
    const scale = worldScale(viewport, map.size);
    const offset = cameraFor(player.current, viewport, scale, map.size);
    camera.current = { ...offset, scale };
    plane.style.transform =
      "translate3d(" + offset.x + "px, " + offset.y + "px, 0) scale(" + scale + ")";
    setCameraReady(true);
  }, [map.size]);

  useEffect(() => {
    updateCamera();
    window.addEventListener("resize", updateCamera);
    return () => window.removeEventListener("resize", updateCamera);
  }, [updateCamera]);

  // Fast map transition between the 4 pixel areas
  useEffect(() => {
    if (!travelDestination) return;
    const timer = window.setTimeout(() => {
      const arrival = useExperienceStore.getState().worldPositions[travelDestination];
      player.current = { ...arrival };
      facingRef.current = arrival.facing;
      nearbyRef.current = null;
      setNearby(null);
      setWorldMapId(travelDestination);
      setTravelDestination(null);
      setPhase("playing");
      window.requestAnimationFrame(() => stageRef.current?.focus());
    }, reducedMotion ? 0 : 420);

    return () => window.clearTimeout(timer);
  }, [reducedMotion, setWorldMapId, travelDestination]);

  const closeJournal = useCallback(() => setJournalOpen(false), []);
  const openJournal = useCallback(() => {
    held.current.clear();
    target.current = null;
    autoInteract.current = null;
    walkingRef.current = false;
    setJournalOpen(true);
  }, []);

  const interactWith = useCallback(
    (id: WorldInteractableId) => {
      held.current.clear();
      target.current = null;
      autoInteract.current = null;
      walkingRef.current = false;
      setStoryChoice(null);

      if (
        id === "gateToArchive" ||
        id === "gateToMeadow" ||
        id === "gateToGarden" ||
        id === "gateToValley" ||
        id === "gateToMessage" ||
        id === "gateToGallery"
      ) {
        playSound("travel");
        setWorldPosition(mapId, { ...player.current });
        setPhase("travel");
        setTravelDestination(
          id === "gateToMeadow"
            ? "meadow"
            : id === "gateToGarden" || id === "gateToGallery"
            ? "galleryGarden"
            : id === "gateToMessage"
            ? "messageHill"
            : "archiveValley"
        );
      } else if (
        id === "house" ||
        id === "journey" ||
        id === "archive" ||
        id === "gallery" ||
        id === "contact"
      ) {
        playSound("interact");
        markLocationVisited(id);
        if (id === "gallery") setWorldGallerySelection(null);
        setWorldPosition(mapId, { ...player.current });
        onNavigate?.(
          id === "house"
            ? "profile"
            : id === "journey"
            ? "journey"
            : id === "archive"
            ? "works"
            : id === "gallery"
            ? "gallery"
            : "contact"
        );
      } else if (id === "artUnmei" || id === "artTakashi" || id === "artKurio") {
        playSound("interact");
        const stand = GALLERY_STANDS.find((item) => item.id === id);
        if (!stand) return;
        setWorldGallerySelection(stand.artworkId);
        markLocationVisited("gallery");
        markArtworkViewed(stand.artworkId);
        setWorldPosition(mapId, { ...player.current });
        onNavigate?.("gallery");
      } else if (id === "epilogueGuide") {
        playSound("interact");
        setPhase("farewell");
      } else if (
        id === "archiveGuide" ||
        id === "galleryGuide" ||
        (id === "guide" && progress.lumaMet)
      ) {
        playSound("interact");
        setPhase("story");
      } else {
        playSound("interact");
        setPhase(id === "guide" ? "greeting" : "sign");
      }
    },
    [
      mapId,
      markArtworkViewed,
      markLocationVisited,
      onNavigate,
      playSound,
      progress.lumaMet,
      setWorldGallerySelection,
      setWorldPosition,
    ]
  );

  const acceptInvitation = useCallback(() => {
    markLumaMet();
    setWorldEntered(true);
    setPhase("playing");
    window.requestAnimationFrame(() => stageRef.current?.focus());
  }, [markLumaMet, setWorldEntered]);

  const acceptFarewell = useCallback(() => {
    if (progress.visitedLocations.contact && !progress.lumaFarewellHeard) {
      markFarewellHeard();
      playSound("complete");
    }
    setPhase("playing");
    window.requestAnimationFrame(() => stageRef.current?.focus());
  }, [markFarewellHeard, playSound, progress.lumaFarewellHeard, progress.visitedLocations.contact]);

  // Dialogue keyboard accessibility
  useEffect(() => {
    if (phase !== "greeting" && phase !== "sign" && phase !== "story" && phase !== "farewell") return;
    const onDialogueKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && phase !== "greeting") {
        event.preventDefault();
        setPhase("playing");
        window.requestAnimationFrame(() => stageRef.current?.focus());
        return;
      }
      if (event.key !== "Tab") return;
      const buttons = Array.from(
        dialogueRef.current?.querySelectorAll<HTMLButtonElement>("button:not([disabled])") ?? []
      );
      if (buttons.length === 0) return;
      const first = buttons[0];
      const last = buttons[buttons.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onDialogueKeyDown);
    return () => window.removeEventListener("keydown", onDialogueKeyDown);
  }, [phase]);

  // Main game loop: movement, collision, camera, animation
  useEffect(() => {
    if (!isActive || phase !== "playing" || journalOpen) return;
    const pressed = held.current;

    const keyDown = (event: KeyboardEvent) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const focus = event.target;
      if (
        focus instanceof HTMLElement &&
        (focus.isContentEditable ||
          Boolean(focus.closest("button, a, input, textarea, select, [role='dialog']")))
      ) {
        return;
      }

      const key = event.key.toLowerCase();
      const direction = KEY_DIRECTION[key];
      if (direction) {
        event.preventDefault();
        pressed.add(direction);
        target.current = null;
        autoInteract.current = null;
      } else if (key === "e") {
        if (nearbyRef.current) {
          event.preventDefault();
          interactWith(nearbyRef.current);
        }
      } else if (key === "j") {
        event.preventDefault();
        openJournal();
      }
    };
    const keyUp = (event: KeyboardEvent) => {
      const direction = KEY_DIRECTION[event.key.toLowerCase()];
      if (direction) pressed.delete(direction);
    };
    const blur = () => pressed.clear();

    let frame = 0;
    let previous = 0;
    let wasMoving = false;
    let stepDistance = 0;
    let stepFrame = 0;
    let stepFacing = facingRef.current;

    const tick = (time: number) => {
      const dt = previous ? Math.min((time - previous) / 1000, 0.05) : 0;
      previous = time;
      let dx = Number(pressed.has("right")) - Number(pressed.has("left"));
      let dy = Number(pressed.has("down")) - Number(pressed.has("up"));

      if (dx === 0 && dy === 0 && target.current) {
        const remaining = distance(player.current, target.current);
        if (remaining < 14) {
          target.current = null;
          if (autoInteract.current) {
            interactWith(autoInteract.current);
            return;
          }
        } else {
          dx = (target.current.x - player.current.x) / remaining;
          dy = (target.current.y - player.current.y) / remaining;
        }
      }

      let moved = false;
      if (dx !== 0 || dy !== 0) {
        const length = Math.hypot(dx, dy);
        const next = moveWithCollision(
          player.current,
          (dx / length) * PLAYER_SPEED * dt,
          (dy / length) * PLAYER_SPEED * dt,
          mapId
        );
        const travelled = distance(player.current, next);
        moved = travelled > 0;
        player.current = next;
        if (!moved && target.current) {
          target.current = null;
          autoInteract.current = null;
        }
        const nextFacing: WorldFacing =
          Math.abs(dx) > Math.abs(dy)
            ? dx > 0
              ? "right"
              : "left"
            : dy > 0
            ? "down"
            : "up";
        if (nextFacing !== facingRef.current) {
          facingRef.current = nextFacing;
          player.current.facing = nextFacing;
        }
        if (moved) {
          if (!wasMoving || nextFacing !== stepFacing) {
            stepDistance = 0;
            stepFrame = 1;
            stepFacing = nextFacing;
            walkFrameRef.current = 1;
          } else {
            stepDistance += travelled;
            const framesPassed = Math.floor(stepDistance / GAIT_FRAME_DISTANCE);
            if (framesPassed > 0) {
              stepDistance %= GAIT_FRAME_DISTANCE;
              stepFrame = (stepFrame + framesPassed) % 4;
              walkFrameRef.current = stepFrame;
            }
          }
        }
      }

      if (moved !== wasMoving) {
        wasMoving = moved;
        walkingRef.current = moved;
        if (!moved) walkFrameRef.current = 0;
      }

      updateCamera();
      renderWorldFrame(time);

      const nextNearby: Nearby = getNearbyInteractable(player.current, mapId)?.id ?? null;
      if (nextNearby !== nearbyRef.current) {
        nearbyRef.current = nextNearby;
        setNearby(nextNearby);
      }
      if (autoInteract.current && nextNearby === autoInteract.current) {
        interactWith(autoInteract.current);
        return;
      }
      frame = window.requestAnimationFrame(tick);
    };

    window.addEventListener("keydown", keyDown);
    window.addEventListener("keyup", keyUp);
    window.addEventListener("blur", blur);
    frame = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
      window.removeEventListener("blur", blur);
      pressed.clear();
      walkingRef.current = false;
      walkFrameRef.current = 0;
      setWorldPosition(mapId, { ...player.current });
    };
  }, [
    interactWith,
    isActive,
    journalOpen,
    mapId,
    openJournal,
    phase,
    renderWorldFrame,
    setWorldPosition,
    updateCamera,
  ]);

  const pointToWalk = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (phase !== "playing" || journalOpen || event.button !== 0) return;
    if (event.target instanceof Element && event.target.closest("button")) return;
    const rect = stageRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (event.clientX - rect.left - camera.current.x) / camera.current.scale;
    const y = (event.clientY - rect.top - camera.current.y) / camera.current.scale;
    if (canStandAt({ x, y }, mapId)) {
      target.current = { x, y };
      autoInteract.current = null;
      stageRef.current?.focus();
    }
  };

  const approachInteraction = (id: WorldInteractableId) => {
    if (phase !== "playing") return;
    const item = WORLD_INTERACTABLES[id];
    if (distance(player.current, item.approach) < item.radius) {
      interactWith(id);
      return;
    }
    target.current = { ...item.approach };
    autoInteract.current = id;
    stageRef.current?.focus();
  };

  const press = (event: ReactPointerEvent<HTMLButtonElement>, direction: WorldFacing) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    held.current.add(direction);
    target.current = null;
    autoInteract.current = null;
  };
  const release = (direction: WorldFacing) => held.current.delete(direction);

  const artworksViewed = GALLERY_STANDS.filter(
    (stand) => progress.viewedArtworks[stand.artworkId]
  ).length;
  const questComplete =
    progress.lumaMet &&
    progress.visitedLocations.house &&
    progress.visitedLocations.journey &&
    progress.visitedLocations.archive &&
    progress.visitedLocations.gallery &&
    progress.visitedLocations.contact &&
    progress.lumaFarewellHeard &&
    artworksViewed === GALLERY_STANDS.length;

  const lumaText = !progress.lumaMet
    ? "Ini dunia pixel Kurio. Setiap bangunan menyimpan bagian dari ceritanya. Siap menjelajah?"
    : questComplete
    ? "Terima kasih sudah menelusuri dunia Kurio sampai Bukit Pesan. Semua tempat bisa kamu kunjungi lagi kapan saja."
    : progress.visitedLocations.gallery
    ? `Taman Galeri sudah terbuka. Kamu sudah melihat ${artworksViewed} dari ${GALLERY_STANDS.length} karya di sana. Gerbang berikutnya menuju Bukit Pesan.`
    : progress.visitedLocations.archive
    ? "Arsip Karya sudah kamu lihat. Dari Lembah Karya, gerbang berikutnya menuju Taman Galeri dan karya visual Kurio."
    : progress.visitedLocations.house && progress.visitedLocations.journey
    ? "Rumah dan Balai Jejak sudah kamu telusuri. Cari jembatan dan gerbang di timur untuk masuk ke Lembah Karya."
    : progress.visitedLocations.house
    ? "Kamu sudah melihat profil Kurio di rumahnya. Sekarang coba kunjungi Balai Jejak untuk melihat pengalaman dan perjalanannya."
    : progress.visitedLocations.journey
    ? "Balai Jejak sudah kamu telusuri. Rumah Kurio di utara menyimpan cerita tentang dirinya."
    : "Selamat datang kembali! Rumah Kurio ada di utara, Balai Jejak di barat. Dekati tempatnya lalu tekan E.";

  const renderHotspotLabel = (item: WorldInteractable) => {
    if (item.id === "house") {
      return (
        <span className={styles.landmarkBadge}>
          RUMAH KURIO <small>PROFIL</small>
        </span>
      );
    }
    if (item.id === "journey") {
      return (
        <span className={`${styles.landmarkBadge} ${styles.landmarkBadgePlum}`}>
          BALAI JEJAK <small>PENGALAMAN</small>
        </span>
      );
    }
    if (item.id === "archive") {
      return (
        <span className={styles.landmarkBadge}>
          ARSIP KARYA <small>PROYEK</small>
        </span>
      );
    }
    if (item.id === "gallery") {
      return (
        <span className={`${styles.landmarkBadge} ${styles.landmarkBadgePlum}`}>
          PAVILIUN GALERI <small>KARYA VISUAL</small>
        </span>
      );
    }
    if (item.id === "contact") {
      return (
        <span className={styles.landmarkBadge}>
          OBSERVATORIUM <small>KONTAK</small>
        </span>
      );
    }
    if (item.id === "guide" || item.id === "archiveGuide" || item.id === "galleryGuide" || item.id === "epilogueGuide") {
      return <span className={styles.guideName}>LUMA</span>;
    }
    if (item.id === "sign") {
      return <span className={styles.smallBadge}>PETUNJUK</span>;
    }
    if (item.id.startsWith("gate")) {
      return <span className={styles.smallBadge}>{GATE_LABEL[item.id]}</span>;
    }
    const stand = GALLERY_STANDS.find((s) => s.id === item.id);
    if (stand) {
      return <span className={styles.smallBadge}>{stand.title}</span>;
    }
    return null;
  };

  return (
    <section
      className={styles.world + (reducedMotion ? " " + styles.reduceMotion : "")}
      aria-label="Dunia Kurio, peta pixel portofolio interaktif"
    >
      <div
        ref={stageRef}
        className={styles.stage}
        inert={journalOpen}
        aria-hidden={journalOpen}
        tabIndex={phase === "playing" ? 0 : -1}
        aria-label="Jelajahi peta pixel dengan WASD, tombol panah, atau klik tanah untuk berjalan"
        aria-describedby="world-instructions"
        onPointerDown={pointToWalk}
      >
        <div
          ref={planeRef}
          className={styles.mapPlane}
          style={{
            width: map.size.width,
            height: map.size.height,
            opacity: cameraReady ? 1 : 0,
          }}
        >
          <canvas
            ref={canvasRef}
            width={NATIVE_WIDTH}
            height={NATIVE_HEIGHT}
            className={styles.pixelCanvas}
          />

          {/* Interactive accessible hotspots over pixel buildings, NPCs, stands & gates */}
          {map.interactables.map((item) => {
            const box = item.hotspot ?? { width: 120, height: 120 };
            return (
              <button
                key={item.id}
                type="button"
                className={styles.hotspot}
                style={{
                  left: item.anchor.x,
                  top: item.anchor.y,
                  width: box.width,
                  height: box.height,
                  zIndex: item.depth + 2,
                }}
                aria-label={`${item.label}. Dekati atau klik untuk berinteraksi.`}
                onClick={(event) => {
                  event.stopPropagation();
                  approachInteraction(item.id);
                }}
              >
                {renderHotspotLabel(item)}
              </button>
            );
          })}

          {phase === "playing" && nearby && (
            <span
              className={styles.nearbyAura}
              style={{
                left: WORLD_INTERACTABLES[nearby].approach.x,
                top: WORLD_INTERACTABLES[nearby].approach.y,
                zIndex: WORLD_INTERACTABLES[nearby].approach.y - 1,
              }}
              aria-hidden="true"
            />
          )}
        </div>
      </div>

      {phase === "playing" && (
        <>
          <div className={styles.worldTools} inert={journalOpen} aria-hidden={journalOpen}>
            <button
              type="button"
              className={styles.journalButton}
              onClick={openJournal}
              aria-haspopup="dialog"
              aria-label="Buka jurnal perjalanan"
            >
              <span aria-hidden="true">✦</span> Jurnal <kbd>J</kbd>
            </button>
            <SoundToggle
              enabled={audioOn}
              onToggle={() => {
                void toggleAudio();
              }}
              className={styles.soundButton}
            />
          </div>
          <div className={styles.locationHud} aria-hidden={journalOpen}>
            <span className={styles.locationDot} />
            <span>
              <small>{map.areaLabel}</small>
              <strong>{map.title}</strong>
            </span>
          </div>
          <div className={styles.questHud} aria-hidden={journalOpen}>
            <small>
              {mapId === "meadow"
                ? "JELAJAH DUNIA KURIO"
                : mapId === "archiveValley"
                ? "JELAJAH LEMBAH KARYA"
                : mapId === "galleryGarden"
                ? "JELAJAH TAMAN GALERI"
                : "JELAJAH BUKIT PESAN"}
            </small>
            <strong>
              {questComplete
                ? "Perjalanan selesai!"
                : mapId === "galleryGarden"
                ? "Lihat karya visual Kurio"
                : mapId === "messageHill"
                ? "Temui Kurio di ujung cerita"
                : "Temukan cerita Kurio"}
            </strong>
            {mapId === "meadow" ? (
              <>
                <span className={styles.questRow + (progress.lumaMet ? " " + styles.questDone : "")}>
                  <b className={styles.questMark}>{progress.lumaMet ? "✓" : "○"}</b> Bicara dengan Luma
                </span>
                <span className={styles.questRow + (progress.visitedLocations.house ? " " + styles.questDone : "")}>
                  <b className={styles.questMark}>{progress.visitedLocations.house ? "✓" : "○"}</b> Rumah Kurio · Profil
                </span>
                <span className={styles.questRow + (progress.visitedLocations.journey ? " " + styles.questDone : "")}>
                  <b className={styles.questMark}>{progress.visitedLocations.journey ? "✓" : "○"}</b> Balai Jejak · Pengalaman
                </span>
                <span className={styles.questRow + (progress.visitedLocations.archive ? " " + styles.questDone : "")}>
                  <b className={styles.questMark}>{progress.visitedLocations.archive ? "✓" : "○"}</b> Lembah Karya · Proyek
                </span>
                <span className={styles.questRow + (progress.visitedLocations.gallery ? " " + styles.questDone : "")}>
                  <b className={styles.questMark}>{progress.visitedLocations.gallery ? "✓" : "○"}</b> Taman Galeri · Ilustrasi
                </span>
                <span className={styles.questRow + (artworksViewed === GALLERY_STANDS.length ? " " + styles.questDone : "")}>
                  <b className={styles.questMark}>{artworksViewed === GALLERY_STANDS.length ? "✓" : "○"}</b> Bingkai karya {artworksViewed}/{GALLERY_STANDS.length}
                </span>
                <span className={styles.questRow + (progress.visitedLocations.contact ? " " + styles.questDone : "")}>
                  <b className={styles.questMark}>{progress.visitedLocations.contact ? "✓" : "○"}</b> Bukit Pesan · Kontak
                </span>
                <span className={styles.questRow + (progress.lumaFarewellHeard ? " " + styles.questDone : "")}>
                  <b className={styles.questMark}>{progress.lumaFarewellHeard ? "✓" : "○"}</b> Pesan akhir Luma
                </span>
              </>
            ) : mapId === "archiveValley" ? (
              <>
                <span className={styles.questRow + (progress.visitedLocations.archive ? " " + styles.questDone : "")}>
                  <b className={styles.questMark}>{progress.visitedLocations.archive ? "✓" : "○"}</b> Masuk Arsip Karya
                </span>
                <span className={styles.questRow + (progress.visitedLocations.gallery ? " " + styles.questDone : "")}>
                  <b className={styles.questMark}>{progress.visitedLocations.gallery ? "✓" : "○"}</b> Kunjungi Taman Galeri
                </span>
                <span className={styles.questTip}>Gerbang barat: Padang Awal · timur: Galeri</span>
              </>
            ) : mapId === "galleryGarden" ? (
              <>
                <span className={styles.questRow + (progress.visitedLocations.gallery ? " " + styles.questDone : "")}>
                  <b className={styles.questMark}>{progress.visitedLocations.gallery ? "✓" : "○"}</b> Masuk Paviliun Galeri
                </span>
                <span className={styles.questRow + (artworksViewed === GALLERY_STANDS.length ? " " + styles.questDone : "")}>
                  <b className={styles.questMark}>{artworksViewed === GALLERY_STANDS.length ? "✓" : "○"}</b> Lihat karya di taman {artworksViewed}/{GALLERY_STANDS.length}
                </span>
                <span className={styles.questTip}>Gerbang utara menuju Bukit Pesan.</span>
              </>
            ) : (
              <>
                <span className={styles.questRow + (progress.visitedLocations.contact ? " " + styles.questDone : "")}>
                  <b className={styles.questMark}>{progress.visitedLocations.contact ? "✓" : "○"}</b> Masuk Observatorium Pesan
                </span>
                <span className={styles.questRow + (progress.lumaFarewellHeard ? " " + styles.questDone : "")}>
                  <b className={styles.questMark}>{progress.lumaFarewellHeard ? "✓" : "○"}</b> Bicara dengan Luma
                </span>
                <span className={styles.questTip}>Jalan kembali ke Taman Galeri terbuka.</span>
              </>
            )}
          </div>
          <div className={styles.controlsHint}>
            <span>WASD / PANAH</span> bergerak <i>·</i> <span>KLIK</span> jalan <i>·</i>{" "}
            <span>E</span> interaksi <i>·</i> <span>J</span> jurnal
          </div>
          {nearby && !journalOpen && (
            <button
              type="button"
              className={styles.actionPrompt}
              onClick={() => interactWith(nearby)}
            >
              <kbd>E</kbd> {WORLD_INTERACTABLES[nearby].prompt}
            </button>
          )}
          <div
            className={styles.touchControls}
            role="group"
            aria-label="Kontrol gerak Kurio"
            inert={journalOpen}
            aria-hidden={journalOpen}
          >
            <button
              type="button"
              aria-label="Bergerak ke atas"
              onPointerDown={(event) => press(event, "up")}
              onPointerUp={() => release("up")}
              onPointerCancel={() => release("up")}
              onLostPointerCapture={() => release("up")}
            >
              ↑
            </button>
            <div>
              <button
                type="button"
                aria-label="Bergerak ke kiri"
                onPointerDown={(event) => press(event, "left")}
                onPointerUp={() => release("left")}
                onPointerCancel={() => release("left")}
                onLostPointerCapture={() => release("left")}
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Bergerak ke bawah"
                onPointerDown={(event) => press(event, "down")}
                onPointerUp={() => release("down")}
                onPointerCancel={() => release("down")}
                onLostPointerCapture={() => release("down")}
              >
                ↓
              </button>
              <button
                type="button"
                aria-label="Bergerak ke kanan"
                onPointerDown={(event) => press(event, "right")}
                onPointerUp={() => release("right")}
                onPointerCancel={() => release("right")}
                onLostPointerCapture={() => release("right")}
              >
                →
              </button>
            </div>
          </div>
        </>
      )}

      {phase === "loading" && (
        <div className={styles.loadingScene} role="status" aria-live="polite">
          <div className={styles.loadingVeil} />
          <div className={styles.loadingContent}>
            <span className={styles.loadingSigil} aria-hidden="true">
              ✦
            </span>
            <p>SEBUAH CERITA AKAN DIMULAI</p>
            <h1>Dunia Kurio</h1>
            <span className={styles.loadingRule} aria-hidden="true" />
            <small>Menyiapkan peta pixel, karakter, dan teman perjalananmu...</small>
            <span className={styles.loadingTrack} aria-hidden="true">
              <span />
            </span>
          </div>
        </div>
      )}

      {phase === "travel" && (
        <div className={styles.travelScene} role="status" aria-live="polite">
          <span className={styles.travelSigil} aria-hidden="true">
            ✦
          </span>
          <small>PERJALANAN BERLANJUT</small>
          <strong>{travelDestination ? WORLD_MAPS[travelDestination].title : map.title}</strong>
          <span className={styles.travelRule} aria-hidden="true" />
        </div>
      )}

      {(phase === "greeting" || phase === "sign") && (
        <div className={styles.dialogueLayer}>
          <div className={styles.dialogueShade} />
          <div
            ref={dialogueRef}
            className={styles.dialogue}
            role="dialog"
            aria-modal="true"
            aria-label={phase === "sign" ? "Petunjuk peta" : "Luma menyambut pemain"}
          >
            <div className={styles.dialoguePortrait}>
              <Image
                src={phase === "sign" ? PIXEL_WORLD_ASSETS.signPortrait : PIXEL_WORLD_ASSETS.lumaPortrait}
                alt={phase === "sign" ? "Papan arah kayu" : "Luma, pemandu pixel pembawa lentera"}
                width={96}
                height={96}
                unoptimized
                className={styles.pixelPortraitImg}
              />
            </div>
            <div className={styles.dialogueCopy}>
              <span className={styles.dialogueSpeaker}>
                {phase === "sign" ? "PAPAN ARAH · PADANG AWAL" : "LUMA · PEMANDU DUNIA"}
              </span>
              <h2>
                {phase === "sign"
                  ? "Ke mana selanjutnya?"
                  : progress.lumaMet
                  ? "Ketemu lagi, penjelajah!"
                  : "Halo, penjelajah!"}
              </h2>
              <p>
                {phase === "sign"
                  ? "Ke utara ada Rumah Kurio. Ke barat ada Balai Jejak. Jembatan dan gerbang di sisi timur membawamu ke Lembah Karya."
                  : lumaText}
              </p>
              <div className={styles.dialogueActions}>
                <button
                  type="button"
                  autoFocus
                  className={styles.startButton}
                  onClick={
                    phase === "sign"
                      ? () => {
                          setPhase("playing");
                          window.requestAnimationFrame(() => stageRef.current?.focus());
                        }
                      : acceptInvitation
                  }
                >
                  {phase === "sign"
                    ? "Lanjut jalan"
                    : progress.lumaMet
                    ? "Lanjut jelajah"
                    : "Iya, ayo jelajah"}{" "}
                  <span aria-hidden="true">→</span>
                </button>
                {phase === "greeting" && !progress.lumaMet && (
                  <button
                    type="button"
                    className={styles.startButton + " " + styles.startButtonSecondary}
                    onClick={() => {
                      acceptInvitation();
                      openJournal();
                    }}
                  >
                    Langsung lihat isi portofolio <span aria-hidden="true">↗</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {(phase === "story" || phase === "farewell") && (
        <div className={styles.dialogueLayer}>
          <div className={styles.dialogueShade} />
          <div
            ref={dialogueRef}
            className={styles.dialogue}
            role="dialog"
            aria-modal="true"
            aria-label="Cerita Luma"
          >
            <div className={styles.dialoguePortrait}>
              <Image
                src={PIXEL_WORLD_ASSETS.lumaPortrait}
                alt="Luma, pemandu pixel pembawa lentera"
                width={96}
                height={96}
                unoptimized
                className={styles.pixelPortraitImg}
              />
            </div>
            <div className={styles.dialogueCopy}>
              <span className={styles.dialogueSpeaker}>LUMA · {map.title.toUpperCase()}</span>
              <h2>
                {storyChoice === "kurio"
                  ? "Tentang Kurio"
                  : storyChoice === "route"
                  ? "Arah berikutnya"
                  : WORLD_STORY[mapId].title}
              </h2>
              <p>
                {storyChoice
                  ? WORLD_STORY[mapId][storyChoice]
                  : phase === "farewell" && progress.visitedLocations.contact
                  ? "Kamu sudah mengenal Kurio dan tahu cara menghubunginya. Terima kasih sudah berjalan bersamaku. Mau dengar cerita terakhir atau melihat jalan pulang?"
                  : WORLD_STORY[mapId].intro}
              </p>
              <div className={styles.storyChoices}>
                <button
                  type="button"
                  autoFocus
                  className={styles.startButton + " " + styles.startButtonSecondary}
                  onClick={() => setStoryChoice(storyChoice === "kurio" ? null : "kurio")}
                >
                  Cerita Kurio
                </button>
                <button
                  type="button"
                  className={styles.startButton + " " + styles.startButtonSecondary}
                  onClick={() => setStoryChoice(storyChoice === "route" ? null : "route")}
                >
                  Tunjukkan jalan
                </button>
                <button
                  type="button"
                  className={styles.startButton}
                  onClick={
                    phase === "farewell"
                      ? acceptFarewell
                      : () => {
                          setPhase("playing");
                          window.requestAnimationFrame(() => stageRef.current?.focus());
                        }
                  }
                >
                  Lanjut jelajah <span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {journalOpen && (
        <WorldJournal
          currentMap={mapId}
          progress={progress}
          reducedMotion={reducedMotion}
          onToggleMotion={() => setReducedMotion(!reducedMotion)}
          audioVolume={bgmVolume}
          onVolumeChange={setBgmVolume}
          onClose={closeJournal}
          onNavigate={(scene) => {
            closeJournal();
            setWorldPosition(mapId, { ...player.current });
            onNavigate?.(scene);
          }}
        />
      )}
      <p id="world-instructions" className={styles.srOnly}>
        Bergerak dengan WASD atau tombol panah, atau klik tanah. Dekati Luma, rumah, balai, gerbang antarpeta, Arsip Karya, Paviliun Galeri, bingkai karya, atau Observatorium Pesan lalu tekan E untuk berinteraksi. Tekan J untuk membuka jurnal dan jalur cepat ke isi portofolio. Gunakan tombol arah di layar sentuh.
      </p>
    </section>
  );
}
