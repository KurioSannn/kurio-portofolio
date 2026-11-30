import type { WorldMapId } from "@/stores/useExperienceStore";

export const TILE_PX = 16;
export const PIXEL_SCALE = 3;
export const CELL_PX = TILE_PX * PIXEL_SCALE; // 48px per tile in world coordinates
export const MAP_COLS = 48;
export const MAP_ROWS = 32;

export type TileCoord = readonly [col: number, row: number];

// Named tile coordinates inside public/world/pixel-tileset.png (16x12 grid)
export const T = {
  // Row 0: terrains
  GRASS: [0, 0] as TileCoord,
  GRASS_TUFT: [1, 0] as TileCoord,
  GRASS_FLOWER: [2, 0] as TileCoord,
  COBBLE_PATCH: [3, 0] as TileCoord,
  LAV_GRASS: [4, 0] as TileCoord,
  LAV_TUFT: [5, 0] as TileCoord,
  LAV_FLOWER: [6, 0] as TileCoord,
  LAV_BLOSSOM: [7, 0] as TileCoord,
  STONE_FLOOR: [8, 0] as TileCoord,
  STONE_CRACK: [9, 0] as TileCoord,
  TERRACE_FLOOR: [10, 0] as TileCoord,
  TERRACE_GOLD: [11, 0] as TileCoord,
  SKY_DARK: [12, 0] as TileCoord,
  SKY_STAR1: [13, 0] as TileCoord,
  SKY_STAR2: [14, 0] as TileCoord,
  CLIFF_EDGE: [15, 0] as TileCoord,

  // Row 1: dirt autotile & stone paths
  DIRT_TL: [0, 1] as TileCoord,
  DIRT_T: [1, 1] as TileCoord,
  DIRT_TR: [2, 1] as TileCoord,
  DIRT_L: [3, 1] as TileCoord,
  DIRT_C: [4, 1] as TileCoord,
  DIRT_R: [5, 1] as TileCoord,
  DIRT_BL: [6, 1] as TileCoord,
  DIRT_B: [7, 1] as TileCoord,
  DIRT_BR: [8, 1] as TileCoord,
  STONE_PATH: [13, 1] as TileCoord,
  STONE_PATH2: [14, 1] as TileCoord,
  STONE_STEP: [15, 1] as TileCoord,

  // Row 2: water & bridges
  WATER_A: [0, 2] as TileCoord,
  WATER_B: [1, 2] as TileCoord,
  WATER_L: [2, 2] as TileCoord,
  WATER_R: [3, 2] as TileCoord,
  WATER_T: [4, 2] as TileCoord,
  WATER_B_EDGE: [5, 2] as TileCoord,
  WATER_TL: [6, 2] as TileCoord,
  WATER_TR: [7, 2] as TileCoord,
  WATER_BL: [8, 2] as TileCoord,
  WATER_BR: [9, 2] as TileCoord,
  BRIDGE_H: [10, 2] as TileCoord,
  BRIDGE_V: [11, 2] as TileCoord,
  STONE_BRIDGE_H: [12, 2] as TileCoord,
  WATER_LAV_L: [13, 2] as TileCoord,
  WATER_LAV_R: [14, 2] as TileCoord,
  WATER_LAV_T: [15, 2] as TileCoord,

  // Row 3: meadow trees & props
  PINE: [0, 3] as TileCoord,
  PINE_GOLD: [1, 3] as TileCoord,
  OAK: [2, 3] as TileCoord,
  OAK_GOLD: [3, 3] as TileCoord,
  BUSH: [4, 3] as TileCoord,
  SPROUT: [5, 3] as TileCoord,
  MUSHROOM: [6, 3] as TileCoord,
  SIGNPOST: [7, 3] as TileCoord,
  WELL: [8, 3] as TileCoord,
  LOG: [9, 3] as TileCoord,
  POT: [10, 3] as TileCoord,
  FENCE_TL: [11, 3] as TileCoord,
  FENCE_T: [12, 3] as TileCoord,
  FENCE_TR: [13, 3] as TileCoord,
  FENCE_V: [14, 3] as TileCoord,
  FENCE_H: [15, 3] as TileCoord,

  // Row 4: gallery & workshop props
  WIST_OAK: [0, 4] as TileCoord,
  WIST_PINE: [1, 4] as TileCoord,
  WIST_BUSH: [2, 4] as TileCoord,
  SUNFLOWER: [3, 4] as TileCoord,
  BERRY_BUSH: [4, 4] as TileCoord,
  ROCK: [5, 4] as TileCoord,
  BARREL: [6, 4] as TileCoord,
  BENCH_W_L: [7, 4] as TileCoord,
  BENCH_W_R: [8, 4] as TileCoord,
  BENCH_S_L: [9, 4] as TileCoord,
  BENCH_S_R: [10, 4] as TileCoord,
  CRATE: [11, 4] as TileCoord,
  BOOKSHELF: [12, 4] as TileCoord,
  CHEST: [13, 4] as TileCoord,
  ANVIL: [14, 4] as TileCoord,
  WHEELBARROW: [15, 4] as TileCoord,

  // Row 5: stone ruins, lanterns, campfire, pillars
  WALL_TL: [0, 5] as TileCoord,
  WALL_T: [1, 5] as TileCoord,
  WALL_TR: [2, 5] as TileCoord,
  WALL_MID: [4, 5] as TileCoord,
  WALL_B: [7, 5] as TileCoord,
  FOUNTAIN: [10, 5] as TileCoord,
  LANTERN_GOLD: [12, 5] as TileCoord,
  LANTERN_BLUE: [13, 5] as TileCoord,
  CAMPFIRE: [14, 5] as TileCoord,
  PILLAR: [15, 5] as TileCoord,
} as const;

