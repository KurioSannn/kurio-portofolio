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

export const DISK_VERTEX_SHADER = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const DISK_FRAGMENT_SHADER = /* glsl */ `
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  ${JOVIAN_CLOUDS_GLSL}
  ${GAUSSIAN_GLSL}
  ${BLEND_THEME_GLSL}
  uniform float uTime;
  uniform vec3 uThemeWeights;
  uniform float uBurst;
  uniform float uBurstPhase;
  varying vec3 vPos;

  void main() {
    float r = length(vPos.xy);
    const float innerR = ${DISK_INNER_RADIUS.toFixed(3)};
    const float dayR = ${DAY_DISK_RADIUS.toFixed(2)};
    const float kosmikR = ${KOSMIK_DISK_RADIUS.toFixed(2)};
    if (r < innerR) discard;

    bool useSolar = uThemeWeights.x > 0.002 && r < ${SOLAR_DISK_VISIBLE_RADIUS.toFixed(5)};
    bool useBlue = uThemeWeights.y > 0.002 && r < dayR;
    bool useKosmik = uThemeWeights.z > 0.002 && r < ${KOSMIK_DISK_VISIBLE_RADIUS.toFixed(5)};
    if (!useSolar && !useBlue && !useKosmik) discard;

    float normR = clamp((r - innerR) / (kosmikR - innerR), 0.0, 1.0);
    float lightNormR = clamp((r - innerR) / (dayR - innerR), 0.0, 1.0);
    float angle = atan(vPos.y, vPos.x);

    float lightFade = 0.0;
    vec3 lightCol = vec3(0.0);
    if (useSolar) {
      vec4 cloud = jovianClouds(lightNormR, angle, uTime);
      float innerFade = smoothstep(0.0, 0.025, lightNormR);
      float outerFade = (1.0 - smoothstep(0.12, 0.87, lightNormR)) * (1.0 - smoothstep(0.70, 1.0, lightNormR));
      float lightSide = 0.81 + 0.27 * cos(angle + 0.46);
      float hotRim = exp(-lightNormR * 16.0) * (0.58 + uBurst * 0.7);
      float shock = uBurst > 0.002 ? gaussian((lightNormR - uBurstPhase * 0.92) * 22.0) * uBurst * 1.75 : 0.0;
      float threadPhase = lightNormR * 172.0 + sin(angle * 3.0 + lightNormR * 8.0) * 1.4 - uTime * 1.1;
      float threads = 1.0 - smoothstep(0.10, 0.10 + max(fwidth(threadPhase), 0.08), abs(sin(threadPhase)));
      lightFade = clamp((cloud.a * 1.15 + hotRim + shock + threads * 0.24) * lightSide * innerFade * outerFade, 0.0, 0.98);
      lightCol = mix(cloud.rgb, SOLAR_YELLOW, clamp(hotRim * 0.75, 0.0, 0.8));
      lightCol = mix(lightCol, SOLAR_WHITE, threads * 0.70);
      lightCol = mix(lightCol, SOLAR_WHITE, clamp(shock * 0.6, 0.0, 0.9));
    }

    float blueFade = 0.0;
    vec3 blueCol = vec3(0.0);
    float kosmikAlpha = 0.0;
    vec3 kosmikCol = vec3(0.0);
    if (useBlue || useKosmik) {
      float theta = angle + normR * 4.2 - uTime * (0.39 - normR * 0.18);
      float flow = sin(theta * 3.0 + normR * 8.0);
      float eddy = cos(theta * 5.0 - normR * 13.0 + flow * 1.15);
      float wisps = 0.5 + 0.5 * flow * eddy;

      if (useBlue) {
        float filament = 0.5 + 0.5 * sin(lightNormR * 142.0 - uTime * 1.48 + flow * 2.4);
        float band = 0.5 + 0.5 * cos(lightNormR * 66.0 + uTime * 0.88 + eddy * 2.8);
        float sharpFilamentsB = filament * filament;
        float trackMaskB = clamp(sharpFilamentsB * 0.67 + band * band * 0.40 + wisps * 0.25, 0.0, 1.32);
        float innerBlueFade = smoothstep(0.0, 0.020, lightNormR);
        float outerBlueFade = (1.0 - smoothstep(0.15, 1.0, lightNormR)) * (1.0 - smoothstep(0.80, 1.0, lightNormR));

        float dopplerBlue = 0.60 + 0.60 * smoothstep(-0.85, 0.92, cos(angle + 0.46));
        float innerNeckBlue = exp(-lightNormR * 14.8) * (1.46 + uBurst * 0.86);
        float crispShockBlue = uBurst > 0.002 ? gaussian((lightNormR - uBurstPhase * 0.95) * 26.0) * uBurst * 2.08 : 0.0;

        float blueIntensity = (0.12 + trackMaskB * 0.90 + innerNeckBlue + crispShockBlue) * dopplerBlue * innerBlueFade * outerBlueFade;
        blueFade = clamp(blueIntensity * 1.27, 0.0, 0.98);

        float heatBlue = clamp(sharpFilamentsB * 0.65 + wisps * 0.40 + innerNeckBlue * 0.52, 0.0, 1.0);
        vec3 diskBlue = mix(AZURE_COBALT, AZURE_ROYAL, smoothstep(0.20, 0.64, trackMaskB));
        blueCol = mix(diskBlue, AZURE_ELECTRIC, smoothstep(0.33, 0.75, heatBlue) * 0.72);
        blueCol = mix(blueCol, AZURE_SKY, smoothstep(0.42, 0.81, heatBlue) * 0.84);
        float frost = smoothstep(0.38, 0.91, sharpFilamentsB * 0.63 + wisps * 0.38 + innerNeckBlue * 0.35);
        vec3 iceWhite = mix(AZURE_WHITE, vec3(1.0), smoothstep(0.60, 1.0, frost));
        blueCol = mix(blueCol, iceWhite, clamp(frost * 0.89 + crispShockBlue * 0.72, 0.0, 0.99));
      }

      if (useKosmik) {
        float ringBands = 0.46 + 0.54 * sin(normR * 72.0 - uTime * 1.25 + flow * 2.30);
        float hairlines = 0.52 + 0.48 * sin(normR * 128.0 + uTime * 0.72 + eddy * 2.1);
        float swirl = mix(ringBands, wisps, 0.38) * mix(1.0, hairlines, 0.52);

        float innerFade = smoothstep(0.0, 0.025, normR);
        float edge = 1.0 - smoothstep(0.05, 0.95, normR);
        float outerFade = edge * edge * (1.0 - smoothstep(0.82, 1.0, normR));
        float doppler = 0.84 + 0.24 * cos(angle + 0.42);
        float photonPeak = exp(-normR * 15.5) * (1.38 + uBurst * 0.72);
        float midRidge = gaussian((normR - 0.16) * 9.0) * 0.42;
        float shockWave = uBurst > 0.002 ? gaussian((normR - uBurstPhase * 1.05) * 18.0) * uBurst * 1.65 : 0.0;
        float kosmikIntensity = (swirl * 0.78 + photonPeak + midRidge + shockWave) * doppler * innerFade * outerFade;
        kosmikAlpha = clamp(kosmikIntensity * 0.97, 0.0, 0.98);

        vec3 kosmikCore = vec3(0.99, 0.996, 1.0);
        vec3 kosmikIce = vec3(0.52, 0.84, 0.99);
        vec3 kosmikMid = vec3(0.78, 0.90, 1.0);
        vec3 kosmikOuter = vec3(0.16, 0.36, 0.76);
        kosmikCol = mix(kosmikCore, kosmikMid, smoothstep(0.0, 0.28, normR));
        kosmikCol = mix(kosmikCol, kosmikIce, smoothstep(0.16, 0.54, normR) * 0.64);
        kosmikCol = mix(kosmikCol, kosmikOuter, smoothstep(0.52, 0.96, normR));
        kosmikCol = mix(kosmikCol, vec3(1.0), clamp(hairlines * wisps * 0.38 + shockWave * 0.60, 0.0, 0.84));
      }
    }

    vec4 blended = blendThreeThemes(lightCol, lightFade, blueCol, blueFade, kosmikCol, kosmikAlpha, uThemeWeights);
    if (blended.a < 0.005) discard;
    gl_FragColor = blended;
  }
`;

