import * as THREE from "three";
import type { ThemeMode } from "@/types/scene";
import { createKurioKExtrudeGeometry } from "./kurioKShape";

export const HORIZON_RADIUS = 0.916;
const DISK_INNER_RADIUS = 0.935;
const DAY_DISK_RADIUS = 4.42;
const KOSMIK_DISK_RADIUS = 5.55;
const SOLAR_DISK_VISIBLE_RADIUS = DISK_INNER_RADIUS + (DAY_DISK_RADIUS - DISK_INNER_RADIUS) * 0.87;
const KOSMIK_DISK_VISIBLE_RADIUS = DISK_INNER_RADIUS + (KOSMIK_DISK_RADIUS - DISK_INNER_RADIUS) * 0.95;
const HALO_INNER_RADIUS = 0.914;
const DAY_HALO_RADIUS = 2.39;
const KOSMIK_HALO_RADIUS = 3.36;
const MONOGRAM_SCALE = 0.272;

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

const JOVIAN_CLOUDS_GLSL = /* glsl */ `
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

const GAUSSIAN_GLSL = /* glsl */ `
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

const DISK_VERTEX_SHADER = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const DISK_FRAGMENT_SHADER = /* glsl */ `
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

const HALO_VERTEX_SHADER = /* glsl */ `
  varying vec3 vPos;
  void main() {
    vPos = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const HALO_FRAGMENT_SHADER = /* glsl */ `
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  ${JOVIAN_CLOUDS_GLSL}
  ${GAUSSIAN_GLSL}
  ${BLEND_THEME_GLSL}
  uniform float uTime;
  uniform vec3 uThemeWeights;
  uniform float uBurst;
  varying vec3 vPos;

  void main() {
    float r = length(vPos.xy);
    const float dayHaloR = ${DAY_HALO_RADIUS.toFixed(2)};
    if (r < ${HALO_INNER_RADIUS.toFixed(3)}) discard;
    bool useDay = (uThemeWeights.x > 0.002 || uThemeWeights.y > 0.002) && r < dayHaloR;
    bool useKosmik = uThemeWeights.z > 0.002 && r < ${KOSMIK_HALO_RADIUS.toFixed(2)};
    if (!useDay && !useKosmik) discard;

    float angle = atan(vPos.y, vPos.x);
    float doppler = 0.86 + 0.20 * cos(angle + 0.42);
    float eqFlare = 1.0 + 0.86 * exp(-vPos.y * vPos.y * 1.48);
    vec2 lensCoord = vec2(vPos.x / eqFlare, vPos.y * 0.95);
    float lensR = length(lensCoord);
    float lensNorm = clamp((lensR - 0.925) / 1.75, 0.0, 1.0);
    float polarMask = 0.44 + 0.56 * abs(sin(angle));
    float lensTwist = sin(angle * 2.0);
    float arcWave = 0.5 + 0.5 * sin(lensR * 32.0 - uTime * 0.60 + lensTwist * 1.45);
    float dayFalloff = smoothstep(0.98, 1.25, r) * (1.0 - smoothstep(1.42, dayHaloR, r));
    float cloudRadius = clamp((r - 0.98) / (dayHaloR - 0.98), 0.0, 1.0);
    float arcHighlights = smoothstep(0.66, 1.0, arcWave);

    // 1. SOLAR BRANCH: Photon rings and golden gravitational lensing arcs.
    float lightAlpha = 0.0;
    vec3 lightCol = vec3(0.0);
    if (useDay && uThemeWeights.x > 0.002) {
      float lightDoppler = 0.72 + 0.38 * cos(angle + 0.46);
      float obsidianLip = gaussian((r - 0.922) * 66.0) * 0.92;
      float sharpWhitePhoton = gaussian((r - 0.949) * 80.0) * (1.85 + uBurst * 1.15);
      float opticalGoldCorona = gaussian((r - 1.008) * 62.0) * (1.22 + uBurst * 0.68);
      float outerLensRing = gaussian((r - 1.135) * 25.0) * (0.36 + uBurst * 0.42)
                          * (0.85 + 0.15 * cos(angle * 2.0 - uTime * 0.75));

      float softLensLines = 0.64 + 0.36 * arcWave;
      float lightBellArch = (
        gaussian((lensR - 1.08) * 10.5) * 0.95 +
        gaussian((lensR - 1.25) * 6.8) * 0.54
      ) * polarMask * (softLensLines * 0.68 + arcHighlights * 0.17);

      float lightEdgeFade = 1.0 - smoothstep(1.55, 2.38, r);
      float lightTotal = (obsidianLip + sharpWhitePhoton + opticalGoldCorona + outerLensRing + lightBellArch) * lightDoppler * lightEdgeFade;
      vec4 weather = jovianClouds(cloudRadius, angle + lensNorm * 0.64, uTime * 0.72);
      float cloudGlow = dayFalloff * (0.11 + weather.a * 0.72) * (0.84 + 0.16 * cos(angle + 0.7));
      lightAlpha = clamp((lightTotal + cloudGlow) * 0.96, 0.0, 0.98);

      lightCol = mix(SOLAR_ORANGE, SOLAR_GOLD, smoothstep(0.03, 0.30, lensNorm));
      lightCol = mix(lightCol, SOLAR_BRONZE, clamp(obsidianLip * 0.76, 0.0, 0.85));
      lightCol = mix(lightCol, SOLAR_YELLOW, clamp(opticalGoldCorona * 0.86 + lightBellArch * 0.42, 0.0, 0.92));
      lightCol = mix(lightCol, SOLAR_WHITE, clamp(sharpWhitePhoton * 0.84 + outerLensRing * 0.38 + uBurst * 0.38, 0.0, 0.98));
      lightCol = mix(lightCol, weather.rgb, cloudGlow / max(lightTotal + cloudGlow, 0.001));
      float lensThreadPhase = lensR * 112.0 + lensTwist * 1.1 - uTime * 0.52;
      float lensThreads = 1.0 - smoothstep(0.08, 0.08 + max(fwidth(lensThreadPhase), 0.06), abs(sin(lensThreadPhase)));
      lightCol = mix(lightCol, SOLAR_WHITE, lensThreads * clamp(lightBellArch, 0.0, 1.0) * 0.58);
    }

    // 2. LIGHT-BLUE BRANCH: Dual optical white-cobalt photon rings + crisp precision Einstein lensing arcs.
    float blueAlpha = 0.0;
    vec3 blueCol = vec3(0.0);
    if (useDay && uThemeWeights.y > 0.002) {
      float blueDoppler = 0.74 + 0.36 * cos(angle + 0.46);
      float obsidianLipB = gaussian((r - 0.922) * 70.0) * 0.96;
      float sharpWhitePhotonB = gaussian((r - 0.946) * 84.0) * (1.92 + uBurst * 1.15);
      float opticalCobaltCorona = gaussian((r - 1.004) * 66.0) * (1.28 + uBurst * 0.72);
      float outerLensRingB = gaussian((r - 1.132) * 34.0) * (0.64 + uBurst * 0.42)
                           * (0.86 + 0.14 * cos(angle * 2.0 - uTime * 0.75));

      float iceLensWave = 0.5 + 0.5 * sin(lensR * 100.0 - uTime * 1.14 + lensTwist * 0.65);
      float sharpLensLinesB = iceLensWave * iceLensWave;
      float blueBellArch = (
        gaussian((lensR - 1.08) * 11.0) * 0.96 +
        gaussian((lensR - 1.24) * 7.2) * 0.56
      ) * polarMask * (sharpLensLinesB * 0.88 + arcHighlights * 0.28);

      float blueEdgeFade = 1.0 - smoothstep(1.52, 2.34, r);
      float blueTotal = (obsidianLipB + sharpWhitePhotonB + opticalCobaltCorona + outerLensRingB + blueBellArch) * blueDoppler * blueEdgeFade;
      float blueRipple = 0.5 + 0.5 * sin(lensR * 24.0 - uTime * 1.16 + 1.9 * sin(angle * 3.0 + lensR * 3.1));
      float bluePlume = dayFalloff * (0.27 + 0.19 * blueRipple) * (0.86 + 0.14 * cos(angle + 0.58));
      blueAlpha = clamp((blueTotal + bluePlume) * 1.08, 0.0, 0.98);

      blueCol = mix(AZURE_COBALT, AZURE_ROYAL, smoothstep(0.03, 0.30, lensNorm));
      blueCol = mix(blueCol, AZURE_ABYSS, clamp(obsidianLipB * 0.78, 0.0, 0.88));
      blueCol = mix(blueCol, AZURE_ELECTRIC, clamp(opticalCobaltCorona * 0.82 + blueBellArch * 0.65, 0.0, 0.95));
      blueCol = mix(blueCol, AZURE_SKY, clamp(blueBellArch * 0.62 + outerLensRingB * 0.57, 0.0, 0.84));
      float iceGlint = clamp(sharpWhitePhotonB * 0.92 + outerLensRingB * 0.58 + blueBellArch * 0.53 + uBurst * 0.40, 0.0, 0.99);
      blueCol = mix(blueCol, mix(AZURE_WHITE, vec3(1.0), iceGlint), iceGlint);
      vec3 plumeTint = mix(AZURE_SKY, AZURE_ROYAL, smoothstep(0.22, 0.98, cloudRadius));
      plumeTint = mix(plumeTint, AZURE_WHITE, smoothstep(0.38, 0.95, blueRipple) * (1.0 - cloudRadius) * 0.74);
      blueCol = mix(blueCol, plumeTint, bluePlume / max(blueTotal + bluePlume, 0.001));
    }

    // 3. KOSMIK BRANCH: Preserved cosmic white photon collar + luminous ice-cyan lensing arch.
    float kosmikAlpha = 0.0;
    vec3 kosmikCol = vec3(0.0);
    if (useKosmik) {
      float primaryPhoton = gaussian((r - 0.940) * 34.0) * (1.72 + uBurst * 0.95)
                          + gaussian((r - 0.998) * 16.0) * (0.72 + uBurst * 0.48);
      float arcDetail = 0.76 + 0.24 * arcWave;
      float fineLensStriations = 0.66 + 0.34 * sin(lensR * 74.0 - uTime * 0.92 + lensTwist * 0.55);
      float bellArch = (
        gaussian((lensR - 1.11) * 7.2) * 0.62 +
        gaussian((lensR - 1.32) * 4.8) * 0.36
      ) * polarMask * (arcDetail * fineLensStriations + arcHighlights * 0.20);
      float secondaryRing = gaussian((r - 1.16) * 21.0) * (0.44 + uBurst * 0.34)
                          * (0.88 + 0.12 * cos(angle * 2.0 - uTime * 0.65));
      float lensGlow = exp(-lensNorm * 3.2) * (1.0 - smoothstep(0.24, 1.0, lensNorm)) * polarMask * 0.64;
      float quadEdgeFade = 1.0 - smoothstep(1.9, 3.35, r);
      float totalIntensity = (primaryPhoton + secondaryRing + bellArch + lensGlow) * doppler * quadEdgeFade;
      kosmikAlpha = clamp(totalIntensity * 0.96, 0.0, 0.97);

      vec3 kosmikCore = vec3(0.99, 0.996, 1.0);
      vec3 kosmikIce = vec3(0.52, 0.85, 0.99);
      kosmikCol = mix(kosmikCore, kosmikIce, smoothstep(0.0, 0.62, lensNorm));
      kosmikCol = mix(kosmikCol, vec3(0.24, 0.48, 0.92), smoothstep(0.55, 1.0, lensNorm) * 0.48);
    }

    vec4 blended = blendThreeThemes(lightCol, lightAlpha, blueCol, blueAlpha, kosmikCol, kosmikAlpha, uThemeWeights);
    if (blended.a < 0.008) discard;
    gl_FragColor = blended;
  }
`;

const DUST_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  attribute float aCore;
  uniform float uPixelRatio;
  uniform vec3 uThemeWeights;
  varying float vSeed;
  varying float vCore;

  void main() {
    vSeed = aSeed;
    vCore = aCore;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    float chipScale = 1.0 + step(0.84, aSeed) * uThemeWeights.y * 0.24;
    gl_PointSize = clamp(aSize * chipScale * uPixelRatio * (5.6 / max(1.0, -mvPos.z)), 1.6, 8.2);
    gl_Position = projectionMatrix * mvPos;
  }
`;

const DUST_FRAGMENT_SHADER = /* glsl */ `
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  ${BLEND_THEME_GLSL}
  uniform float uTime;
  uniform vec3 uThemeWeights;
  uniform float uBurst;
  varying float vSeed;
  varying float vCore;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv) * 2.0;
    if (d > 1.0) discard;

    // Crisp pinpoint micro-grain particle (zero soft blur puff)
    float core = exp(-d * d * 8.2);
    float isBright = smoothstep(0.48, 0.56, vSeed + vCore * 0.28);
    float twinkle = 0.79 + 0.21 * sin(uTime * (1.3 + vSeed * 3.8) + vSeed * 64.0);

    vec3 lightDarkMote = mix(SOLAR_BRONZE, SOLAR_GOLD, clamp(vSeed * 2.0, 0.0, 1.0));
    vec3 lightBrightSpark = mix(SOLAR_GOLD, SOLAR_WHITE, smoothstep(0.45, 0.96, vCore * 0.6 + vSeed * 0.5));
    vec3 lightCol = mix(lightDarkMote, lightBrightSpark, isBright);
    float edgeFade = mix(0.40, 1.0, smoothstep(0.0, 0.48, vCore));
    float lightAlpha = core * mix(0.62, 0.88, isBright) * twinkle * edgeFade * (1.0 + uBurst * 0.5);

    const vec3 ICE_CRYSTAL = vec3(224.0, 242.0, 254.0) / 255.0;
    float iceShape = core;
    if (uThemeWeights.y > 0.002 && vSeed > 0.84) {
      float spin = uTime * 0.68 + vSeed * 17.0;
      vec2 axis = vec2(cos(spin), sin(spin));
      vec2 chip = abs(vec2(dot(uv, axis), dot(uv, vec2(-axis.y, axis.x)))) * 2.0;
      float facet = max(chip.x + chip.y * 0.56, chip.y * 1.35);
      iceShape = max(core * 0.66, (1.0 - smoothstep(0.30, 0.64, facet)) * 0.91);
    }
    vec3 blueCol = mix(ICE_CRYSTAL, vec3(1.0), 0.24 + 0.76 * isBright);
    float blueAlpha = iceShape * mix(0.84, 1.0, isBright) * twinkle * edgeFade * (1.0 + uBurst * 0.5);

    vec3 kosmikCol = mix(vec3(0.70, 0.90, 1.0), vec3(1.0, 1.0, 1.0), vSeed);
    float kosmikAlpha = core * 0.80 * (1.0 + uBurst * 0.45);

    vec4 blended = blendThreeThemes(lightCol, lightAlpha, blueCol, blueAlpha, kosmikCol, kosmikAlpha, uThemeWeights);
    if (blended.a < 0.004) discard;
    gl_FragColor = vec4(blended.rgb, clamp(blended.a, 0.0, 0.98));
  }
