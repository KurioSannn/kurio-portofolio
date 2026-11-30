import type { WorldMapId, WorldLocationId, WorldPosition } from "@/stores/useExperienceStore";
import { CELL_PX, MAP_COLS, MAP_ROWS, PIXEL_MAPS } from "./pixelMaps";

export type WorldPoint = { x: number; y: number };
export type ViewportSize = { width: number; height: number };
export type WorldInteractableId =
  | WorldLocationId
  | "guide"
  | "sign"
  | "gateToArchive"
  | "gateToMeadow"
  | "gateToGarden"
  | "gateToValley"
  | "gateToMessage"
  | "gateToGallery"
  | "archiveGuide"
  | "galleryGuide"
  | "epilogueGuide"
  | "artUnmei"
  | "artTakashi"
  | "artKurio";

type RectangleCollider = {
  shape: "rectangle";
  left: number;
  right: number;
  top: number;
  bottom: number;
};
type CircleCollider = { shape: "circle"; x: number; y: number; radius: number };
export type WorldCollider = RectangleCollider | CircleCollider;

export type LandmarkSpriteId =
  | "house"
  | "journey"
  | "archive"
  | "gallery"
  | "contact"
  | "gate"
  | "artUnmei"
  | "artTakashi"
  | "artKurio";

export interface LandmarkCrop {
  x: number;
  y: number;
  width: number;
  height: number;
}

export const LANDMARK_ATLAS = {
  image: "/world/landmarks-pixel.png",
  width: 320,
  height: 144,
  crops: {
    house: { x: 0, y: 0, width: 80, height: 64 },
    journey: { x: 80, y: 0, width: 80, height: 64 },
    contact: { x: 160, y: 0, width: 80, height: 64 },
    gate: { x: 240, y: 0, width: 48, height: 48 },
    archive: { x: 0, y: 64, width: 96, height: 64 },
    gallery: { x: 96, y: 64, width: 96, height: 64 },
    artUnmei: { x: 192, y: 64, width: 24, height: 32 },
    artTakashi: { x: 216, y: 64, width: 24, height: 32 },
    artKurio: { x: 240, y: 64, width: 24, height: 32 },
  } satisfies Record<LandmarkSpriteId, LandmarkCrop>,
} as const;

export const PIXEL_WORLD_ASSETS = {
  tileset: "/world/pixel-tileset.png",
  landmarks: LANDMARK_ATLAS.image,
  kurio: "/world/kurio-pixel.png",
  luma: "/world/luma-pixel.png",
  lumaPortrait: "/world/luma-portrait.png",
  signPortrait: "/world/sign-portrait.png",
} as const;

export type WorldInteractable = {
  id: WorldInteractableId;
  anchor: WorldPoint;
  approach: WorldPoint;
  radius: number;
  depth: number;
  prompt: string;
  label: string;
  sprite?: LandmarkSpriteId;
  hotspot?: { width: number; height: number };
  collider?: WorldCollider;
};

export type WorldMapDefinition = {
  id: WorldMapId;
  areaLabel: string;
  title: string;
  previewImage: string;
  size: ViewportSize;
  bounds: RectangleCollider;
  interactables: readonly WorldInteractable[];
};

const tileCenter = (col: number, row: number): WorldPoint => ({
  x: col * CELL_PX + CELL_PX / 2,
  y: row * CELL_PX + CELL_PX / 2,
});

const tileRect = (c0: number, r0: number, c1: number, r1: number): RectangleCollider => ({
  shape: "rectangle",
  left: c0 * CELL_PX,
  right: (c1 + 1) * CELL_PX,
  top: r0 * CELL_PX,
  bottom: (r1 + 1) * CELL_PX,
});

