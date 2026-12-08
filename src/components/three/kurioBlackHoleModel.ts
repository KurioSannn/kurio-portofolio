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

export const SOLAR_PALETTE = /* glsl */ `
  const vec3 SOLAR_WHITE = vec3(255.0, 251.0, 235.0) / 255.0;
  const vec3 SOLAR_YELLOW = vec3(253.0, 230.0, 138.0) / 255.0;
  const vec3 SOLAR_GOLD = vec3(245.0, 158.0, 11.0) / 255.0;
  const vec3 SOLAR_ORANGE = vec3(234.0, 88.0, 12.0) / 255.0;
  const vec3 SOLAR_BRONZE = vec3(124.0, 45.0, 18.0) / 255.0;
`;

export const AZURE_PALETTE = /* glsl */ `
  const vec3 AZURE_WHITE = vec3(239.0, 246.0, 255.0) / 255.0;
  const vec3 AZURE_SKY = vec3(125.0, 211.0, 252.0) / 255.0;
  const vec3 AZURE_ELECTRIC = vec3(0.0, 176.0, 255.0) / 255.0;
  const vec3 AZURE_ROYAL = vec3(66.0, 133.0, 244.0) / 255.0;
  const vec3 AZURE_COBALT = vec3(26.0, 115.0, 232.0) / 255.0;
  const vec3 AZURE_ABYSS = vec3(15.0, 23.0, 42.0) / 255.0;
`;

export const JOVIAN_CLOUDS_GLSL = /* glsl */ `
  const vec3 JOVIAN_CREAM = vec3(254.0, 243.0, 199.0) / 255.0;
  const vec3 JOVIAN_AMBER = vec3(217.0, 119.0, 6.0) / 255.0;
  const vec3 JOVIAN_SIENNA = vec3(154.0, 52.0, 18.0) / 255.0;

  vec4 jovianClouds(float radius, float angle, float time) {
    float drift = 0.13 + 0.34 * (1.0 - radius) * (1.0 - radius);
    float flow = angle - time * drift;
    float broad = 0.5 + 0.5 * sin(flow * 3.0 + radius * 11.0);
    float strands = 0.5 + 0.5 * sin(flow * 2.0 + radius * 34.0 + broad * 4.8);
    float shade = mix(broad, strands, 0.47);
    vec3 cloud = mix(SOLAR_BRONZE, JOVIAN_SIENNA, smoothstep(0.10, 0.36, shade));
    cloud = mix(cloud, JOVIAN_AMBER, smoothstep(0.26, 0.51, shade));
    cloud = mix(cloud, SOLAR_GOLD, smoothstep(0.43, 0.70, shade));
    cloud = mix(cloud, JOVIAN_CREAM, smoothstep(0.54, 0.84, shade));
    float density = smoothstep(0.19, 0.84, shade) * (0.53 + 0.47 * broad);
    return vec4(cloud, density);
  }
`;

export const GAUSSIAN_GLSL = /* glsl */ `
  float gaussian(float distanceFromPeak) {
    return exp(-distanceFromPeak * distanceFromPeak);
  }
`;

export const BLEND_THEME_GLSL = /* glsl */ `
  vec4 blendThreeThemes(
    vec3 solarCol,
    float solarAlpha,
    vec3 blueCol,
    float blueAlpha,
    vec3 kosmikCol,
    float kosmikAlpha,
    vec3 weights
  ) {
    float finalAlpha = solarAlpha * weights.x + blueAlpha * weights.y + kosmikAlpha * weights.z;
    if (finalAlpha < 0.004) return vec4(0.0);
    vec3 premul = solarCol * (solarAlpha * weights.x)
                + blueCol * (blueAlpha * weights.y)
                + kosmikCol * (kosmikAlpha * weights.z);
    return vec4(premul / finalAlpha, finalAlpha);
  }
`;