`;

const FRACTURE_SHADER = /* glsl */ `
  uniform float uFracture;
  uniform float uCrackGrowth;
  varying vec2 vCrackCoord;

  float iceFracture(vec2 p) {
    p -= vec2(0.13, -0.07);
    float radius = length(p);
    float angle = atan(p.y, p.x);
    float jag = sin(radius * 33.0 + angle * 2.0) * 0.12 + sin(radius * 69.0) * 0.035;
    float spoke = abs(sin(angle * 3.5 + jag)) * max(radius, 0.03);
    float split = abs(sin(angle * 6.5 - radius * 4.0 + jag * 1.7)) * max(radius, 0.03);
    float line = 1.0 - smoothstep(0.002, 0.008, spoke);
    float branch = (1.0 - smoothstep(0.001, 0.0045, split)) * smoothstep(0.22, 0.40, radius) * 0.7;
    float reveal = 1.0 - smoothstep(uCrackGrowth * 1.6 - 0.10, uCrackGrowth * 1.6, radius);
    return max(line, branch) * reveal;
  }

  vec3 fracturedGlass(vec3 color) {
    if (uFracture <= 0.001) return color;
    float darkEdge = iceFracture(vCrackCoord + vec2(0.008, -0.006));
    float brightEdge = iceFracture(vCrackCoord);
    color = mix(color, color * 0.24, darkEdge * uFracture * 0.8);
    return mix(color, vec3(0.80, 0.97, 1.0), brightEdge * uFracture);
  }