export interface PixelMapData {
  ground: TileCoord[][];
  decor: (TileCoord | null)[][];
  blocked: boolean[][];
  waterTiles: TileCoord[];
  campfireTiles: TileCoord[];
}

function createGrid<V>(fill: (c: number, r: number) => V): V[][] {
  return Array.from({ length: MAP_ROWS }, (_, r) =>
    Array.from({ length: MAP_COLS }, (__, c) => fill(c, r))
  );
}

function fillRect(
  grid: TileCoord[][],
  c0: number,
  r0: number,
  c1: number,
  r1: number,
  fn: (c: number, r: number) => TileCoord
) {
  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) {
      if (r >= 0 && r < MAP_ROWS && c >= 0 && c < MAP_COLS) {
        grid[r][c] = fn(c, r);
      }
    }
  }
}

function paintDirtRect(grid: TileCoord[][], c0: number, r0: number, c1: number, r1: number) {
  for (let r = r0; r <= r1; r++) {
    for (let c = c0; c <= c1; c++) {
      const top = r === r0;
      const bot = r === r1;
      const left = c === c0;
      const right = c === c1;
      if (top && left) grid[r][c] = T.DIRT_TL;
      else if (top && right) grid[r][c] = T.DIRT_TR;
      else if (bot && left) grid[r][c] = T.DIRT_BL;
      else if (bot && right) grid[r][c] = T.DIRT_BR;
      else if (top) grid[r][c] = T.DIRT_T;
      else if (bot) grid[r][c] = T.DIRT_B;
      else if (left) grid[r][c] = T.DIRT_L;
      else if (right) grid[r][c] = T.DIRT_R;
      else grid[r][c] = T.DIRT_C;
    }
  }
}

function paintDirtStrip(grid: TileCoord[][], c0: number, r0: number, c1: number, r1: number) {
  // Smooth interior dirt fill when intersecting other dirt roads
  fillRect(grid, c0, r0, c1, r1, () => T.DIRT_C);
}

