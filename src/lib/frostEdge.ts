/**
 * Efek kaca es retak di tepi layar untuk tema musim dingin.
 * Overlay fixed + pointer-events none. Yang dianimasikan hanya
 * opacity/transform/stroke-dashoffset (Web Animations API), tanpa canvas/shader.
 *
 * Tahap: frost + blur kaca menjalar dari tepi -> retakan bercabang tergambar
 * pelan -> semuanya mencair perlahan.
 */

const TOTAL_MS = 6200;
const SVG_NS = "http://www.w3.org/2000/svg";

interface Pt {
  x: number;
  y: number;
}

const rand = (min: number, max: number) => min + Math.random() * (max - min);

/** Titik awal retakan di tepi/sudut (koordinat viewBox 0-100). */
function edgeOrigins(): Pt[] {
  const pts: Pt[] = [
    { x: 0, y: 0 },
    { x: 100, y: 0 },
    { x: 0, y: 100 },
    { x: 100, y: 100 },
  ];
  for (let i = 0; i < 4; i++) {
    const t = 12 + i * 25 + rand(-5, 5);
    pts.push({ x: t, y: 0 }, { x: t, y: 100 }, { x: 0, y: t }, { x: 100, y: t });
  }
  return pts;
}

/** Retakan zig-zag dari tepi menuju tengah layar, lengkap dengan cabang. */
function buildCrack(origin: Pt): string {
  const segs: string[] = [`M${origin.x.toFixed(1)} ${origin.y.toFixed(1)}`];
  const target: Pt = { x: 50 + rand(-8, 8), y: 50 + rand(-8, 8) };
  const reach = rand(0.34, 0.62);
  const steps = Math.round(rand(6, 10));
  let cur = origin;

  for (let s = 1; s <= steps; s++) {
    const f = (s / steps) * reach;
    const next: Pt = {
      x: origin.x + (target.x - origin.x) * f + rand(-3.2, 3.2),
      y: origin.y + (target.y - origin.y) * f + rand(-3.2, 3.2),
    };
    segs.push(`L${next.x.toFixed(1)} ${next.y.toFixed(1)}`);

    if (s > 1 && Math.random() < 0.55) {
      const angle = Math.atan2(next.y - cur.y, next.x - cur.x) + rand(-1.2, 1.2);
      const len = rand(3, 9);
      let bx = next.x;
      let by = next.y;
      segs.push(`M${bx.toFixed(1)} ${by.toFixed(1)}`);
      for (let b = 0; b < 2; b++) {
        bx += Math.cos(angle + rand(-0.4, 0.4)) * len;
        by += Math.sin(angle + rand(-0.4, 0.4)) * len;
        segs.push(`L${bx.toFixed(1)} ${by.toFixed(1)}`);
      }
      segs.push(`M${next.x.toFixed(1)} ${next.y.toFixed(1)}`);
    }
    cur = next;
  }
  return segs.join(" ");
}

let activeOverlay: HTMLElement | null = null;

export function clearFrostEdge(): void {
  const overlay = activeOverlay;
  activeOverlay = null;
  overlay?.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
  overlay?.remove();
}

