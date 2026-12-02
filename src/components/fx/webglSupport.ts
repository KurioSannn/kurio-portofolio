"use client";

let supported: boolean | undefined;
/** Cache the capability probe so React snapshots never allocate extra contexts. */
export function getWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  if (supported !== undefined) return supported;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
    supported = Boolean(gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch { supported = false; }
  return supported;
}