`;

const HORIZON_VERTEX_SHADER = /* glsl */ `
  varying vec2 vCrackCoord;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vCrackCoord = position.xy;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalMatrix * normal;
    vViewDir = -mvPos.xyz;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const HORIZON_FRAGMENT_SHADER = /* glsl */ `
  ${FRACTURE_SHADER}
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  uniform vec3 uThemeWeights;
  uniform float uBurst;
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vec3 normal = normalize(vNormal);
    float facing = clamp(dot(normal, normalize(vViewDir)), 0.0, 1.0);
    float radius = sqrt(1.0 - facing * facing);
    float falloff = smoothstep(0.0, 0.95, radius);
    vec3 warmCenter = vec3(28.0, 13.0, 4.0) / 255.0;
    vec3 warmEdge = vec3(67.0, 32.0, 10.0) / 255.0;
    vec3 blueCenter = vec3(6.0, 24.0, 59.0) / 255.0;
    vec3 blueEdge = vec3(16.0, 57.0, 130.0) / 255.0;
    vec3 warm = mix(warmCenter, warmEdge, falloff);
    vec3 blue = mix(blueCenter, blueEdge, falloff);
    float highlightSide = smoothstep(-0.54, 0.75, dot(normal, vec3(-0.52, 0.68, 0.34)));
    float shoulder = smoothstep(0.27, 0.92, radius);
    float rim = smoothstep(0.89, 1.0, radius);
    vec3 warmTint = mix(SOLAR_ORANGE, SOLAR_WHITE, rim * (0.60 + highlightSide * 0.34));
    vec3 blueTint = mix(AZURE_ROYAL, AZURE_SKY, shoulder * 0.52 + rim * 0.42);
    warm = mix(warm, warmTint, shoulder * (0.12 + highlightSide * 0.20) + rim * (0.30 + uBurst * 0.20));
    blue = mix(blue, blueTint, shoulder * (0.23 + highlightSide * 0.17) + rim * (0.21 + uBurst * 0.23));

    gl_FragColor = vec4(fracturedGlass(warm * uThemeWeights.x + blue * uThemeWeights.y), 1.0);
  }
`;