function buildMeadow(): PixelMapData {
  const ground = createGrid((c, r) => {
    const h = (c * 17 + r * 31) % 19;
    if (h === 0) return T.GRASS_FLOWER;
    if (h < 4) return T.GRASS_TUFT;
    if (h === 9 && c > 6 && c < 36 && r > 6 && r < 27) return T.COBBLE_PATCH;
    return T.GRASS;
  });
  const decor = createGrid<TileCoord | null>(() => null);
  const blocked = createGrid<boolean>(() => false);
  const waterTiles: TileCoord[] = [];
  const campfireTiles: TileCoord[] = [];

  const block = (c: number, r: number) => {
    if (r >= 0 && r < MAP_ROWS && c >= 0 && c < MAP_COLS) blocked[r][c] = true;
  };
  const placeProp = (c: number, r: number, tile: TileCoord, isSolid = true) => {
    if (r < 0 || r >= MAP_ROWS || c < 0 || c >= MAP_COLS) return;
    decor[r][c] = tile;
    if (isSolid) blocked[r][c] = true;
  };

  // Dirt road network connecting all landmarks cleanly
  paintDirtRect(ground, 22, 12, 26, 27); // North-South spine from Rumah Kurio to south entry
  paintDirtRect(ground, 8, 14, 38, 16);  // West-East road from Balai Jejak to River Bridge
  paintDirtRect(ground, 42, 14, 44, 16); // East landing after bridge to Gate
  paintDirtRect(ground, 19, 17, 27, 23); // Central Luma Plaza
  // Smooth intersections
  paintDirtStrip(ground, 23, 13, 25, 26);
  paintDirtStrip(ground, 9, 15, 37, 15);
  paintDirtStrip(ground, 20, 18, 26, 22);

  // River on the east (cols 39..41), crossed by wooden bridge at rows 14..16
  for (let r = 0; r < MAP_ROWS; r++) {
    for (let c = 39; c <= 41; c++) {
      if (r >= 14 && r <= 16) {
        ground[r][c] = T.BRIDGE_H;
      } else {
        ground[r][c] = c === 39 ? T.WATER_L : c === 41 ? T.WATER_R : T.WATER_A;
        waterTiles.push([c, r]);
        block(c, r);
      }
    }
  }

  // Lush border forest (outer ring)
  for (let r = 0; r < MAP_ROWS; r++) {
    for (let c = 0; c < MAP_COLS; c++) {
      if (c >= 39 && c <= 41) continue;
      const onBorder = r <= 2 || r >= 29 || c <= 2 || c >= 45;
      if (onBorder) {
        const tree = (c + r) % 3 === 0 ? T.OAK : (c * 3 + r) % 7 === 0 ? T.PINE_GOLD : T.PINE;
        placeProp(c, r, tree, true);
      }
    }
  }
  // Extra tree groves flanking Rumah Kurio & Balai Jejak & south corners
  for (const [c, r, t] of [
    [4, 4, T.OAK], [5, 5, T.PINE], [6, 4, T.OAK_GOLD], [16, 4, T.PINE], [17, 5, T.OAK],
    [31, 4, T.OAK], [33, 5, T.PINE], [36, 4, T.OAK_GOLD], [37, 6, T.PINE],
    [5, 22, T.OAK], [6, 24, T.PINE], [8, 25, T.OAK_GOLD], [34, 24, T.PINE], [36, 22, T.OAK],
    [43, 6, T.OAK], [44, 9, T.PINE], [43, 21, T.OAK_GOLD], [44, 24, T.PINE],
  ] as const) {
    placeProp(c, r, t, true);
  }

  // Cozy village props: fences, well, campfire, benches, lanterns, wildflowers, mushrooms
  for (let c = 13; c <= 17; c++) placeProp(c, 13, c === 13 ? T.FENCE_TL : c === 17 ? T.FENCE_TR : T.FENCE_H, true);
  for (let c = 29; c <= 33; c++) placeProp(c, 13, c === 29 ? T.FENCE_TL : c === 33 ? T.FENCE_TR : T.FENCE_H, true);
  placeProp(30, 19, T.WELL, true);
  placeProp(21, 21, T.CAMPFIRE, true);
  campfireTiles.push([21, 21]);
  placeProp(18, 22, T.LOG, true);
  placeProp(28, 17, T.BENCH_W_L, true);
  placeProp(29, 17, T.BENCH_W_R, true);
  placeProp(22, 13, T.LANTERN_GOLD, true);
  placeProp(26, 13, T.LANTERN_GOLD, true);
  placeProp(38, 13, T.LANTERN_GOLD, true);
  placeProp(38, 17, T.LANTERN_GOLD, true);
  placeProp(19, 25, T.LANTERN_GOLD, true);
  placeProp(27, 25, T.LANTERN_GOLD, true);

  for (const [c, r, t] of [
    [14, 18, T.BUSH], [15, 24, T.SUNFLOWER], [32, 21, T.BERRY_BUSH], [11, 23, T.MUSHROOM],
    [29, 26, T.BUSH], [35, 12, T.ROCK], [15, 8, T.WHEELBARROW], [30, 9, T.POT],
  ] as const) {
    placeProp(c, r, t, true);
  }

  return { ground, decor, blocked, waterTiles, campfireTiles };
}

