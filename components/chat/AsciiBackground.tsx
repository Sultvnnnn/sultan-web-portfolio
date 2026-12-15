"use client";

import { useEffect, useRef, useState } from "react";

const CHARS = " ·∙•:-=+*#";
const FONT_SIZE = 12;
const SPEED = 0.6;
const HARMONICS = 3;
const HARMONIC_SUM = Array.from({ length: HARMONICS }, (_, i) => 1 / (i + 1)).reduce(
  (sum, weight) => sum + weight,
  0,
);
const FADE_MS = 700;
// The ascii field is decorative; 30 fps halves the glyph painting cost with no
// perceptible difference in a slow-moving wave.
const PAINT_INTERVAL_MS = 1000 / 30;

/** Same hash as morph.js `K`. */
function hash(x: number, y: number): number {
  let h = x * 127 + y * 311;
  h = (h >> 13) ^ h;
  return ((h * (h * h * 15731 + 789221) + 1376312589) & 2147483647) / 2147483647;
}

function paint(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
  dark: boolean,
) {
  const cellX = FONT_SIZE * 0.62;
  const cellY = FONT_SIZE * 1.4;
  const cols = Math.ceil(width / cellX);
  const rows = Math.ceil(height / cellY);
  const phase = time * SPEED;
  const [r, g, b] = dark ? [228, 228, 231] : [39, 39, 42];
  const cap = dark ? 0.15 : 0.09;

  ctx.clearRect(0, 0, width, height);
  ctx.font = `${FONT_SIZE}px monospace`;
  ctx.textBaseline = "top";

  let lastStyle = "";

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      let wave = 0;
      for (let h = 0; h < HARMONICS; h++) {
        const freq = 0.18 + hash(col * (h + 3) + 7, row * (h + 5) + 11) * 1.4;
        const offset = hash(col * (h + 7), row * (h + 9) + 3) * Math.PI * 2;
        wave += Math.sin(phase * freq + offset) / (h + 1);
      }
      const sample = (wave / HARMONIC_SUM + 1) * 0.5;
      if (sample < 0.28) continue;

      const intensity = (sample - 0.28) / 0.72;
      const glyph = CHARS[Math.min(CHARS.length - 1, Math.floor(intensity * CHARS.length))];
      // Quantised alpha keeps the canvas fillStyle stable between neighbouring cells,
      // so one style assignment covers many glyphs instead of one per glyph.
      const alpha = Math.round(intensity * cap * 24) / 24;
      const style = `rgba(${r},${g},${b},${alpha})`;
      if (style !== lastStyle) {
        ctx.fillStyle = style;
        lastStyle = style;
      }
      ctx.fillText(glyph, col * cellX, row * cellY);
    }
  }
}

export default function AsciiBackground({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const activeRef = useRef(active);
  const [mounted, setMounted] = useState(active);

  useEffect(() => {
    activeRef.current = active;
    if (active) {
      setMounted(true);
      return;
    }
    const timer = window.setTimeout(() => setMounted(false), FADE_MS);
    return () => window.clearTimeout(timer);
  }, [active]);

  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let stopped = false;
    let lastPaint = 0;

    const draw = (now: number) => {
      if (stopped || !activeRef.current) return;
      if (!reduced && now - lastPaint < PAINT_INTERVAL_MS) {
        frame = requestAnimationFrame(draw);
        return;
      }
      lastPaint = now;
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, Math.floor(rect.width));
      const height = Math.max(1, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextWidth = Math.floor(width * dpr);
      const nextHeight = Math.floor(height * dpr);

      if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
        canvas.width = nextWidth;
        canvas.height = nextHeight;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint(
        ctx,
        width,
        height,
        now / 1000,
        document.documentElement.classList.contains("dark"),
      );

      if (!reduced && activeRef.current) frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (stopped || !activeRef.current) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };

    start();

    const onResize = () => {
      if (reduced && activeRef.current) draw(performance.now());
    };
    const observer = new ResizeObserver(onResize);
    observer.observe(canvas);
    window.addEventListener("resize", onResize);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [mounted, active]);

  if (!mounted) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 h-full w-full transition-opacity duration-700 ease-in-out ${
        active ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
