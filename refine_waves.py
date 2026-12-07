from pathlib import Path
import re

wave_component = r'''"use client";

import React, { useEffect, useRef } from "react";

interface BasePoint {
  x: number; // 0 to 100 (%)
  y: number; // 0 to 100 (%)
  fixed?: boolean;
}

interface WaveLayer {
  fill: string | [string, string, string];
  frequency: number;
  amplitude: number;
  speed: number;
  xDiff: number;
  yDiff: number;
  phaseOffset: number;
  pointOffsets: number[];
  gradDriftSpeed: number;
}

interface OrganicWaveProps {
  solidColor: string;
  position?: "top" | "bottom";
  variant?: "hero" | "navy-top" | "navy-bottom" | "team-top";
  className?: string;
}

// نقاط پایه نامتقارن و ارگانیک الهام‌گرفته از فرم واقعی Websima
const VARIANT_POINTS: Record<NonNullable<OrganicWaveProps["variant"]>, BasePoint[]> = {
  hero: [
    { x: -2, y: 100, fixed: true },
    { x: -2, y: 42, fixed: true },
    { x: 6, y: 78, fixed: false },
    { x: 18, y: 86, fixed: false },
    { x: 31, y: 72, fixed: false },
    { x: 45, y: 84, fixed: false },
    { x: 60, y: 58, fixed: false },
    { x: 75, y: 68, fixed: false },
    { x: 89, y: 38, fixed: false },
    { x: 102, y: 12, fixed: true },
    { x: 102, y: 100, fixed: true },
  ],
  "navy-top": [
    { x: -2, y: 100, fixed: true },
    { x: -2, y: 24, fixed: true },
    { x: 12, y: 52, fixed: false },
    { x: 27, y: 40, fixed: false },
    { x: 44, y: 66, fixed: false },
    { x: 61, y: 48, fixed: false },
    { x: 78, y: 72, fixed: false },
    { x: 92, y: 56, fixed: false },
    { x: 102, y: 44, fixed: true },
    { x: 102, y: 100, fixed: true },
  ],
  "navy-bottom": [
    { x: -2, y: 100, fixed: true },
    { x: -2, y: 48, fixed: true },
    { x: 14, y: 68, fixed: false },
    { x: 30, y: 46, fixed: false },
    { x: 48, y: 74, fixed: false },
    { x: 66, y: 52, fixed: false },
    { x: 83, y: 64, fixed: false },
    { x: 95, y: 36, fixed: false },
    { x: 102, y: 22, fixed: true },
    { x: 102, y: 100, fixed: true },
  ],
  "team-top": [
    { x: -2, y: 100, fixed: true },
    { x: -2, y: 30, fixed: true },
    { x: 15, y: 62, fixed: false },
    { x: 34, y: 44, fixed: false },
    { x: 52, y: 70, fixed: false },
    { x: 71, y: 46, fixed: false },
    { x: 88, y: 62, fixed: false },
    { x: 102, y: 38, fixed: true },
    { x: 102, y: 100, fixed: true },
  ],
};

function getLayers(variant: NonNullable<OrganicWaveProps["variant"]>, solidColor: string): WaveLayer[] {
  const palettes: Record<
    NonNullable<OrganicWaveProps["variant"]>,
    Array<string | [string, string, string]>
  > = {
    hero: [
      ["rgba(22, 50, 245, 0.24)", "rgba(232, 90, 52, 0.22)", "rgba(7, 7, 32, 0.10)"],
      ["rgba(232, 90, 52, 0.18)", "rgba(22, 50, 245, 0.20)", "rgba(255, 255, 255, 0.06)"],
      ["rgba(7, 7, 32, 0.28)", "rgba(22, 50, 245, 0.18)", "rgba(232, 90, 52, 0.15)"],
      ["rgba(255, 255, 255, 0.16)", "rgba(232, 90, 52, 0.14)", "rgba(22, 50, 245, 0.14)"],
      ["rgba(22, 50, 245, 0.16)", "rgba(255, 255, 255, 0.24)", "rgba(232, 90, 52, 0.12)"],
      ["rgba(255, 255, 255, 0.48)", "rgba(255, 255, 255, 0.28)", "rgba(255, 255, 255, 0.14)"],
      solidColor,
    ],
    "navy-top": [
      ["rgba(22, 50, 245, 0.28)", "rgba(232, 90, 52, 0.18)", "rgba(7, 7, 32, 0.12)"],
      ["rgba(232, 90, 52, 0.16)", "rgba(22, 50, 245, 0.22)", "rgba(255, 255, 255, 0.08)"],
      ["rgba(255, 255, 255, 0.14)", "rgba(22, 50, 245, 0.20)", "rgba(232, 90, 52, 0.10)"],
      ["rgba(22, 50, 245, 0.20)", "rgba(255, 255, 255, 0.22)", "rgba(7, 7, 32, 0.10)"],
      ["rgba(255, 255, 255, 0.34)", "rgba(22, 50, 245, 0.12)", "rgba(255, 255, 255, 0.18)"],
      ["rgba(255, 255, 255, 0.55)", "rgba(255, 255, 255, 0.30)", "rgba(255, 255, 255, 0.20)"],
      solidColor,
    ],
    "navy-bottom": [
      ["rgba(22, 50, 245, 0.26)", "rgba(232, 90, 52, 0.20)", "rgba(7, 7, 32, 0.10)"],
      ["rgba(232, 90, 52, 0.18)", "rgba(22, 50, 245, 0.18)", "rgba(255, 255, 255, 0.06)"],
      ["rgba(255, 255, 255, 0.15)", "rgba(232, 90, 52, 0.12)", "rgba(22, 50, 245, 0.16)"],
      ["rgba(22, 50, 245, 0.18)", "rgba(255, 255, 255, 0.20)", "rgba(232, 90, 52, 0.10)"],
      ["rgba(255, 255, 255, 0.32)", "rgba(255, 255, 255, 0.18)", "rgba(22, 50, 245, 0.12)"],
      ["rgba(255, 255, 255, 0.52)", "rgba(255, 255, 255, 0.26)", "rgba(255, 255, 255, 0.16)"],
      solidColor,
    ],
    "team-top": [
      ["rgba(22, 50, 245, 0.26)", "rgba(56, 189, 248, 0.20)", "rgba(10, 10, 42, 0.10)"],
      ["rgba(56, 189, 248, 0.16)", "rgba(22, 50, 245, 0.20)", "rgba(255, 255, 255, 0.08)"],
      ["rgba(255, 255, 255, 0.14)", "rgba(22, 50, 245, 0.18)", "rgba(56, 189, 248, 0.12)"],
      ["rgba(22, 50, 245, 0.18)", "rgba(255, 255, 255, 0.22)", "rgba(10, 10, 42, 0.08)"],
      ["rgba(255, 255, 255, 0.34)", "rgba(56, 189, 248, 0.12)", "rgba(255, 255, 255, 0.18)"],
      ["rgba(255, 255, 255, 0.52)", "rgba(255, 255, 255, 0.28)", "rgba(255, 255, 255, 0.18)"],
      solidColor,
    ],
  };

  const fills = palettes[variant];
  // پارامترهای نامتقارن ۷ لایه (الهام‌گرفته از waveSettings در Websima)
  const freqs = [1.3, 1.45, 1.1, 1.55, 1.2, 1.0, 1.35];
  const amps = [16, 14.5, 13, 12.5, 11, 9.5, 6.5];
  const speeds = [0.46, 0.62, 0.38, 0.54, 0.42, 0.58, 0.34];
  const xDiffs = [-3.2, 2.6, -1.8, 2.2, -1.0, 1.2, 0];
  const yDiffs = [-14, -10, -7, -4, -2, 1, 5];

  // اختلاف نقطه‌ای برای درهم‌تنیدگی لایه‌ها (معادل enhancedYDifferences)
  const interweaveMatrix = [
    [0, 0, -6, 8, -5, 7, -8, 6, -4, 0, 0],
    [0, 0, 7, -5, 9, -6, 5, -7, 6, 0, 0],
    [0, 0, -4, 6, -8, 5, -6, 8, -5, 0, 0],
    [0, 0, 5, -7, 6, -4, 8, -5, 4, 0, 0],
    [0, 0, -3, 4, -5, 6, -4, 5, -3, 0, 0],
    [0, 0, 2, -3, 4, -3, 3, -2, 2, 0, 0],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  ];

  return fills.map((fill, i) => ({
    fill,
    frequency: freqs[i],
    amplitude: amps[i],
    speed: speeds[i],
    xDiff: xDiffs[i],
    yDiff: yDiffs[i],
    phaseOffset: i * 1.47,
    pointOffsets: interweaveMatrix[i],
    gradDriftSpeed: 0.18 + i * 0.05,
  }));
}

// رسم منحنی نرم Catmull-Rom به Cubic Bezier (معادل smooth continuous در Paper.js)
function drawCatmullRomPath(
  ctx: CanvasRenderingContext2D,
  pts: Array<{ x: number; y: number }>,
  tension = 0.5
) {
  if (pts.length < 3) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);

  // فقط نقاط بالایی موج (از اندیس 1 تا یکی‌مانده به آخر) را نرم می‌کنیم
  ctx.lineTo(pts[1].x, pts[1].y);

  const lastWaveIdx = pts.length - 2;
  for (let i = 1; i < lastWaveIdx; i++) {
    const p0 = pts[Math.max(1, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(lastWaveIdx, i + 2)];

    const cp1x = p1.x + ((p2.x - p0.x) / 6) * tension * 2;
    const cp1y = p1.y + ((p2.y - p0.y) / 6) * tension * 2;
    const cp2x = p2.x - ((p3.x - p1.x) / 6) * tension * 2;
    const cp2y = p2.y - ((p3.y - p1.y) / 6) * tension * 2;

    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, p2.x, p2.y);
  }

  ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
  ctx.closePath();
}

export default function OrganicWave({
  solidColor,
  position = "bottom",
  variant = "hero",
  className = "",
}: OrganicWaveProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const basePoints = VARIANT_POINTS[variant];
    const layers = getLayers(variant, solidColor);
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    const startTime = performance.now();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawFrame = (now: number) => {
      const elapsed = reducedMotion ? 0 : (now - startTime) / 1000;
      const isMobile = width < 640;
      const ampScale = isMobile ? 0.52 : 1;

      ctx.clearRect(0, 0, width, height);

      layers.forEach((layer, layerIndex) => {
        const isLast = layerIndex === layers.length - 1;

        const pts = basePoints.map((p, idx) => {
          const extraY = layer.pointOffsets[idx % layer.pointOffsets.length] || 0;
          const baseX = ((p.x + (p.fixed ? 0 : layer.xDiff)) / 100) * width;
          const baseY = ((p.y + (p.fixed ? 0 : layer.yDiff + extraY)) / 100) * height;

          if (p.fixed) {
            return { x: baseX, y: baseY };
          }

          // ترکیب غیرتکراری ۳ هارمونیک برای حرکت زنده و ارگانیک
          const wave1 =
            Math.sin(elapsed * layer.speed + idx * layer.frequency + layer.phaseOffset) *
            (layer.amplitude * ampScale);
          const wave2 =
            Math.cos(elapsed * (layer.speed * 0.63) - idx * (layer.frequency * 0.78) + layer.phaseOffset * 0.5) *
            (layer.amplitude * 0.42 * ampScale);
          const wave3 =
            Math.sin(elapsed * (layer.speed * 0.31) + idx * 0.45) *
            (layer.amplitude * 0.22 * ampScale);

          // جابه‌جایی افقی خیلی ملایم برای حس سیال بودن
          const driftX =
            Math.sin(elapsed * (layer.speed * 0.4) + idx + layer.phaseOffset) *
            (isMobile ? 4 : 10);

          return {
            x: baseX + driftX,
            y: Math.max(4, Math.min(height - 2, baseY + wave1 + wave2 + wave3)),
          };
        });

        drawCatmullRomPath(ctx, pts, 0.52);

        if (!isLast && Array.isArray(layer.fill)) {
          const shift = Math.sin(elapsed * layer.gradDriftSpeed + layerIndex) * (width * 0.14);
          const grad = ctx.createLinearGradient(shift, 0, width + shift, height);
          grad.addColorStop(0, layer.fill[0]);
          grad.addColorStop(0.5, layer.fill[1]);
          grad.addColorStop(1, layer.fill[2]);
          ctx.fillStyle = grad;
        } else {
          ctx.fillStyle = Array.isArray(layer.fill) ? layer.fill[0] : layer.fill;
        }
        ctx.fill();
      });
    };

    const loop = (now: number) => {
      if (isVisible) {
        drawFrame(now);
      }
      if (!reducedMotion) {
        rafId = requestAnimationFrame(loop);
      }
    };

    resize();
    drawFrame(performance.now());
    if (!reducedMotion) {
      rafId = requestAnimationFrame(loop);
    }

    let resizeTimer: ReturnType<typeof setTimeout>;
    const ro = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        drawFrame(performance.now());
      }, 120);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      ro.disconnect();
      io.disconnect();
    };
  }, [solidColor, variant]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 w-full overflow-hidden leading-none ${
        position === "top" ? "top-0 rotate-180" : "bottom-0"
      } ${className}`}
    >
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  );
}
'''

Path("src/components/OrganicWave.tsx").write_text(wave_component, encoding="utf-8")

# افزایش جزئی ارتفاع موج‌ها در page.tsx تا قوس‌های نامتقارن فضای کافی برای نمایش عمق ۷ لایه داشته باشند
page_path = Path("src/app/page.tsx")
code = page_path.read_text(encoding="utf-8")

code = code.replace(
    'variant="hero" className="h-24 sm:h-32 z-10"',
    'variant="hero" className="h-32 sm:h-48 z-10"',
)
code = code.replace(
    'variant="navy-top" className="h-20 sm:h-28 z-10"',
    'variant="navy-top" className="h-24 sm:h-36 z-10"',
)
code = code.replace(
    'variant="navy-bottom" className="h-20 sm:h-28 z-10"',
    'variant="navy-bottom" className="h-24 sm:h-36 z-10"',
)
code = code.replace(
    'variant="team-top" className="h-20 sm:h-24 z-10"',
    'variant="team-top" className="h-24 sm:h-32 z-10"',
)

page_path.write_text(code, encoding="utf-8")
print("Done! Upgraded OrganicWave to 7-layer asymmetric Catmull-Rom waves.")