import { useEffect, useRef } from "react";

/* ------------------------------------------------------------------ *
 * Neon sakura petals + tiny sparkles, drawn on one fixed <canvas>.
 * Tweak the numbers below to taste.
 * ------------------------------------------------------------------ */
const CONFIG = {
  petals: { desktop: 30, mobile: 14 },
  sparkles: { desktop: 28, mobile: 14 },
  petalFallSpeed: [14, 34], // px per second (lower = slower)
  petalSize: [5, 9], // petal half-height in px
  petalAlpha: [0.35, 0.7],
  windDrift: 6, // px per second, slight diagonal push
  glow: 10, // shadowBlur for petals (set 0 to disable)
};

// RGB triplets from the site palette
const PINK = "255, 42, 133"; // Cyber Pink
const SOFT_PINK = "255, 126, 179";
const CYAN = "0, 229, 255"; // Electric Cyan
const WHITE = "248, 250, 252"; // Crisp White

const TWO_PI = Math.PI * 2;
const rand = (min, max) => Math.random() * (max - min) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

function createPetal(w, h, anywhere) {
  const r = Math.random();
  return {
    baseX: rand(0, w),
    y: anywhere ? rand(0, h) : rand(-40, -10),
    size: rand(...CONFIG.petalSize),
    speed: rand(...CONFIG.petalFallSpeed),
    sway: rand(12, 34),
    swaySpeed: rand(0.4, 0.9),
    phase: rand(0, TWO_PI),
    rotation: rand(0, TWO_PI),
    spin: rand(-0.6, 0.6),
    tumble: rand(0.8, 1.6),
    tumblePhase: rand(0, TWO_PI),
    alpha: rand(...CONFIG.petalAlpha),
    color: r < 0.35 ? PINK : r < 0.7 ? SOFT_PINK : CYAN,
  };
}

function createSparkle(w, h) {
  return {
    x: rand(0, w),
    y: rand(0, h),
    size: rand(1.5, 3.4),
    phase: rand(0, TWO_PI),
    speed: rand(0.8, 2.0),
    rise: rand(2, 6), // slow upward drift, px per second
    color: pick([WHITE, WHITE, CYAN, SOFT_PINK]),
  };
}

function drawPetal(ctx, p, time) {
  const x = p.baseX + Math.sin(time * p.swaySpeed + p.phase) * p.sway;
  const flip = Math.abs(Math.cos(time * p.tumble + p.tumblePhase)) * 0.6 + 0.4;
  const s = p.size;

  ctx.save();
  ctx.translate(x, p.y);
  ctx.rotate(p.rotation);
  ctx.scale(flip, 1);
  if (CONFIG.glow) {
    ctx.shadowColor = `rgba(${p.color}, 0.9)`;
    ctx.shadowBlur = CONFIG.glow;
  }
  ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;

  // Petal with the small notch sakura petals have at the tip
  ctx.beginPath();
  ctx.moveTo(0, s * 0.9);
  ctx.bezierCurveTo(s * 0.9, s * 0.4, s * 0.8, -s * 0.9, s * 0.25, -s);
  ctx.quadraticCurveTo(0, -s * 0.6, -s * 0.25, -s);
  ctx.bezierCurveTo(-s * 0.8, -s * 0.9, -s * 0.9, s * 0.4, 0, s * 0.9);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSparkle(ctx, sp, time) {
  const t = (Math.sin(time * sp.speed + sp.phase) + 1) / 2; // 0..1
  const alpha = t * t * t * 0.9;
  if (alpha < 0.02) return;
  const r = sp.size * (0.5 + 0.5 * t);

  ctx.save();
  ctx.translate(sp.x, sp.y);
  ctx.shadowColor = `rgba(${sp.color}, 0.9)`;
  ctx.shadowBlur = 8;
  ctx.fillStyle = `rgba(${sp.color}, ${alpha})`;

  // 4-point star
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const radius = i % 2 === 0 ? r * 2 : r * 0.45;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export default function FallingPetals() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    // Respect "reduce motion" system setting: no effect at all
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches) return undefined;

    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let time = 0;
    let petals = [];
    let sparkles = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Fewer particles on small screens; only rebuild when the count changes
      const mobile = w < 640;
      const petalCount = mobile ? CONFIG.petals.mobile : CONFIG.petals.desktop;
      const sparkleCount = mobile
        ? CONFIG.sparkles.mobile
        : CONFIG.sparkles.desktop;
      if (petals.length !== petalCount) {
        petals = Array.from({ length: petalCount }, () =>
          createPetal(w, h, true),
        );
      }
      if (sparkles.length !== sparkleCount) {
        sparkles = Array.from({ length: sparkleCount }, () =>
          createSparkle(w, h),
        );
      }
    };

    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;

      ctx.clearRect(0, 0, w, h);

      for (const sp of sparkles) {
        sp.y -= sp.rise * dt;
        if (sp.y < -10) {
          sp.y = h + 10;
          sp.x = rand(0, w);
        }
        if (sp.x > w) sp.x = rand(0, w);
        drawSparkle(ctx, sp, time);
      }

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.y += p.speed * dt;
        p.baseX += CONFIG.windDrift * dt;
        p.rotation += p.spin * dt;
        if (p.y > h + 30 || p.baseX > w + 60) {
          petals[i] = createPetal(w, h, false);
          continue;
        }
        drawPetal(ctx, p, time);
      }
    };

    const start = () => {
      cancelAnimationFrame(raf);
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };

    // Pause when the tab is hidden
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else start();
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