const K_AURA_VERTEX_SHADER = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const K_AURA_FRAGMENT_SHADER = /* glsl */ `
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  uniform vec3 uThemeWeights;
  uniform float uBurst;
  varying vec2 vUv;
  void main() {
    float d = length(vUv - vec2(0.5)) * 2.0;
    float glow = exp(-d * d * 4.8) * (1.0 - smoothstep(0.35, 1.0, d));
    if (glow < 0.01) discard;
    vec3 lightCol = mix(SOLAR_ORANGE, SOLAR_YELLOW, glow);
    vec3 blueCol = mix(AZURE_SKY, AZURE_WHITE, glow);
    vec3 kosmikCol = vec3(0.45, 0.86, 1.0);
    vec3 col = lightCol * uThemeWeights.x + blueCol * uThemeWeights.y + kosmikCol * uThemeWeights.z;
    float baseStrength = 0.34 * uThemeWeights.x + 0.22 * uThemeWeights.y + 0.42 * uThemeWeights.z;
    gl_FragColor = vec4(col, clamp(glow * (baseStrength + uBurst * 0.56), 0.0, 0.96));
  }
`;

const K_VERTEX_SHADER = /* glsl */ `
  varying vec2 vCrackCoord;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying float vGradCoord;
  varying float vFaceWeight;
  void main() {
    vCrackCoord = position.xy;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);
    vGradCoord = clamp((position.y * 1.22 + position.x * 0.74) + 0.5, 0.0, 1.0);
    vFaceWeight = smoothstep(0.12, 0.88, abs(normal.z));
    gl_Position = projectionMatrix * mvPos;
  }
`;