export const GALLERY_STANDS = [
  { id: "artUnmei", artworkId: "art-unmei", image: "/images/kurio/unmei.webp", title: "Unmei" },
  { id: "artTakashi", artworkId: "art-takashi", image: "/images/kurio/takashi.webp", title: "Takashi" },
  { id: "artKurio", artworkId: "art-kurio", image: "/images/kurio/kurioSannn.webp", title: "Kurio" },
] as const;

export const WORLD_INTERACTABLES: Record<WorldInteractableId, WorldInteractable> = {
  house: {
    id: "house",
    anchor: { x: 24 * CELL_PX + 24, y: 12 * CELL_PX },
    approach: tileCenter(24, 13),
    radius: 118,
    depth: 12 * CELL_PX,
    prompt: "Masuk Rumah Kurio",
    label: "Rumah Kurio · Profil",
    sprite: "house",
    hotspot: { width: 240, height: 192 },
    collider: tileRect(22, 8, 26, 11),
  },
  journey: {
    id: "journey",
    anchor: { x: 10 * CELL_PX + 24, y: 13 * CELL_PX },
    approach: tileCenter(10, 14),
    radius: 118,
    depth: 13 * CELL_PX,
    prompt: "Masuk Balai Jejak",
    label: "Balai Jejak · Pengalaman",
    sprite: "journey",
    hotspot: { width: 240, height: 192 },
    collider: tileRect(8, 9, 12, 12),
  },
  guide: {
    id: "guide",
    anchor: { x: 20 * CELL_PX + 24, y: 19 * CELL_PX + 40 },
    approach: tileCenter(20, 20),
    radius: 112,
    depth: 19 * CELL_PX + 40,
    prompt: "Bicara dengan Luma",
    label: "Luma · Pemandu",
    hotspot: { width: 84, height: 84 },
    collider: { shape: "circle", x: 20 * CELL_PX + 24, y: 19 * CELL_PX + 22, radius: 22 },
  },
  sign: {
    id: "sign",
    anchor: { x: 16 * CELL_PX + 24, y: 20 * CELL_PX + 42 },
    approach: tileCenter(16, 21),
    radius: 108,
    depth: 20 * CELL_PX + 42,
    prompt: "Baca Papan Arah",
    label: "Papan Arah",
    hotspot: { width: 64, height: 64 },
    collider: { shape: "circle", x: 16 * CELL_PX + 24, y: 20 * CELL_PX + 24, radius: 20 },
  },
  gateToArchive: {
    id: "gateToArchive",
    anchor: { x: 44 * CELL_PX, y: 15 * CELL_PX },
    approach: tileCenter(43, 15),
    radius: 120,
    depth: 15 * CELL_PX,
    prompt: "Pergi ke Lembah Karya",
    label: "Gerbang Lembah Karya",
    sprite: "gate",
    hotspot: { width: 144, height: 144 },
  },
  archive: {
    id: "archive",
    anchor: { x: 24 * CELL_PX, y: 12 * CELL_PX },
    approach: tileCenter(24, 13),
    radius: 124,
    depth: 12 * CELL_PX,
    prompt: "Masuk Arsip Karya",
    label: "Arsip Karya · Proyek",
    sprite: "archive",
    hotspot: { width: 288, height: 192 },
    collider: tileRect(21, 8, 26, 11),
  },
  archiveGuide: {
    id: "archiveGuide",
    anchor: { x: 30 * CELL_PX + 24, y: 16 * CELL_PX + 40 },
    approach: tileCenter(30, 17),
    radius: 112,
    depth: 16 * CELL_PX + 40,
    prompt: "Bicara dengan Luma",
    label: "Luma · Penjaga Arsip",
    hotspot: { width: 84, height: 84 },
    collider: { shape: "circle", x: 30 * CELL_PX + 24, y: 16 * CELL_PX + 22, radius: 22 },
  },
  gateToMeadow: {
    id: "gateToMeadow",
    anchor: { x: 5 * CELL_PX + 24, y: 20 * CELL_PX },
    approach: tileCenter(7, 20),
    radius: 120,
    depth: 20 * CELL_PX,
    prompt: "Kembali ke Padang Awal",
    label: "Gerbang Padang Awal",
    sprite: "gate",
    hotspot: { width: 144, height: 144 },
  },
  gateToGarden: {
    id: "gateToGarden",
    anchor: { x: 42 * CELL_PX + 24, y: 20 * CELL_PX },
    approach: tileCenter(40, 20),
    radius: 120,
    depth: 20 * CELL_PX,
    prompt: "Pergi ke Taman Galeri",
    label: "Gerbang Taman Galeri",
    sprite: "gate",
    hotspot: { width: 144, height: 144 },
  },
  gallery: {
    id: "gallery",
    anchor: { x: 24 * CELL_PX, y: 12 * CELL_PX },
    approach: tileCenter(24, 13),
    radius: 124,
    depth: 12 * CELL_PX,
    prompt: "Masuk Paviliun Galeri",
    label: "Paviliun Galeri · Karya Visual",
    sprite: "gallery",
    hotspot: { width: 288, height: 192 },
    collider: tileRect(21, 8, 26, 11),
  },
  galleryGuide: {
    id: "galleryGuide",
    anchor: { x: 17 * CELL_PX + 24, y: 18 * CELL_PX + 40 },
    approach: tileCenter(18, 19),
    radius: 112,
    depth: 18 * CELL_PX + 40,
    prompt: "Bicara dengan Luma",
    label: "Luma · Pemandu Galeri",
    hotspot: { width: 84, height: 84 },
    collider: { shape: "circle", x: 17 * CELL_PX + 24, y: 18 * CELL_PX + 22, radius: 22 },
  },
  gateToValley: {
    id: "gateToValley",
    anchor: { x: 5 * CELL_PX + 24, y: 22 * CELL_PX },
    approach: tileCenter(7, 22),
    radius: 120,
    depth: 22 * CELL_PX,
    prompt: "Kembali ke Lembah Karya",
    label: "Gerbang Lembah Karya",
    sprite: "gate",
    hotspot: { width: 144, height: 144 },
  },
  gateToMessage: {
    id: "gateToMessage",
    anchor: { x: 6 * CELL_PX + 24, y: 13 * CELL_PX },
    approach: tileCenter(8, 13),
    radius: 120,
    depth: 13 * CELL_PX,
    prompt: "Pergi ke Bukit Pesan",
    label: "Gerbang Bukit Pesan",
    sprite: "gate",
    hotspot: { width: 144, height: 144 },
  },
  artUnmei: {
    id: "artUnmei",
    anchor: { x: 37 * CELL_PX + 24, y: 13 * CELL_PX + 44 },
    approach: tileCenter(35, 13),
    radius: 112,
    depth: 13 * CELL_PX + 44,
    prompt: "Lihat karya Unmei",
    label: "Karya Unmei",
    sprite: "artUnmei",
    hotspot: { width: 80, height: 108 },
    collider: tileRect(37, 12, 37, 13),
  },
  artTakashi: {
    id: "artTakashi",
    anchor: { x: 37 * CELL_PX + 24, y: 18 * CELL_PX + 44 },
    approach: tileCenter(35, 18),
    radius: 112,
    depth: 18 * CELL_PX + 44,
    prompt: "Lihat karya Takashi",
    label: "Karya Takashi",
    sprite: "artTakashi",
    hotspot: { width: 80, height: 108 },
    collider: tileRect(37, 17, 37, 18),
  },
  artKurio: {
    id: "artKurio",
    anchor: { x: 37 * CELL_PX + 24, y: 23 * CELL_PX + 44 },
    approach: tileCenter(35, 23),
    radius: 112,
    depth: 23 * CELL_PX + 44,
    prompt: "Lihat karya Kurio",
    label: "Karya Kurio",
    sprite: "artKurio",
    hotspot: { width: 80, height: 108 },
    collider: tileRect(37, 22, 37, 23),
  },
  contact: {
    id: "contact",
    anchor: { x: 24 * CELL_PX + 24, y: 11 * CELL_PX },
    approach: tileCenter(24, 12),
    radius: 120,
    depth: 11 * CELL_PX,
    prompt: "Masuk Observatorium Pesan",
    label: "Observatorium Pesan · Kontak",
    sprite: "contact",
    hotspot: { width: 240, height: 192 },
    collider: tileRect(22, 7, 26, 10),
  },
  epilogueGuide: {
    id: "epilogueGuide",
    anchor: { x: 35 * CELL_PX + 24, y: 17 * CELL_PX + 40 },
    approach: tileCenter(34, 18),
    radius: 112,
    depth: 17 * CELL_PX + 40,
    prompt: "Bicara dengan Luma",
    label: "Luma · Penutup Perjalanan",
    hotspot: { width: 84, height: 84 },
    collider: { shape: "circle", x: 35 * CELL_PX + 24, y: 17 * CELL_PX + 22, radius: 22 },
  },
  gateToGallery: {
    id: "gateToGallery",
    anchor: { x: 5 * CELL_PX + 24, y: 21 * CELL_PX },
    approach: tileCenter(7, 21),
    radius: 120,
    depth: 21 * CELL_PX,
    prompt: "Kembali ke Taman Galeri",
    label: "Gerbang Taman Galeri",
    sprite: "gate",
    hotspot: { width: 144, height: 144 },
  },
};

