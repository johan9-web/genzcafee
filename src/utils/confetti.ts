type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  vr: number;
  round: boolean;
};

const COLORS = ["#ff6b35", "#f2541b", "#d9f99d", "#faf6ee", "#cbb28d", "#ffb25e"];

/** Lightweight canvas confetti burst. No dependencies, self-cleaning. */
export function burstConfetti(options?: { count?: number; originY?: number }) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.style.cssText =
    "position:fixed;inset:0;z-index:100;pointer-events:none;width:100vw;height:100vh;";
  document.body.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    canvas.remove();
    return;
  }

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const w = window.innerWidth;
  const h = window.innerHeight;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  ctx.scale(dpr, dpr);

  const count = options?.count ?? 130;
  const originY = options?.originY ?? h * 0.35;
  const particles: Particle[] = Array.from({ length: count }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 9;
    return {
      x: w / 2 + (Math.random() - 0.5) * w * 0.25,
      y: originY + (Math.random() - 0.5) * 60,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      size: 5 + Math.random() * 7,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      round: Math.random() > 0.6,
    };
  });

  const start = performance.now();
  const duration = 2400;
  let frame = 0;

  const tick = (now: number) => {
    const elapsed = now - start;
    const progress = elapsed / duration;
    ctx.clearRect(0, 0, w, h);

    const fade = progress > 0.6 ? 1 - (progress - 0.6) / 0.4 : 1;
    ctx.globalAlpha = Math.max(fade, 0);

    for (const p of particles) {
      p.vy += 0.22;
      p.vx *= 0.99;
      p.vy *= 0.99;
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.vr;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
      }
      ctx.restore();
    }

    if (progress < 1) {
      frame = requestAnimationFrame(tick);
    } else {
      cancelAnimationFrame(frame);
      canvas.remove();
    }
  };

  frame = requestAnimationFrame(tick);
}