const K_FRAGMENT_SHADER = /* glsl */ `
  ${FRACTURE_SHADER}
  ${SOLAR_PALETTE}
  ${AZURE_PALETTE}
  uniform vec3 uThemeWeights;
  uniform float uBurst;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying float vGradCoord;
  varying float vFaceWeight;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 v = normalize(vViewDir);
    float ndotv = clamp(abs(dot(n, v)), 0.0, 1.0);
    float fresnel = pow(1.0 - ndotv, 1.65);

    vec3 keyDir = normalize(vec3(0.54, 0.74, 0.66));
    vec3 fillDir = normalize(vec3(-0.68, -0.42, 0.46));
    float keyDiff = smoothstep(-0.15, 0.95, dot(n, keyDir));
    float fillDiff = smoothstep(-0.1, 0.95, dot(n, fillDir));
    float keySpec = pow(max(dot(reflect(-keyDir, n), v), 0.0), 34.0);
    float rimSpec = pow(max(dot(reflect(-fillDir, n), v), 0.0), 18.0);

    vec3 lightDeep = mix(SOLAR_BRONZE, SOLAR_ORANGE, 0.42);
    vec3 lightMid = SOLAR_GOLD;
    vec3 lightTop = SOLAR_WHITE;
    vec3 lightGrad = mix(lightDeep, lightMid, smoothstep(0.04, 0.52, vGradCoord));
    lightGrad = mix(lightGrad, lightTop, smoothstep(0.48, 0.96, vGradCoord));

    // Kosmik: #0284C7 -> #7DD3FC -> #FFFFFF
    vec3 kosmikDeep = vec3(0.008, 0.518, 0.780);
    vec3 kosmikMid = vec3(0.490, 0.827, 0.988);
    vec3 kosmikTop = vec3(1.000, 1.000, 1.000);
    vec3 kosmikGrad = mix(kosmikDeep, kosmikMid, smoothstep(0.05, 0.54, vGradCoord));
    kosmikGrad = mix(kosmikGrad, kosmikTop, smoothstep(0.48, 0.96, vGradCoord));

    float faceLight = 0.62 + keyDiff * 0.54 + fillDiff * 0.24;
    float specular = keySpec * 0.72 + rimSpec * 0.30;
    float burstLight = uBurst * (0.52 + fresnel * 0.85);
    vec3 lightColor = lightGrad * faceLight + SOLAR_YELLOW * (fresnel * 0.88 + specular) + SOLAR_WHITE * burstLight;

    vec3 cobalt = vec3(29.0, 78.0, 216.0) / 255.0;
    vec3 brightBlue = vec3(37.0, 99.0, 235.0) / 255.0;
    vec3 electricBlue = vec3(14.0, 165.0, 233.0) / 255.0;
    vec3 skyCyan = vec3(56.0, 189.0, 248.0) / 255.0;
    vec3 iceBlue = vec3(92.0, 193.0, 248.0) / 255.0;
    vec3 blueFace = mix(cobalt, brightBlue, smoothstep(0.04, 0.33, vGradCoord));
    blueFace = mix(blueFace, electricBlue, smoothstep(0.27, 0.61, vGradCoord));
    blueFace = mix(blueFace, skyCyan, smoothstep(0.51, 0.79, vGradCoord));
    blueFace = mix(blueFace, iceBlue, smoothstep(0.74, 1.0, vGradCoord) * 0.68);

    vec3 bevelLow = vec3(30.0, 64.0, 175.0) / 255.0;
    vec3 bevelHigh = vec3(2.0, 132.0, 199.0) / 255.0;
    vec3 blueBevel = mix(bevelLow, bevelHigh, smoothstep(0.05, 0.92, vGradCoord));
    vec3 blueColor = mix(blueBevel, blueFace, vFaceWeight) * (0.89 + keyDiff * 0.17 + fillDiff * 0.07);
    float iceGlint = clamp(specular * 0.42 + fresnel * (0.10 + vGradCoord * 0.08) + burstLight * 0.22, 0.0, 0.48);
    blueColor = mix(blueColor, AZURE_WHITE, iceGlint);

    vec3 kosmikColor = kosmikGrad * faceLight + vec3(0.92, 0.98, 1.0) * (fresnel * 0.72 + specular)
                     + vec3(0.82, 0.97, 1.0) * burstLight;
    gl_FragColor = vec4(fracturedGlass(lightColor * uThemeWeights.x + blueColor * uThemeWeights.y + kosmikColor * uThemeWeights.z), 1.0);
  }
`;

function createContourLoop(radius: number, segments: number, colorHex: number, opacity: number): THREE.LineLoop {
  const pts: number[] = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    pts.push(Math.cos(a) * radius, Math.sin(a) * radius, 0);
  }
  const geom = new THREE.BufferGeometry();
  geom.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
  const mat = new THREE.LineBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity,
    depthWrite: false,
    toneMapped: false,
  });
  return new THREE.LineLoop(geom, mat);
}

/**
 * Builds unbroken spherical geodesic triangle lines hugging the outer sphere shell
 * so triangle edges follow great-circle arcs and never sink inside the #000000 horizon sphere.
 */
