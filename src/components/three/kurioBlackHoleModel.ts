export const HORIZON_RADIUS = 0.916;
export const DISK_INNER_RADIUS = 0.935;
export const DAY_DISK_RADIUS = 4.42;
export const KOSMIK_DISK_RADIUS = 5.55;
export const SOLAR_DISK_VISIBLE_RADIUS = DISK_INNER_RADIUS + (DAY_DISK_RADIUS - DISK_INNER_RADIUS) * 0.87;
export const KOSMIK_DISK_VISIBLE_RADIUS = DISK_INNER_RADIUS + (KOSMIK_DISK_RADIUS - DISK_INNER_RADIUS) * 0.95;
export const HALO_INNER_RADIUS = 0.914;
export const DAY_HALO_RADIUS = 2.39;
export const KOSMIK_HALO_RADIUS = 3.36;
export const MONOGRAM_SCALE = 0.272;

export function withThemeReveal(fragmentShader: string) {
  return `uniform float uThemeReveal;\n${fragmentShader.replace("void main()", "void renderThemeEffect()")}\nvoid main() { renderThemeEffect(); gl_FragColor.a *= uThemeReveal; }`;
}

/** Deterministic pseudo-random helper in [0, 1) so particle buffers are pure. */
export function deterministicUnit(index: number, channel: number): number {
  const x = Math.sin((index + 1) * 12.9898 + channel * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

