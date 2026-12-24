import React, { useEffect, useRef } from 'react';

interface FireworksOverlayProps {
  active: boolean;
  /** 'full' for completing a castle/exam; 'mini' for each correct answer sparkle burst */
  mode?: 'full' | 'mini';
  /** Incrementing key to re-trigger a mini burst cleanly */
  burstKey?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  decay: number;
  shape: 'heart' | 'star' | 'sparkle' | 'dot';
  rotation: number;
  vr: number;
}

// Sweet pink & shimmering gold Candy Kingdom palette
const PALETTE = [
  '#FF85B3', // strawberry pink
  '#F43F8E', // vibrant rose
  '#FFB3D1', // blush pink
  '#FACC15', // sparkling gold
  '#FDE047', // buttercream gold
  '#F59E0B', // warm amber gold
  '#E9D5FF', // soft lavender
  '#FF5C9D', // candy berry
];

function drawHeart(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  const topCurveHeight = r * 0.35;
  ctx.moveTo(0, topCurveHeight);
  ctx.bezierCurveTo(0, -r * 0.45, -r * 1.1, -r * 0.45, -r * 1.1, topCurveHeight);
  ctx.bezierCurveTo(-r * 1.1, r * 0.95, 0, r * 1.35, 0, r * 1.65);
  ctx.bezierCurveTo(0, r * 1.35, r * 1.1, r * 0.95, r * 1.1, topCurveHeight);
  ctx.bezierCurveTo(r * 1.1, -r * 0.45, 0, -r * 0.45, 0, topCurveHeight);
  ctx.closePath();
  ctx.fill();
}

function drawFivePointStar(ctx: CanvasRenderingContext2D, outerR: number) {
  const innerR = outerR * 0.46;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function drawFourPointSparkle(ctx: CanvasRenderingContext2D, r: number) {
  ctx.beginPath();
  ctx.moveTo(0, -r * 1.35);
  ctx.quadraticCurveTo(r * 0.18, -r * 0.18, r * 1.35, 0);
  ctx.quadraticCurveTo(r * 0.18, r * 0.18, 0, r * 1.35);
  ctx.quadraticCurveTo(-r * 0.18, r * 0.18, -r * 1.35, 0);
  ctx.quadraticCurveTo(-r * 0.18, -r * 0.18, 0, -r * 1.35);
  ctx.closePath();
  ctx.fill();
}

/**
 * Full-viewport pink-and-gold sparkling hearts & stars celebration overlay.
 * Pointer-events disabled so Ánh Viên can tap buttons freely at any time.
 */
export const FireworksOverlay: React.FC<FireworksOverlayProps> = ({
  active,
  mode = 'full',
  burstKey = 0,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    const particles: Particle[] = [];
    const timeouts: number[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const spawnBurst = (cx: number, cy: number, count: number, spreadScale = 1) => {
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
        const speed = (2.1 + Math.random() * 4.4) * spreadScale;
        const pick = Math.random();
        const shape: Particle['shape'] =
          pick < 0.42
            ? 'heart'
            : pick < 0.78
            ? 'star'
            : pick < 0.92
            ? 'sparkle'
            : 'dot';
        particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 1.5,
          size: shape === 'dot' ? 2.8 + Math.random() * 2.5 : 5 + Math.random() * 5,
          color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
          alpha: 1,
          decay:
            mode === 'mini'
              ? 0.016 + Math.random() * 0.012
              : 0.010 + Math.random() * 0.008,
          shape,
          rotation: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.14,
        });
      }
    };

    const w = () => window.innerWidth;
    const h = () => window.innerHeight;

    if (mode === 'mini') {
      // Quick joyful twin burst of pink hearts & gold stars on every right answer
      spawnBurst(w() * 0.36, h() * 0.34, 22, 0.92);
      spawnBurst(w() * 0.64, h() * 0.32, 22, 0.92);
      timeouts.push(
        window.setTimeout(() => spawnBurst(w() * 0.5, h() * 0.25, 18, 0.85), 220)
      );
    } else {
      // Grand Candy Kingdom fireworks finale
      spawnBurst(w() * 0.26, h() * 0.26, 32);
      spawnBurst(w() * 0.74, h() * 0.24, 32);
      timeouts.push(
        window.setTimeout(() => spawnBurst(w() * 0.5, h() * 0.18, 38), 320),
        window.setTimeout(() => spawnBurst(w() * 0.2, h() * 0.44, 28), 720),
        window.setTimeout(() => spawnBurst(w() * 0.8, h() * 0.42, 28), 1020),
        window.setTimeout(() => spawnBurst(w() * 0.5, h() * 0.28, 36), 1480)
      );
    }

    const startTime = performance.now();
    const maxDuration = mode === 'mini' ? 1900 : 4100;

    const render = (now: number) => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.984;
        p.vy = p.vy * 0.984 + 0.068;
        p.rotation += p.vr;
        p.alpha -= p.decay;

        if (p.alpha <= 0) {
          particles.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.alpha));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;

        if (p.shape === 'heart') {
          drawHeart(ctx, p.size * 0.78);
        } else if (p.shape === 'star') {
          drawFivePointStar(ctx, p.size);
        } else if (p.shape === 'sparkle') {
          drawFourPointSparkle(ctx, p.size * 0.85);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      if (now - startTime < maxDuration || particles.length > 0) {
        animId = window.requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      }
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animId);
      timeouts.forEach((t) => window.clearTimeout(t));
    };
  }, [active, mode, burstKey]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none w-full h-full"
    />
  );
};