function createGeodesicWireframe(
  radius: number,
  detail: number,
  subSegments: number,
  colorHex: number,
  opacity: number
): THREE.LineSegments {
  const baseGeom = new THREE.IcosahedronGeometry(1, detail);
  const posAttr = baseGeom.getAttribute("position");
  const uniqueEdges = new Map<string, [THREE.Vector3, THREE.Vector3]>();

  const vKey = (v: THREE.Vector3) =>
    `${Math.round(v.x * 10000)},${Math.round(v.y * 10000)},${Math.round(v.z * 10000)}`;

  const registerEdge = (a: THREE.Vector3, b: THREE.Vector3) => {
    const ka = vKey(a);
    const kb = vKey(b);
    const key = ka < kb ? `${ka}|${kb}` : `${kb}|${ka}`;
    if (!uniqueEdges.has(key)) {
      uniqueEdges.set(key, [a.clone().normalize(), b.clone().normalize()]);
    }
  };

  for (let i = 0; i < posAttr.count; i += 3) {
    const a = new THREE.Vector3().fromBufferAttribute(posAttr, i);
    const b = new THREE.Vector3().fromBufferAttribute(posAttr, i + 1);
    const c = new THREE.Vector3().fromBufferAttribute(posAttr, i + 2);
    registerEdge(a, b);
    registerEdge(b, c);
    registerEdge(c, a);
  }
  baseGeom.dispose();

  const linePositions: number[] = [];
  const p0 = new THREE.Vector3();
  const p1 = new THREE.Vector3();

  uniqueEdges.forEach(([start, end]) => {
    for (let s = 0; s < subSegments; s++) {
      const t0 = s / subSegments;
      const t1 = (s + 1) / subSegments;
      p0.lerpVectors(start, end, t0).normalize().multiplyScalar(radius);
      p1.lerpVectors(start, end, t1).normalize().multiplyScalar(radius);
      linePositions.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
    }
  });

  const lineGeom = new THREE.BufferGeometry();
  lineGeom.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
  const lineMat = new THREE.LineBasicMaterial({
    color: colorHex,
    transparent: true,
    opacity,
    depthWrite: false,
    toneMapped: false,
  });
  return new THREE.LineSegments(lineGeom, lineMat);
}

export function resolveThemeWeights(theme: ThemeMode, target: THREE.Vector3): THREE.Vector3 {
  if (theme === "kosmik") return target.set(0, 0, 1);
  if (theme === "light-blue") return target.set(0, 1, 0);
  return target.set(1, 0, 0);
}