export function triggerFrostEdge(): void {
  if (typeof document === "undefined") return;

  // Ganti efek lama agar overlay tidak menumpuk.
  clearFrostEdge();

  const at = (ms: number) => ms / TOTAL_MS;
  // Hanya tepi layar yang diburamkan (tengah tetap jernih).
  const edgeMask =
    "radial-gradient(ellipse at center, transparent 42%, rgba(0,0,0,0.55) 66%, #000 92%)";

  const overlay = document.createElement("div");
  overlay.setAttribute("aria-hidden", "true");
  Object.assign(overlay.style, {
    position: "fixed",
    inset: "0",
    zIndex: "60",
    pointerEvents: "none",
    opacity: "0",
    willChange: "opacity",
  });

  // Blur kaca buram di tepi.
  const glass = document.createElement("div");
  Object.assign(glass.style, {
    position: "absolute",
    inset: "0",
    willChange: "opacity",
    backdropFilter: "blur(7px) saturate(1.25) brightness(1.08)",
    webkitBackdropFilter: "blur(7px) saturate(1.25) brightness(1.08)",
    maskImage: edgeMask,
    webkitMaskImage: edgeMask,
    background: "rgba(214, 240, 255, 0.10)",
  });
  overlay.appendChild(glass);

  // Lapisan frost: tumbuh pelan dari tepi.
  const frost = document.createElement("div");
  Object.assign(frost.style, {
    position: "absolute",
    inset: "0",
    willChange: "opacity, transform",
    background: [
      "radial-gradient(ellipse at center, transparent 50%, rgba(214, 240, 255, 0.36) 74%, rgba(255, 255, 255, 0.84) 100%)",
      "linear-gradient(to bottom, rgba(255, 255, 255, 0.55), transparent 16%, transparent 84%, rgba(255, 255, 255, 0.55))",
      "linear-gradient(to right, rgba(186, 230, 253, 0.5), transparent 14%, transparent 86%, rgba(186, 230, 253, 0.5))",
    ].join(", "),
    boxShadow:
      "inset 0 0 90px 24px rgba(255, 255, 255, 0.75), inset 0 0 180px 40px rgba(125, 211, 252, 0.35)",
  });
  overlay.appendChild(frost);

  // Lapisan retakan.
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", "0 0 100 100");
  svg.setAttribute("preserveAspectRatio", "none");
  Object.assign(svg.style, {
    position: "absolute",
    inset: "0",
    width: "100%",
    height: "100%",
    filter: "drop-shadow(0 0 2px rgba(186, 230, 253, 0.95))",
  });

  const crackPaths: SVGPathElement[] = [];
  edgeOrigins().forEach((origin, i) => {
    const thick = i < 4 || i % 3 === 0;
    const path = document.createElementNS(SVG_NS, "path");
    path.setAttribute("d", buildCrack(origin));
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", thick ? "rgba(255, 255, 255, 0.98)" : "rgba(235, 248, 255, 0.85)");
    path.setAttribute("stroke-width", thick ? "0.55" : "0.3");
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    path.setAttribute("vector-effect", "non-scaling-stroke");
    path.setAttribute("pathLength", "1");
    path.style.strokeDasharray = "1";
    path.style.strokeDashoffset = "1";
    svg.appendChild(path);
    crackPaths.push(path);
  });
  overlay.appendChild(svg);

  document.body.appendChild(overlay);
  activeOverlay = overlay;

  const animations: Animation[] = [];

  animations.push(
    overlay.animate(
      [
        { opacity: 0, offset: 0 },
        { opacity: 1, offset: at(700) },
        { opacity: 1, offset: at(3800) },
        { opacity: 0, offset: 1 },
      ],
      { duration: TOTAL_MS, easing: "ease-in-out", fill: "forwards" }
    )
  );

  animations.push(
    glass.animate(
      [
        { opacity: 0, offset: 0 },
        { opacity: 1, offset: at(2200) },
        { opacity: 0.85, offset: at(3800) },
        { opacity: 0, offset: 1 },
      ],
      { duration: TOTAL_MS, easing: "ease-in-out", fill: "forwards" }
    )
  );

  animations.push(
    frost.animate(
      [
        { opacity: 0, transform: "scale(1.14)", offset: 0 },
        { opacity: 1, transform: "scale(1)", offset: at(2400) },
        { opacity: 0.9, transform: "scale(1)", offset: at(3800) },
        { opacity: 0.35, transform: "scale(1.01)", offset: 1 },
      ],
      { duration: TOTAL_MS, easing: "cubic-bezier(0.33, 0, 0.2, 1)", fill: "forwards" }
    )
  );

  crackPaths.forEach((path, i) => {
    const delay = 500 + (i % 5) * 220 + Math.floor(i / 5) * 160;
    animations.push(
      path.animate(
        [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
        { duration: 2200, delay, easing: "cubic-bezier(0.4, 0, 0.2, 1)", fill: "forwards" }
      )
    );
  });

  const cleanup = () => {
    overlay.remove();
    if (activeOverlay === overlay) activeOverlay = null;
  };
  animations[0].onfinish = cleanup;
  animations[0].oncancel = cleanup;
}