function buildArchiveValley(): PixelMapData {
  const ground = createGrid((c, r) => {
    const h = (c * 13 + r * 29) % 17;
    if (h === 7 && c > 6 && c < 42 && r > 6 && r < 27) return T.COBBLE_PATCH;
    return h % 2 === 0 ? T.GRASS_TUFT : T.GRASS;
  });
  const decor = createGrid<TileCoord | null>(() => null);
  const blocked = createGrid<boolean>(() => false);
  const waterTiles: TileCoord[] = [];
  const campfireTiles: TileCoord[] = [];

  const placeProp = (c: number, r: number, tile: TileCoord, isSolid = true) => {
    if (r < 0 || r >= MAP_ROWS || c < 0 || c >= MAP_COLS) return;
    decor[r][c] = tile;
    if (isSolid) blocked[r][c] = true;
  };

  // Stone paved courtyard & East-West expedition route
  fillRect(ground, 18, 12, 30, 26, (c, r) => ((c + r) % 4 === 0 ? T.STONE_CRACK : T.STONE_FLOOR));
  fillRect(ground, 6, 18, 42, 21, (c, r) => ((c + r) % 5 === 0 ? T.STONE_PATH2 : T.STONE_PATH));
  fillRect(ground, 22, 12, 26, 27, () => T.STONE_PATH);

  // Outer pine/ruin perimeter
  for (let r = 0; r < MAP_ROWS; r++) {
    for (let c = 0; c < MAP_COLS; c++) {
      if (r <= 2 || r >= 29 || c <= 2 || c >= 45) {
        placeProp(c, r, (c + r) % 4 === 0 ? T.ROCK : (c + r) % 2 === 0 ? T.PINE : T.OAK, true);
      }
    }
  }

  // Archive Courtyard Workshop Props: bookshelves, anvils, chests, crystal fountain, sapphire lanterns
  for (const [c, r, t] of [
    [16, 13, T.BOOKSHELF], [17, 13, T.BOOKSHELF], [31, 13, T.BOOKSHELF], [32, 13, T.BOOKSHELF],
    [17, 15, T.CRATE], [17, 16, T.BARREL], [31, 15, T.ANVIL], [32, 15, T.CHEST],
    [19, 13, T.LANTERN_BLUE], [29, 13, T.LANTERN_BLUE],
    [19, 23, T.LANTERN_BLUE], [29, 23, T.LANTERN_BLUE],
    [10, 17, T.LANTERN_BLUE], [37, 17, T.LANTERN_BLUE],
    [15, 22, T.FOUNTAIN], [33, 22, T.PILLAR], [14, 9, T.PINE_GOLD], [34, 9, T.OAK_GOLD],
    [12, 25, T.OAK], [36, 25, T.PINE], [20, 16, T.BENCH_S_L], [21, 16, T.BENCH_S_R],
  ] as const) {
    placeProp(c, r, t, true);
  }

  return { ground, decor, blocked, waterTiles, campfireTiles };
}

function buildGalleryGarden(): PixelMapData {
  const ground = createGrid((c, r) => {
    const h = (c * 19 + r * 23) % 16;
    if (h === 0) return T.LAV_BLOSSOM;
    if (h === 3) return T.LAV_FLOWER;
    if (h < 7) return T.LAV_TUFT;
    return T.LAV_GRASS;
  });
  const decor = createGrid<TileCoord | null>(() => null);
  const blocked = createGrid<boolean>(() => false);
  const waterTiles: TileCoord[] = [];
  const campfireTiles: TileCoord[] = [];

  const placeProp = (c: number, r: number, tile: TileCoord, isSolid = true) => {
    if (r < 0 || r >= MAP_ROWS || c < 0 || c >= MAP_COLS) return;
    decor[r][c] = tile;
    if (isSolid) blocked[r][c] = true;
  };

  // Stone paths connecting West Gates, Pavilion, South Spawn & East Art Promenade
  fillRect(ground, 19, 12, 29, 27, () => T.TERRACE_FLOOR);
  fillRect(ground, 6, 21, 20, 23, () => T.STONE_PATH);  // To gateToValley (SW)
  fillRect(ground, 7, 12, 20, 14, () => T.STONE_PATH);  // To gateToMessage (NW)
  fillRect(ground, 29, 13, 36, 25, () => T.TERRACE_FLOOR); // East promenade for 3 Art Stands

  // Scenic Lavender Pond on far east (cols 41..44, rows 5..27)
  for (let r = 5; r <= 27; r++) {
    for (let c = 41; c <= 44; c++) {
      ground[r][c] = c === 41 ? T.WATER_LAV_L : c === 44 ? T.WATER_LAV_R : T.WATER_A;
      waterTiles.push([c, r]);
      blocked[r][c] = true;
    }
  }

  // Wisteria trees around perimeter
  for (let r = 0; r < MAP_ROWS; r++) {
    for (let c = 0; c < MAP_COLS; c++) {
      if (r <= 2 || r >= 29 || c <= 2 || c >= 45) {
        placeProp(c, r, (c + r) % 2 === 0 ? T.WIST_OAK : T.WIST_PINE, true);
      }
    }
  }
  for (const [c, r, t] of [
    [14, 7, T.WIST_OAK], [33, 7, T.WIST_OAK], [14, 26, T.WIST_PINE], [33, 27, T.WIST_OAK],
    [16, 16, T.WIST_BUSH], [30, 14, T.WIST_BUSH], [30, 24, T.WIST_BUSH],
    [19, 13, T.LANTERN_GOLD], [29, 13, T.LANTERN_GOLD],
    [34, 15, T.LANTERN_GOLD], [34, 21, T.LANTERN_GOLD],
    [20, 25, T.BENCH_S_L], [21, 25, T.BENCH_S_R],
    [27, 25, T.PILLAR], [19, 25, T.PILLAR],
  ] as const) {
    placeProp(c, r, t, true);
  }

  return { ground, decor, blocked, waterTiles, campfireTiles };
}

