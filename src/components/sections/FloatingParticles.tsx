import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  radius: number;
  baseSpeed: number;
  baseOpacity: number;
};

type FloatingParticlesProps = {
  intensity?: number;
};

export default function FloatingParticles({ intensity = 1 }: FloatingParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const intensityRef = useRef(intensity);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const particleCount = 40;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = canvas.offsetHeight;
    };

    resize();
    window.addEventListener("resize", resize);

    // INIT PARTICLES
    particlesRef.current = Array.from({ length: particleCount }).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      radius: Math.random() * 2 + 1,
      baseSpeed: Math.random() * 0.5 + 0.2,
      baseOpacity: Math.random() * 0.5 + 0.3,
    }));

    let animationFrameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((p) => {
        const speed = p.baseSpeed * intensityRef.current;
        const opacity = p.baseOpacity * intensityRef.current;

        p.y -= speed;

        if (p.y < 0) {
          p.y = canvas.height;
          p.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        // ✨ GLOW EFFECT
        ctx.shadowBlur = 15 * intensityRef.current;
        ctx.shadowColor = "rgba(255,255,255,0.8)";

        ctx.fillStyle = `rgba(255,255,255,${Math.min(opacity, 1)})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-10"
    />
  );
}