export function createKurioBlackHoleModel(initialWeights: THREE.Vector3, pixelRatio: number) {
  const stageGroup = new THREE.Group();

  // 1. Multi-layer Gargantua gravitational lensing halo, bell arch & photon rings
  const dayHaloGeom = new THREE.RingGeometry(HALO_INNER_RADIUS - 0.004, DAY_HALO_RADIUS + 0.01, 64);
  const kosmikHaloGeom = new THREE.RingGeometry(HALO_INNER_RADIUS - 0.004, KOSMIK_HALO_RADIUS + 0.01, 64);
  const haloMat = new THREE.ShaderMaterial({
    vertexShader: HALO_VERTEX_SHADER,
    fragmentShader: HALO_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uThemeWeights: { value: initialWeights.clone() },
      uBurst: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const haloMesh = new THREE.Mesh(dayHaloGeom, haloMat);
  haloMesh.position.set(0, 0, -0.05);
  stageGroup.add(haloMesh);

  // Fine particles trace the upper and lower lensing arcs.
  const lensDustCount = 280;
  const lensDustPos = new Float32Array(lensDustCount * 3);
  const lensDustSizes = new Float32Array(lensDustCount);
  const lensDustSeeds = new Float32Array(lensDustCount);
  const lensDustCore = new Float32Array(lensDustCount);
  for (let i = 0; i < lensDustCount; i++) {
    const ang = deterministicUnit(i, 31) * Math.PI * 2;
    const lensR = 0.99 + Math.pow(deterministicUnit(i, 32), 1.35) * 0.48;
    const cos = Math.cos(ang);
    const sin = Math.sin(ang);
    const eqFlare = 1.0 + 0.72 * Math.pow(Math.abs(cos), 2.2);
    lensDustPos[i * 3] = cos * lensR * eqFlare;
    lensDustPos[i * 3 + 1] = sin * lensR;
    lensDustPos[i * 3 + 2] = -0.02 + (deterministicUnit(i, 33) - 0.5) * 0.05;
    lensDustSizes[i] = 1.8 + deterministicUnit(i, 34) * 3.4;
    lensDustSeeds[i] = deterministicUnit(i, 35);
    lensDustCore[i] = 1.0 - (lensR - 0.99) / 0.48;
  }
  const lensDustGeom = new THREE.BufferGeometry();
  lensDustGeom.setAttribute("position", new THREE.BufferAttribute(lensDustPos, 3));
  lensDustGeom.setAttribute("aSize", new THREE.BufferAttribute(lensDustSizes, 1));
  lensDustGeom.setAttribute("aSeed", new THREE.BufferAttribute(lensDustSeeds, 1));
  lensDustGeom.setAttribute("aCore", new THREE.BufferAttribute(lensDustCore, 1));

  const particleMat = new THREE.ShaderMaterial({
    vertexShader: DUST_VERTEX_SHADER,
    fragmentShader: DUST_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uThemeWeights: { value: initialWeights.clone() },
      uBurst: { value: 0 },
      uPixelRatio: { value: pixelRatio },
    },
    transparent: true,
    depthWrite: false,
  });
  const lensingParticles = new THREE.Points(lensDustGeom, particleMat);
  stageGroup.add(lensingParticles);

  // 2. Wide tilted equatorial accretion disk and orbiting particles
  const diskGroup = new THREE.Group();
  diskGroup.rotation.order = "ZYX";
  diskGroup.rotation.set(-1.26, 0.04, -0.11);
  stageGroup.add(diskGroup);

  const solarDiskGeom = new THREE.RingGeometry(DISK_INNER_RADIUS - 0.004, SOLAR_DISK_VISIBLE_RADIUS + 0.01, 64);
  const blueDiskGeom = new THREE.RingGeometry(DISK_INNER_RADIUS - 0.004, DAY_DISK_RADIUS + 0.01, 64);
  const kosmikDiskGeom = new THREE.RingGeometry(DISK_INNER_RADIUS - 0.004, KOSMIK_DISK_VISIBLE_RADIUS + 0.01, 64);
  const diskMat = new THREE.ShaderMaterial({
    vertexShader: DISK_VERTEX_SHADER,
    fragmentShader: DISK_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uThemeWeights: { value: initialWeights.clone() },
      uBurst: { value: 0 },
      uBurstPhase: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const diskMesh = new THREE.Mesh(solarDiskGeom, diskMat);
  diskGroup.add(diskMesh);

  const count = 1050;
  const positions = new Float32Array(count * 3);
  const dustSizes = new Float32Array(count);
  const dustSeeds = new Float32Array(count);
  const dustCore = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const radialFrac = Math.pow(deterministicUnit(i, 1), 0.92);
    const radius = 1.01 + radialFrac * 3.45;
    const theta = deterministicUnit(i, 2) * Math.PI * 2;
    const verticalSpread = (deterministicUnit(i, 3) - 0.5) * 0.11;
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);
    positions[i * 3] = cos * radius;
    positions[i * 3 + 1] = sin * radius;
    positions[i * 3 + 2] = verticalSpread;
    dustSizes[i] = 1.6 + Math.pow(deterministicUnit(i, 4), 1.4) * 3.8;
    dustSeeds[i] = deterministicUnit(i, 5);
    dustCore[i] = 1.0 - radialFrac;
  }
  const particleGeom = new THREE.BufferGeometry();
  particleGeom.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  particleGeom.setAttribute("aSize", new THREE.BufferAttribute(dustSizes, 1));
  particleGeom.setAttribute("aSeed", new THREE.BufferAttribute(dustSeeds, 1));
  particleGeom.setAttribute("aCore", new THREE.BufferAttribute(dustCore, 1));
  const particles = new THREE.Points(particleGeom, particleMat);
  diskGroup.add(particles);

  // Two crisp inner contour rings hugging the photon collar / accretion throat (zero extra outer orbit rings)
  const innerThroatContour = createContourLoop(1.075, 160, 0xffffff, 0.38);
  diskGroup.add(innerThroatContour);

  const photonCollarContour = createContourLoop(0.946, 160, 0xffffff, 0.48);
  photonCollarContour.position.set(0, 0, 0.024);
  photonCollarContour.rotation.set(0.03, -0.03, 0);
  stageGroup.add(photonCollarContour);

  // 3. Event horizon core behind the white spherical geodesic wireframe
  const sphereGeom = new THREE.SphereGeometry(HORIZON_RADIUS, 64, 64);
  const sphereMat = new THREE.ShaderMaterial({
    vertexShader: HORIZON_VERTEX_SHADER,
    fragmentShader: HORIZON_FRAGMENT_SHADER,
    uniforms: {
      uThemeWeights: { value: initialWeights.clone() },
      uBurst: { value: 0 },
      uFracture: { value: 0 },
      uCrackGrowth: { value: 0 },
    },
    toneMapped: false,
  });
  const sphereMesh = new THREE.Mesh(sphereGeom, sphereMat);
  stageGroup.add(sphereMesh);

  const wireMesh = createGeodesicWireframe(
    0.922,
    2,
    8,
    0xffffff,
    initialWeights.z > .5 ? 0.28 : 0.46
  );
  stageGroup.add(wireMesh);

  // 5. Luminous glass-metallic 3D Kurio "K" monogram floating inside the hollow event horizon
  const kGroup = new THREE.Group();
  // Place the mark on the center viewing ray so dragging the sphere cannot push it over the rim.

  const kAuraGeom = new THREE.PlaneGeometry(0.97, 0.97, 1, 1);
  const kAuraMat = new THREE.ShaderMaterial({
    vertexShader: K_AURA_VERTEX_SHADER,
    fragmentShader: K_AURA_FRAGMENT_SHADER,
    uniforms: {
      uThemeWeights: { value: initialWeights.clone() },
      uBurst: { value: 0 },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
  const kAuraMesh = new THREE.Mesh(kAuraGeom, kAuraMat);
  kAuraMesh.position.set(0, 0, -0.09);
  kGroup.add(kAuraMesh);

  const kGeom = createKurioKExtrudeGeometry();
  kGeom.scale(MONOGRAM_SCALE, MONOGRAM_SCALE, MONOGRAM_SCALE);
  kGeom.computeBoundingBox();
  const markHeight = kGeom.boundingBox?.getSize(new THREE.Vector3()).y ?? 2.564 * MONOGRAM_SCALE;
  const kMat = new THREE.ShaderMaterial({
    vertexShader: K_VERTEX_SHADER,
    fragmentShader: K_FRAGMENT_SHADER,
    uniforms: {
      uThemeWeights: { value: initialWeights.clone() },
      uBurst: { value: 0 },
      uFracture: { value: 0 },
      uCrackGrowth: { value: 0 },
    },
  });
  const kMesh = new THREE.Mesh(kGeom, kMat);
  kGroup.add(kMesh);

  const wireMat = wireMesh.material as THREE.LineBasicMaterial;
  const innerThroatMat = innerThroatContour.material as THREE.LineBasicMaterial;
  const photonCollarMat = photonCollarContour.material as THREE.LineBasicMaterial;
  const effects = [diskMat, haloMat, particleMat, kAuraMat];
  const solids = [sphereMat, kMat];
  for (const material of [...effects, ...solids]) {
    material.uniforms.uThemeReveal = { value: 1 };
    material.fragmentShader = withThemeReveal(material.fragmentShader);
  }
  const throatSolar = new THREE.Color(0xfff3ce);
  const throatBlue = new THREE.Color(0x7dd3fc);
  const throatKosmik = new THREE.Color(0xffffff);
  const collarSolar = new THREE.Color(0xfffbeb);
  const collarBlue = new THREE.Color(0xeff6ff);
  const collarKosmik = new THREE.Color(0xffffff);

  function applyAppearance(weights: THREE.Vector3, effectStrength: number, burst: number, opacity = 1, effectWeights = weights) {
    const effectOpacity = effectStrength * opacity * .78;
    for (const material of effects) {
      material.uniforms.uThemeWeights.value.copy(effectWeights);
      material.uniforms.uThemeReveal.value = effectOpacity;
    }
    for (const material of solids) {
      material.uniforms.uThemeWeights.value.copy(weights);
      material.uniforms.uThemeReveal.value = opacity;
      material.transparent = opacity < .999;
    }

    // Match the drawn geometry to the shader bounds, including fading Kosmik frames.
    const showKosmik = weights.z > 0.002;
    const dayDiskGeom = weights.y > 0.002 ? blueDiskGeom : solarDiskGeom;
    diskMesh.geometry = showKosmik ? kosmikDiskGeom : dayDiskGeom;
    haloMesh.geometry = showKosmik ? kosmikHaloGeom : dayHaloGeom;

    // White geodesic triangles & contour rings
    wireMat.color.setHex(0xffffff);
    wireMat.opacity = effectOpacity * (
      weights.x * 0.46 +
      weights.y * 0.28 +
      weights.z * 0.28 +
      burst * 0.24);

    innerThroatMat.color.setRGB(
      throatSolar.r * weights.x + throatBlue.r * weights.y + throatKosmik.r * weights.z,
      throatSolar.g * weights.x + throatBlue.g * weights.y + throatKosmik.g * weights.z,
      throatSolar.b * weights.x + throatBlue.b * weights.y + throatKosmik.b * weights.z
    );
    innerThroatMat.opacity = effectOpacity * (
      weights.x * 0.46 +
      weights.y * 0.48 +
      weights.z * 0.28 +
      burst * 0.28);

    photonCollarMat.color.setRGB(
      collarSolar.r * weights.x + collarBlue.r * weights.y + collarKosmik.r * weights.z,
      collarSolar.g * weights.x + collarBlue.g * weights.y + collarKosmik.g * weights.z,
      collarSolar.b * weights.x + collarBlue.b * weights.y + collarKosmik.b * weights.z
    );
    photonCollarMat.opacity = effectOpacity * (
      weights.x * 0.56 +
      weights.y * 0.62 +
      weights.z * 0.38 +
      burst * 0.30);
  }

  function dispose() {
    dayHaloGeom.dispose();
    kosmikHaloGeom.dispose();
    haloMat.dispose();
    lensDustGeom.dispose();
    solarDiskGeom.dispose();
    blueDiskGeom.dispose();
    kosmikDiskGeom.dispose();
    diskMat.dispose();
    particleGeom.dispose();
    particleMat.dispose();
    innerThroatContour.geometry.dispose();
    innerThroatMat.dispose();
    photonCollarContour.geometry.dispose();
    photonCollarMat.dispose();
    sphereGeom.dispose();
    sphereMat.dispose();
    wireMesh.geometry.dispose();
    wireMat.dispose();
    kAuraGeom.dispose();
    kAuraMat.dispose();
    kGeom.dispose();
    kMat.dispose();
  }

  return {
    stageGroup, kGroup, markHeight, wireMesh, photonCollarContour, particles, lensingParticles,
    diskMat, haloMat, particleMat, sphereMat, kMat, kAuraMat, applyAppearance, dispose,
  };
}
