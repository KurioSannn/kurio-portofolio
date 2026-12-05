/**
 * Efek getar/goyang seluruh halaman (tema `light`).
 * Hanya animasi `transform` via Web Animations API pada `.scene-host`,
 * tanpa re-render React. Arah, jarak waktu, dan intensitas diacak penuh,
 * lalu meredam sampai diam.
 */

const DURATION_MS = 1300;
const STEPS = 40;

let activeAnim: Animation | null = null;

const rand = (min: number, max: number) => min + Math.random() * (max - min);

export function triggerPageShake(): void {
  if (typeof document === "undefined") return;

  const target = document.querySelector<HTMLElement>(".scene-host");
  if (!target) return;

  // Hentikan getaran sebelumnya agar tidak menumpuk.
  activeAnim?.cancel();

  // Offset waktu tak seragam (jitter) tapi tetap urut naik dari 0 ke 1.
  const gaps = Array.from({ length: STEPS }, () => rand(0.4, 1.6));
  const gapSum = gaps.reduce((a, b) => a + b, 0);
  let acc = 0;

  const frames: Keyframe[] = [
    { transform: "translate3d(0, 0, 0) rotate(0deg) scale(1)", offset: 0 },
  ];

  for (let i = 0; i < STEPS; i++) {
    acc += gaps[i] / gapSum;
    const t = Math.min(acc, 1);
    const isLast = i === STEPS - 1;
    const decay = Math.pow(1 - t, 1.8);

    // Intensitas acak, sesekali hentakan besar.
    const jolt = Math.random() < 0.15 ? rand(1.4, 1.9) : rand(0.3, 1.2);
    const amp = 16 * decay * jolt;
    const angle = rand(0, Math.PI * 2); // arah bebas 360°
    const x = Math.cos(angle) * amp;
    const y = Math.sin(angle) * amp;
    const rot = rand(-1.4, 1.4) * decay * jolt;
    const scale = 1 + rand(-0.006, 0.016) * decay * jolt;

    frames.push({
      transform: isLast
        ? "translate3d(0, 0, 0) rotate(0deg) scale(1)"
        : `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(3)}deg) scale(${scale.toFixed(4)})`,
      offset: isLast ? 1 : t,
    });
  }

  const anim = target.animate(frames, {
    duration: DURATION_MS,
    easing: "linear",
    fill: "none",
  });
  activeAnim = anim;
  const done = () => {
    if (activeAnim === anim) activeAnim = null;
  };
  anim.onfinish = done;
  anim.oncancel = done;
}