export const WORLD_SIZE: ViewportSize = {
  width: MAP_COLS * CELL_PX,
  height: MAP_ROWS * CELL_PX,
};

const WORLD_BOUNDS: RectangleCollider = {
  shape: "rectangle",
  left: 3 * CELL_PX + 12,
  right: (MAP_COLS - 3) * CELL_PX - 12,
  top: 4 * CELL_PX,
  bottom: (MAP_ROWS - 3) * CELL_PX - 8,
};

export const WORLD_MAPS: Record<WorldMapId, WorldMapDefinition> = {
  meadow: {
    id: "meadow",
    areaLabel: "DUNIA KURIO · AREA 01",
    title: "Padang Awal",
    previewImage: "/world/astral-overlook.webp",
    size: WORLD_SIZE,
    bounds: WORLD_BOUNDS,
    interactables: [
      WORLD_INTERACTABLES.house,
      WORLD_INTERACTABLES.journey,
      WORLD_INTERACTABLES.guide,
      WORLD_INTERACTABLES.sign,
      WORLD_INTERACTABLES.gateToArchive,
    ],
  },
  archiveValley: {
    id: "archiveValley",
    areaLabel: "DUNIA KURIO · AREA 02",
    title: "Lembah Karya",
    previewImage: "/world/works-archive.webp",
    size: WORLD_SIZE,
    bounds: WORLD_BOUNDS,
    interactables: [
      WORLD_INTERACTABLES.archive,
      WORLD_INTERACTABLES.archiveGuide,
      WORLD_INTERACTABLES.gateToMeadow,
      WORLD_INTERACTABLES.gateToGarden,
    ],
  },
  galleryGarden: {
    id: "galleryGarden",
    areaLabel: "DUNIA KURIO · AREA 03",
    title: "Taman Galeri",
    previewImage: "/world/gallery-sanctuary.webp",
    size: WORLD_SIZE,
    bounds: WORLD_BOUNDS,
    interactables: [
      WORLD_INTERACTABLES.gallery,
      WORLD_INTERACTABLES.galleryGuide,
      WORLD_INTERACTABLES.gateToValley,
      WORLD_INTERACTABLES.gateToMessage,
      WORLD_INTERACTABLES.artUnmei,
      WORLD_INTERACTABLES.artTakashi,
      WORLD_INTERACTABLES.artKurio,
    ],
  },
  messageHill: {
    id: "messageHill",
    areaLabel: "DUNIA KURIO · AREA 04",
    title: "Bukit Pesan",
    previewImage: "/world/contact-observatory.webp",
    size: WORLD_SIZE,
    bounds: WORLD_BOUNDS,
    interactables: [
      WORLD_INTERACTABLES.contact,
      WORLD_INTERACTABLES.epilogueGuide,
      WORLD_INTERACTABLES.gateToGallery,
    ],
  },
};

