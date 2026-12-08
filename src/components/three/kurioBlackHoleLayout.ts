import { HORIZON_RADIUS } from "./kurioBlackHoleModel";

export const HOME_CAMERA_FOV = 38;

export interface BlackHoleLayout {
  centerX: number;
  centerY: number;
  targetUnitPx: number;
  horizonRadius: number;
  cameraZ: number;
  rxInner: number;
  ryInner: number;
  rxOuter: number;
  ryOuter: number;
}

export function computeBlackHoleLayout(w: number, h: number): BlackHoleLayout {
  const compact = w < 768;
  const tablet = w < 1120;
  const top = Math.min(92, h * 0.16);
  const bottom = h - Math.min(h * 0.49, 375);
  const orbitHeight = Math.max(38, (bottom - top) * 0.5);
  const centerX = w * (compact ? 0.5 : tablet ? 0.57 : 0.625);
  const centerY = compact ? top + orbitHeight : Math.max(h * 0.39, 170);
  const targetUnitPx = compact
    ? Math.min(w * 0.226, h * 0.117, orbitHeight * 0.97)
    : Math.min(w * (tablet ? 0.146 : 0.125), h * 0.186);
  const cameraZ = h / (2 * targetUnitPx * Math.tan(Math.PI * HOME_CAMERA_FOV / 360));
  const horizonRadius = (HORIZON_RADIUS * targetUnitPx) / Math.sqrt(1 - (HORIZON_RADIUS / cameraZ) ** 2);
  const maxRx = Math.min(centerX, w - centerX) - 24;
  const rxOuter = Math.min(maxRx, targetUnitPx * (compact ? 2.16 : 2.65));
  const ryOuter = compact
    ? Math.min(orbitHeight - 10, targetUnitPx * 1.57)
    : Math.min(centerY - 72, targetUnitPx * 1.51);

  return {
    centerX,
    centerY,
    targetUnitPx,
    horizonRadius,
    cameraZ,
    rxInner: rxOuter * 0.70,
    ryInner: ryOuter * 0.65,
    rxOuter,
    ryOuter,
  };
}