function buildMessageHill(): PixelMapData {
  const ground = createGrid((c, r) => {
    if (r <= 2 || c >= 43) {
      const s = (c * 11 + r * 23) % 13;
      return s === 0 ? T.SKY_STAR2 : s < 4 ? T.SKY_STAR1 : T.SKY_DARK;
    }
    if (r === 3) return T.CLIFF_EDGE;
    const h = (c * 7 + r * 17) % 15;
    if (h === 0) return T.LAV_BLOSSOM;
    if (h < 4) return T.LAV_TUFT;
    return T.LAV_GRASS;
  });
  const decor = createGrid<TileCoord | null>(() => null);
  const blocked = createGrid<boolean>(() => false);
  const waterTiles: TileCoord[] = [];
  const campfireTiles: TileCoord[] = [];

  const placeProp = (c: number, r: number, tile: TileCoord, isSolid = true) => {
    if (r < 0 || r >= MAP_ROWS || c < 0 || c >= MAP_COLS) return;
    decor[r][c] = tile;
    if (isSolid) blocked[r][c] = true;
  };

  // Cliff sky void is blocked
  for (let r = 0; r < MAP_ROWS; r++) {
    for (let c = 0; c < MAP_COLS; c++) {
      if (r <= 3 || c >= 43 || r >= 29 || c <= 2) blocked[r][c] = true;
    }
  }

  // Grand stone observatory terrace & walkway
  fillRect(ground, 19, 11, 29, 26, (c) => (c === 19 || c === 29 ? T.TERRACE_GOLD : T.TERRACE_FLOOR));
  fillRect(ground, 6, 20, 20, 22, () => T.STONE_PATH);
  fillRect(ground, 29, 16, 37, 19, () => T.TERRACE_FLOOR);

  // Border trees & celestial overlook lanterns
  for (let r = 4; r <= 28; r++) {
    placeProp(2, r, r % 2 === 0 ? T.WIST_PINE : T.PINE, true);
  }
  for (let c = 3; c <= 42; c++) {
    placeProp(c, 29, c % 2 === 0 ? T.WIST_OAK : T.OAK, true);
  }
  for (const [c, r, t] of [
    [19, 12, T.LANTERN_GOLD], [29, 12, T.LANTERN_GOLD],
    [19, 25, T.LANTERN_GOLD], [29, 25, T.LANTERN_GOLD],
    [37, 15, T.LANTERN_GOLD], [37, 20, T.LANTERN_GOLD],
    [13, 14, T.WIST_OAK], [15, 25, T.WIST_BUSH], [34, 23, T.WIST_OAK],
    [32, 14, T.BENCH_S_L], [33, 14, T.BENCH_S_R],
    [20, 17, T.PILLAR], [28, 17, T.PILLAR],
  ] as const) {
    placeProp(c, r, t, true);
  }

  return { ground, decor, blocked, waterTiles, campfireTiles };
}

export const PIXEL_MAPS: Record<WorldMapId, PixelMapData> = {
  meadow: buildMeadow(),
  archiveValley: buildArchiveValley(),
  galleryGarden: buildGalleryGarden(),
  messageHill: buildMessageHill(),
};