export function distance(a: WorldPoint, b: WorldPoint): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function collides(point: WorldPoint, collider: WorldCollider): boolean {
  if (collider.shape === "circle") return distance(point, collider) < collider.radius;
  return (
    point.x > collider.left &&
    point.x < collider.right &&
    point.y > collider.top &&
    point.y < collider.bottom
  );
}

export function canStandAt(point: WorldPoint, mapId: WorldMapId = "meadow"): boolean {
  const map = WORLD_MAPS[mapId];
  if (
    point.x < map.bounds.left ||
    point.x > map.bounds.right ||
    point.y < map.bounds.top ||
    point.y > map.bounds.bottom
  ) {
    return false;
  }

  // Check player foot hitbox against tile blockers
  const footRadius = 11;
  const pixelMap = PIXEL_MAPS[mapId];
  const samples: WorldPoint[] = [
    point,
    { x: point.x - footRadius, y: point.y },
    { x: point.x + footRadius, y: point.y },
    { x: point.x, y: point.y - 6 },
    { x: point.x, y: point.y + 4 },
  ];
  for (const s of samples) {
    const col = Math.floor(s.x / CELL_PX);
    const row = Math.floor(s.y / CELL_PX);
    if (row < 0 || row >= MAP_ROWS || col < 0 || col >= MAP_COLS) return false;
    if (pixelMap.blocked[row][col]) return false;
  }

  return !map.interactables.some((item) => item.collider && collides(point, item.collider));
}

