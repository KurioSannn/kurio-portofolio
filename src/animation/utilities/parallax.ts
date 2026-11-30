import { gsap, isReducedMotionPreferred } from "./gsap";

export interface ParallaxLayerConfig {
  element: HTMLElement | null;
  depthX: number; // Maximum pixel translation offset on X axis
  depthY: number; // Maximum pixel translation offset on Y axis
}

/**
 * Initializes a high-performance 2D mouse parallax system using GSAP quickTo.
 * Supports desktop mouse movement, automatically disables on touch devices
 * and respects prefers-reduced-motion preferences.
 * 
 * @returns Cleanup function to detach all event listeners
 */
export function initMouseParallax(
  container: HTMLElement,
  layers: ParallaxLayerConfig[]
): () => void {
  if (typeof window === "undefined") return () => {};

  // Disable on reduced motion preference or touch devices
  if (isReducedMotionPreferred() || window.matchMedia("(pointer: coarse)").matches) {
    return () => {};
  }

  // Filter valid DOM elements and create GPU-accelerated quickTo setters
  const validLayers = layers.filter(
    (l): l is { element: HTMLElement; depthX: number; depthY: number } => Boolean(l.element)
  );

  const setters = validLayers.map((l) => ({
    x: gsap.quickTo(l.element, "x", { duration: 0.9, ease: "power2.out" }),
    y: gsap.quickTo(l.element, "y", { duration: 0.9, ease: "power2.out" }),
    depthX: l.depthX,
    depthY: l.depthY,
  }));

  const handleMouseMove = (e: MouseEvent) => {
    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    // Normalized coordinates from -1.0 to 1.0 (0.0 is center of container)
    const normX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;

    // Apply clamped offset according to each layer's optical depth factor
    setters.forEach((s) => {
      s.x(normX * s.depthX);
      s.y(normY * s.depthY);
    });
  };

  const handleMouseLeave = () => {
    // Gently reset all layers to original coordinates when mouse leaves
    setters.forEach((s) => {
      s.x(0);
      s.y(0);
    });
  };

  container.addEventListener("mousemove", handleMouseMove, { passive: true });
  container.addEventListener("mouseleave", handleMouseLeave, { passive: true });

  return () => {
    container.removeEventListener("mousemove", handleMouseMove);
    container.removeEventListener("mouseleave", handleMouseLeave);
  };
}