export function getNearbyInteractable(
  point: WorldPoint,
  mapId: WorldMapId = "meadow"
): WorldInteractable | null {
  let nearest: WorldInteractable | null = null;
  let nearestDistance = Infinity;
  for (const item of WORLD_MAPS[mapId].interactables) {
    const candidateDistance = distance(point, item.approach);
    if (candidateDistance < item.radius && candidateDistance < nearestDistance) {
      nearest = item;
      nearestDistance = candidateDistance;
    }
  }
  return nearest;
}

export function moveWithCollision(
  position: WorldPosition,
  dx: number,
  dy: number,
  mapId: WorldMapId = "meadow"
): WorldPosition {
  let x = position.x;
  let y = position.y;
  if (canStandAt({ x: x + dx, y }, mapId)) x += dx;
  if (canStandAt({ x, y: y + dy }, mapId)) y += dy;
  return { ...position, x, y };
}

export function worldScale(viewport: ViewportSize, mapSize: ViewportSize = WORLD_SIZE): number {
  const minimum = viewport.width < 700 ? 0.72 : 0.85;
  return Math.max(minimum, viewport.width / mapSize.width, viewport.height / mapSize.height);
}

export function cameraFor(
  position: WorldPoint,
  viewport: ViewportSize,
  scale: number,
  mapSize: ViewportSize = WORLD_SIZE
): WorldPoint {
  const scaledWidth = mapSize.width * scale;
  const scaledHeight = mapSize.height * scale;
  const targetX = viewport.width * 0.5 - position.x * scale;
  const targetY = viewport.height * 0.56 - position.y * scale;

  return {
    x:
      scaledWidth <= viewport.width
        ? (viewport.width - scaledWidth) / 2
        : Math.max(viewport.width - scaledWidth, Math.min(0, targetX)),
    y:
      scaledHeight <= viewport.height
        ? (viewport.height - scaledHeight) / 2
        : Math.max(viewport.height - scaledHeight, Math.min(0, targetY)),
  };
}
