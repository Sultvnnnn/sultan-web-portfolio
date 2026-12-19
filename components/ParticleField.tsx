"use client";

import { useEffect, useRef } from "react";

// ============================================================================
// SPEC CONSTANTS
// ============================================================================
export const STAR_LAYERS = [
  { ratio: 0.5, size: [1.2, 1.6], opacity: [0.45, 0.65], drift: 0.045 },
  { ratio: 0.35, size: [1.6, 2.2], opacity: [0.65, 0.85], drift: 0.080 },
  { ratio: 0.15, size: [2.3, 3.0], opacity: [0.85, 1.0], drift: 0.135 },
];

// Light mode pixel dust constants (crisp, high visibility against #ffffff)
export const LIGHT_LAYERS = [
  { size: [1.6, 2.0], opacity: [0.60, 0.72] }, // Far layer (50%): clearly visible graphite dots
  { size: [2.1, 2.6], opacity: [0.72, 0.86] }, // Mid layer (35%): tactile dark charcoal
  { size: [2.7, 3.4], opacity: [0.86, 0.98] }, // Near layer (15%): bold jet black accent pixels
];

export const TWINKLE_PERIOD_MS = [2000, 6000];
export const SHOOTING_INTERVAL_MS = [7000, 14000];

// General pool & flow tuning (Abundant, expansive constellation plexus mesh)
export const TOTAL_PARTICLES_DESKTOP = 1700;
export const TOTAL_PARTICLES_MOBILE = 800;

// Frame budget: skip frames faster than this on high-refresh (120/144 Hz) displays.
export const HIGH_REFRESH_SKIP_MS = 8.5;
// Dots at or below this size are drawn as cheap fillRect quads instead of arc paths;
// at 1-2 px the shape difference is not visible but the draw cost drops sharply.
export const QUAD_DOT_MAX_SIZE = 2.6;
export const TARGET_COUNT_DESKTOP = 800;
export const TARGET_COUNT_MOBILE = 380;
export const EMIT_INTERVAL_MS = 70;

// Revised precision & rapid convergence constants
export const SAMPLE_STEP_PX = 2;
export const GLYPH_HEIGHT_RATIO = 0.32;
export const BRACE_WIDTH_SCALE = 1.2;

// Glyph brace parametrik (tanpa dependensi font)
export const BRACE_HEIGHT_RATIO = 0.56;  // tinggi brace relatif tinggi canvas
export const BRACE_ARM_RATIO = 0.24;     // panjang lengan horizontal relatif H brace
export const BRACE_BELLY_RATIO = 0.15;   // kedalaman cusp tengah relatif H brace
export const BRACE_CORNER_RATIO = 0.09;  // radius sudut membulat relatif H brace
export const BRACE_STROKE_RATIO = 0.065; // ketebalan goresan glyph relatif H brace
export const FILL_ALPHA_THRESHOLD = 50;
export const SAMPLE_SPACING_MIN_PX = 6;
export const SAMPLE_SPACING_MAX_PX = 13;

export const TARGET_JITTER_PX = 1.5;
export const HOLD_JITTER_PX = 0.5;
export const TRAVEL_DURATION_MS = 500;
export const BURST_COUNT = 450;
export const BURST_STAGGER_MS: [number, number] = [0, 250];
export const RECRUIT_INTERVAL_MS = 80;
export const HOLD_MS = 3600;
// Minimal 50% pool WAJIB tetap di fase DRIFT (tidak boleh tersedot)
export const BACKGROUND_RESERVE_RATIO = 0.5;
// Laju aliran kontinyu per tick rekrutmen
export const RECRUIT_BATCH_DESKTOP = 16;
export const RECRUIT_BATCH_MOBILE = 8;
export const DISSOLVE_MS = 600;
export const RETURN_FADE_MS = 400;
export const CONSTELLATION_EDGE_PX = 28;
export const CONSTELLATION_EDGE_OPACITY = 0.24;

export type ParticlePhase =
  | "DRIFT"
  | "TRAVEL"
  | "HOLD"
  | "DISSOLVE"
  | "RETURN"
  | "DISPERSE";

// Focus red multi-tone palette for Light Mode (Tua, Sedang, Muda)
export const FOCUS_RED_PALETTE: { hex: string; rgb: [number, number, number] }[] = [
  // Merah Tua (Dark / Deep Crimson / Burgundy)
  { hex: "#7f1d1d", rgb: [127, 29, 29] },
  { hex: "#991b1b", rgb: [153, 27, 27] },
  { hex: "#b91c1c", rgb: [185, 28, 28] },
  { hex: "#881337", rgb: [136, 19, 55] },
  // Merah Sedang (Vivid / True Ruby / Scarlet)
  { hex: "#dc2626", rgb: [220, 38, 38] },
  { hex: "#e11d48", rgb: [225, 29, 72] },
  { hex: "#ef4444", rgb: [239, 68, 68] },
  // Merah Muda (Light / Coral / Rose Red)
  { hex: "#f43f5e", rgb: [244, 63, 94] },
  { hex: "#f87171", rgb: [248, 113, 113] },
  { hex: "#fb7185", rgb: [251, 113, 133] },
];

// Focus blue multi-tone palette for Dark Mode (Tua, Sedang, Muda)
export const FOCUS_BLUE_PALETTE: { hex: string; rgb: [number, number, number] }[] = [
  // Biru Tua (Deep / Royal Sapphire / Cobalt)
  { hex: "#1d4ed8", rgb: [29, 78, 216] },
  { hex: "#1e40af", rgb: [30, 64, 175] },
  { hex: "#2563eb", rgb: [37, 99, 235] },
  { hex: "#3730a3", rgb: [55, 48, 163] },
  // Biru Sedang (Vivid / Electric / Azure)
  { hex: "#3b82f6", rgb: [59, 130, 246] },
  { hex: "#0284c7", rgb: [2, 132, 199] },
  { hex: "#0ea5e9", rgb: [14, 165, 233] },
  { hex: "#06b6d4", rgb: [6, 182, 212] },
  // Biru Muda (Light / Ice / Crystal Cyan / Powder Blue)
  { hex: "#38bdf8", rgb: [56, 189, 248] },
  { hex: "#60a5fa", rgb: [96, 165, 250] },
  { hex: "#67e8f9", rgb: [103, 232, 249] },
  { hex: "#93c5fd", rgb: [147, 197, 253] },
  { hex: "#a5f3fc", rgb: [165, 243, 252] },
];

interface ParticleFieldProps {
  isFormed: boolean;
  shapeText?: string;
}

interface Particle {
  id: number;
  phase: ParticlePhase;
  phaseStartTime: number;

  // Base anchor coordinates
  baseX: number;
  baseY: number;

  // Active rendering coordinates
  currentX: number;
  currentY: number;

  // Starfield depth layer (0 = Far, 1 = Mid, 2 = Near)
  layer: 0 | 1 | 2;
  driftSpeed: number; // px per frame
  starSize: number; // Dark mode size

  // Light mode tuned size and opacity
  lightSize: number;
  lightBaseOpacity: number;

  // --- Light Mode Specific Physics ---
  lightBuoyancySpeed: number; // Upward atmospheric float speed (px/frame)
  lightSwayFreq: number; // Horizontal gentle sway frequency
  lightSwayAmp: number; // Horizontal gentle sway amplitude
  lightSwayPhase: number;
  lightBreathFreq: number; // Soft optical breathing frequency
  lightBreathPhase: number;

  // Twinkle state (Dark mode)
  twinkleBaseOpacity: number;
  twinklePeriod: number; // 2000 - 6000ms
  twinklePhase: number;

  // Floating vertical wave parameters (Dark mode idle organic float)
  floatFreq: number;
  floatAmp: number;
  floatPhase: number;

  // Target binding for "{ }"
  targetX: number;
  targetY: number;
  targetIndex: number; // Index in targetPoints (-1 if not assigned)

  // Fixed duration tween flight
  travelStartX: number;
  travelStartY: number;
  travelT0: number;
  travelDelay: number;
  travelDuration: number;

  // Durations & phase thresholds
  holdDuration: number;
  dissolveDuration: number;
  dissolveStartOpacity: number;
  returnDuration: number;
  returnTargetOpacity: number;

  // Dispersal flight when blur / focus ended
  disperseStartX: number;
  disperseStartY: number;
  disperseHomeX: number;
  disperseHomeY: number;
  disperseT0: number;
  disperseDuration: number;
  disperseStartOpacity: number;
  disperseStartSize: number;
  disperseStartRgb: [number, number, number];

  // Living micro-jitter when formed
  jitterPhase: number;
  jitterSpeed: number;

  // Magnetic Gravity Well displacement (Light Mode)
  magOffsetX: number;
  magOffsetY: number;
  magVx: number;
  magVy: number;

  // Focus coloration (Light Mode: multi-tone red, Dark Mode: multi-tone blue)
  focusRedHex: string;
  focusRedRgb: [number, number, number];
  focusBlueHex: string;
  focusBlueRgb: [number, number, number];
  focusSize: number;

  // Render values
  currentOpacity: number;
  currentSize: number;
  currentColor: string;
}

interface ConstellationEdge {
  i: number;
  j: number;
}

interface GravityWell {
  x: number;
  y: number;
  startTime: number;
  duration: number;
  radius: number;
}

interface ShootingStar {
  active: boolean;
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  duration: number;
  startTime: number;
  nextSpawnTime?: number;
  // Full-screen top-to-bottom trajectory passing through cursor
  startX?: number;
  startY?: number;
  endX?: number;
  endY?: number;
  totalDx?: number;
  totalDy?: number;
  cursorX?: number;
  cursorY?: number;
  cursorReached?: boolean;
}

interface StardustSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}


/**
 * Menggambar SATU curly brace kotak (gaya Antigravity) sebagai stroke tebal
 * dengan sudut membulat. mirror=false → "{", mirror=true → "}".
 * Origin path = pusat glyph. Tidak bergantung font sama sekali.
 */
function drawBraceGlyph(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  H: number,
  mirror: boolean,
  strokeW: number
) {
  const arm = H * BRACE_ARM_RATIO;
  const belly = H * BRACE_BELLY_RATIO;
  const r = H * BRACE_CORNER_RATIO;
  const b = H * 0.07; // tinggi transisi menuju cusp

  const stemX = -(arm - belly) / 2; // supaya glyph terpusat horizontal di cx
  const tipX = stemX + arm;
  const topY = -H / 2;
  const botY = H / 2;

  ctx.save();
  ctx.translate(cx, cy);
  if (mirror) ctx.scale(-1, 1);

  ctx.beginPath();
  ctx.moveTo(tipX, topY);                              // ujung lengan atas (menunjuk ke dalam)
  ctx.lineTo(stemX + r, topY);                         // lengan atas menuju sudut
  ctx.quadraticCurveTo(stemX, topY, stemX, topY + r);  // sudut membulat
  ctx.lineTo(stemX, -b);                               // stem turun ke arah cusp
  ctx.quadraticCurveTo(stemX, 0, stemX - belly, 0);    // cusp tengah menunjuk KE LUAR
  ctx.quadraticCurveTo(stemX, 0, stemX, b);            // kembali dari cusp
  ctx.lineTo(stemX, botY - r);                         // stem lanjut ke bawah
  ctx.quadraticCurveTo(stemX, botY, stemX + r, botY);  // sudut bawah
  ctx.lineTo(tipX, botY);                              // lengan bawah

  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = strokeW;
  ctx.strokeStyle = "#ffffff";
  ctx.stroke();
  ctx.restore();
}

/**
 * Four-point sparkle glyph for mobile focus mode (no braces: portrait phones
 * have no free space beside the full-width composer).
 */
function drawSparkGlyph(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  R: number,
  strokeW: number
) {
  const c = R * 0.16; // control point pulled toward center → concave sides
  ctx.save();
  ctx.translate(cx, cy);
  ctx.beginPath();
  ctx.moveTo(0, -R);
  ctx.quadraticCurveTo(c, -c, R, 0);
  ctx.quadraticCurveTo(c, c, 0, R);
  ctx.quadraticCurveTo(-c, c, -R, 0);
  ctx.quadraticCurveTo(-c, -c, 0, -R);
  ctx.closePath();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = strokeW;
  ctx.strokeStyle = "#ffffff";
  ctx.stroke();
  ctx.restore();
}

/**
 * Samples target points for focus mode shape using an offscreen canvas glyph.
 * Uses parametric thick-box curly braces with adaptive fill sampling for "{ }".
 */
function sampleTargetPoints(
  width: number,
  height: number,
  targetCount: number,
  shapeText: string
): { x: number; y: number }[] {
  if (width <= 0 || height <= 0) return [];

  const offscreen = document.createElement("canvas");
  offscreen.width = width;
  offscreen.height = height;
  const offCtx = offscreen.getContext("2d", { willReadFrequently: true });
  if (!offCtx) return [];

  if (shapeText === "{ }") {
    const isDesktop = width >= 768;

    if (isDesktop) {
      const H = Math.round(height * BRACE_HEIGHT_RATIO);
      const strokeW = Math.max(10, H * BRACE_STROKE_RATIO);

      // Clearance composer box — keep braces outside the centered composer.
      const composerHalfWidth = Math.min((width - 48) / 2, 384);
      const minDaylight = 48;
      const maxGap = Math.max(70, width / 2 - 70);
      const gap = Math.min(composerHalfWidth + minDaylight, maxGap);

      const centerY = height / 2;
      drawBraceGlyph(offCtx, width / 2 - gap, centerY, H, false, strokeW); // "{"
      drawBraceGlyph(offCtx, width / 2 + gap, centerY, H, true, strokeW);  // "}"
    } else {
      // Mobile portrait: base geometry only on width so opening the keyboard
      // (which shrinks viewport height a lot) never moves or shrinks the sparkle.
      // Landscape phones are wide enough that height is the limiting dimension.
      const isLandscapePhone = width >= 520 && width > height;
      const R = Math.max(
        1,
        isLandscapePhone
          ? Math.min(width * 0.30, height * 0.28)
          : width * 0.30
      );
      const strokeW = Math.max(6, R * 0.18);
      const centerY = isLandscapePhone ? height * 0.44 : width * 0.44;
      drawSparkGlyph(offCtx, width / 2, centerY, R, strokeW);
    }

    const data = offCtx.getImageData(0, 0, width, height).data;

    // (1) Ukur luas glyph → spacing adaptif agar jumlah titik ≈ targetCount
    let sampled = 0;
    for (let y = 0; y < height; y += SAMPLE_STEP_PX)
      for (let x = 0; x < width; x += SAMPLE_STEP_PX)
        if (data[(y * width + x) * 4 + 3] > FILL_ALPHA_THRESHOLD) sampled++;
    const glyphArea = sampled * SAMPLE_STEP_PX * SAMPLE_STEP_PX;
    // Mobile sparkle uses a denser grid so the smaller glyph stays legible.
    const minSpacing = isDesktop ? SAMPLE_SPACING_MIN_PX : 3;
    let spacing = Math.sqrt(glyphArea / Math.max(1, targetCount));
    spacing = Math.max(minSpacing, Math.min(SAMPLE_SPACING_MAX_PX, spacing));

    // (2) FILL SAMPLING: satu titik acak per sel grid yang memuat piksel glyph
    const cellMap = new Map<number, { x: number; y: number }>();
    const gkey = (gx: number, gy: number) => gx * 20011 + gy;
    for (let y = 0; y < height; y += SAMPLE_STEP_PX)
      for (let x = 0; x < width; x += SAMPLE_STEP_PX)
        if (data[(y * width + x) * 4 + 3] > FILL_ALPHA_THRESHOLD) {
          const k = gkey(Math.floor(x / spacing), Math.floor(y / spacing));
          if (!cellMap.has(k) || Math.random() < 0.5) cellMap.set(k, { x, y });
        }

    // (3) Pisah sisi kiri/kanan (kontrak: [...left, ...right]) + shuffle dalam sisi
    const mid = width / 2;
    const left: { x: number; y: number }[] = [];
    const right: { x: number; y: number }[] = [];
    for (const p of cellMap.values()) (p.x < mid ? left : right).push(p);
    const shuffle = (arr: { x: number; y: number }[]) => {
      for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = arr[i];
        arr[i] = arr[j];
        arr[j] = t;
      }
    };
    shuffle(left);
    shuffle(right);
    return [...left, ...right];
  }

  // Fallback for custom text shapes (if any)
  const fontSize = Math.max(120, Math.round(height * GLYPH_HEIGHT_RATIO));
  offCtx.font = `700 ${fontSize}px "Geist", "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif`;
  offCtx.textAlign = "center";
  offCtx.textBaseline = "middle";
  offCtx.fillStyle = "#ffffff";
  offCtx.fillText(shapeText, width / 2, height / 2);
  const imageData = offCtx.getImageData(0, 0, width, height);
  const data = imageData.data;
  const candidates: { x: number; y: number }[] = [];

  for (let y = 0; y < height; y += SAMPLE_STEP_PX) {
    for (let x = 0; x < width; x += SAMPLE_STEP_PX) {
      if (data[(y * width + x) * 4 + 3] > 70) {
        candidates.push({ x, y });
      }
    }
  }

  candidates.sort((a, b) => a.y - b.y || a.x - b.x);
  if (candidates.length <= targetCount) return candidates;
  const pts: { x: number; y: number }[] = [];
  const step = candidates.length / targetCount;
  for (let i = 0; i < targetCount; i++) {
    const idx = Math.min(candidates.length - 1, Math.floor(i * step));
    pts.push(candidates[idx]);
  }
  return pts;
}

/**
 * Precomputes constellation edge pairs for stars across the volumetric bracket mesh.
 * Uses spatial nearest-neighbor grid to connect adjacent stars along the stroke without crossing the center gap.
 */
function precomputeConstellationEdges(
  targets: { x: number; y: number }[]
): ConstellationEdge[] {
  const edges: ConstellationEdge[] = [];
  const seen = new Set<string>();
  const minDistSq = 9; // 3px
  const maxDistSq = CONSTELLATION_EDGE_PX * CONSTELLATION_EDGE_PX;
  const cell = CONSTELLATION_EDGE_PX;

  const grid = new Map<number, number[]>();
  const gkey = (gx: number, gy: number) => gx * 20011 + gy;
  for (let i = 0; i < targets.length; i++) {
    const k = gkey(Math.floor(targets[i].x / cell), Math.floor(targets[i].y / cell));
    const arr = grid.get(k);
    if (arr) arr.push(i); else grid.set(k, [i]);
  }

  for (let i = 0; i < targets.length; i++) {
    const p = targets[i];
    const gx = Math.floor(p.x / cell), gy = Math.floor(p.y / cell);
    const neigh: { j: number; d2: number }[] = [];
    for (let ox = -1; ox <= 1; ox++)
      for (let oy = -1; oy <= 1; oy++) {
        const arr = grid.get(gkey(gx + ox, gy + oy));
        if (!arr) continue;
        for (const j of arr) {
          if (j === i) continue;
          const dx = p.x - targets[j].x, dy = p.y - targets[j].y;
          const d2 = dx * dx + dy * dy;
          if (d2 >= minDistSq && d2 <= maxDistSq) neigh.push({ j, d2 });
        }
      }
    neigh.sort((a, b) => a.d2 - b.d2);
    for (let n = 0; n < Math.min(2, neigh.length); n++) {
      const a = Math.min(i, neigh[n].j), b = Math.max(i, neigh[n].j);
      const key = `${a}_${b}`;
      if (!seen.has(key)) { seen.add(key); edges.push({ i: a, j: b }); }
    }
  }
  return edges;
}

/**
 * Creates particles with 3 depth layers for dark mode and crisp pixel dust for light mode.
 */
function createParticles(width: number, height: number, totalCount: number): Particle[] {
  const particles: Particle[] = [];

  for (let i = 0; i < totalCount; i++) {
    const x = Math.random() * width;
    const y = Math.random() * height;

    // Layer distribution: Far (50%), Mid (35%), Near (15%)
    const rand = Math.random();
    let layer: 0 | 1 | 2 = 0;
    if (rand < STAR_LAYERS[0].ratio) {
      layer = 0;
    } else if (rand < STAR_LAYERS[0].ratio + STAR_LAYERS[1].ratio) {
      layer = 1;
    } else {
      layer = 2;
    }

    const layerCfg = STAR_LAYERS[layer];
    const starSize =
      layerCfg.size[0] + Math.random() * (layerCfg.size[1] - layerCfg.size[0]);
    const twinkleBaseOpacity =
      layerCfg.opacity[0] +
      Math.random() * (layerCfg.opacity[1] - layerCfg.opacity[0]);

    const lightCfg = LIGHT_LAYERS[layer];
    const lightSize =
      lightCfg.size[0] + Math.random() * (lightCfg.size[1] - lightCfg.size[0]);
    const lightBaseOpacity =
      lightCfg.opacity[0] +
      Math.random() * (lightCfg.opacity[1] - lightCfg.opacity[0]);

    // Upward atmospheric buoyancy speed (Light mode: Far particles rise slower, Near float slightly faster)
    const lightBuoyancySpeed =
      layer === 0
        ? 0.10 + Math.random() * 0.04
        : layer === 1
        ? 0.16 + Math.random() * 0.06
        : 0.24 + Math.random() * 0.08;

    // Horizontal gentle sway (Light mode: floating dust motes in sunlit air)
    const lightSwayFreq = 0.0007 + Math.random() * 0.0008;
    const lightSwayAmp = 10 + Math.random() * 14; // 10 - 24px gentle horizontal sway
    const lightSwayPhase = Math.random() * Math.PI * 2;

    // Soft optical focal breathing (Light mode)
    const lightBreathFreq = 0.0006 + Math.random() * 0.0007;
    const lightBreathPhase = Math.random() * Math.PI * 2;

    // Near stars twinkle less often (longer period), far stars twinkle more often
    const twinklePeriod =
      layer === 0
        ? 2000 + Math.random() * 2000
        : layer === 1
        ? 3000 + Math.random() * 2500
        : 4500 + Math.random() * 1500;

    const floatFreq = 0.0008 + Math.random() * 0.001;
    const floatAmp = 3 + Math.random() * 5; // 3 - 8px gentle vertical bobbing
    const floatPhase = Math.random() * Math.PI * 2;

    const redIndex = (i * 7 + layer * 3) % FOCUS_RED_PALETTE.length;
    const redConfig = FOCUS_RED_PALETTE[redIndex];

    const blueIndex = (i * 5 + layer * 2) % FOCUS_BLUE_PALETTE.length;
    const blueConfig = FOCUS_BLUE_PALETTE[blueIndex];

    // Varied natural ember size during focus (Light Mode)
    const focusSize =
      Math.random() < 0.22
        ? 2.8 + Math.random() * 0.7
        : 1.8 + Math.random() * 0.9;

    particles.push({
      id: i,
      phase: "DRIFT",
      phaseStartTime: 0,
      baseX: x,
      baseY: y,
      currentX: x,
      currentY: y,
      layer,
      driftSpeed: layerCfg.drift,
      starSize,
      lightSize,
      lightBaseOpacity,
      lightBuoyancySpeed,
      lightSwayFreq,
      lightSwayAmp,
      lightSwayPhase,
      lightBreathFreq,
      lightBreathPhase,
      twinkleBaseOpacity,
      twinklePeriod,
      twinklePhase: Math.random() * Math.PI * 2,
      floatFreq,
      floatAmp,
      floatPhase,
      targetX: x,
      targetY: y,
      targetIndex: -1,
      travelStartX: x,
      travelStartY: y,
      travelT0: 0,
      travelDelay: 0,
      travelDuration: TRAVEL_DURATION_MS,
      holdDuration: HOLD_MS + (Math.random() * 200 - 100), // ~1200ms
      dissolveDuration: DISSOLVE_MS, // 600ms
      dissolveStartOpacity: 0.95,
      returnDuration: RETURN_FADE_MS, // 400ms
      returnTargetOpacity: twinkleBaseOpacity,
      jitterPhase: Math.random() * Math.PI * 2,
      jitterSpeed: 0.0035 + Math.random() * 0.002,
      magOffsetX: 0,
      magOffsetY: 0,
      magVx: 0,
      magVy: 0,
      focusRedHex: redConfig.hex,
      focusRedRgb: redConfig.rgb,
      focusBlueHex: blueConfig.hex,
      focusBlueRgb: blueConfig.rgb,
      focusSize,
      disperseStartX: x,
      disperseStartY: y,
      disperseHomeX: x,
      disperseHomeY: y,
      disperseT0: 0,
      disperseDuration: 750,
      disperseStartOpacity: twinkleBaseOpacity,
      disperseStartSize: starSize,
      disperseStartRgb: blueConfig.rgb,
      currentOpacity: twinkleBaseOpacity,
      currentSize: starSize,
      currentColor: "#0d0d0d",
    });
  }

  return particles;
}

export default function ParticleField({
  isFormed,
  shapeText = "{ }",
}: ParticleFieldProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Sync formed state with RAF loop without remounting canvas
  const isFormedRef = useRef(isFormed);

  useEffect(() => {
    isFormedRef.current = isFormed;
  }, [isFormed]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let particles: Particle[] = [];
    let edges: ConstellationEdge[] = [];
    let currentWidth = 0;
    let currentHeight = 0;
    let dpr = 1;
    // Last canvas fillStyle written. Assigning canvas.width/height resets the whole 2D
    // context state, so this cache is cleared in setupCanvas; otherwise the renderer
    // keeps believing the previous colour is active while the context fell back to black.
    let lastFillStyle = "";

    // Fast lookup for constellation edge endpoints
    const targetToParticleMap: (Particle | null)[] = [];

    // Theme state
    let isSpaceMode = false;
    const colors = {
      primary: "#0d0d0d",
      secondary: "#5d5d65",
    };

    const updateColors = () => {
      isSpaceMode = document.documentElement.classList.contains("dark");
      const comp = getComputedStyle(document.documentElement);
      colors.primary =
        comp.getPropertyValue("--color-text-primary").trim() ||
        (isSpaceMode ? "#f4f4f5" : "#0d0d0d");
      colors.secondary =
        comp.getPropertyValue("--color-text-secondary").trim() ||
        (isSpaceMode ? "#a1a1aa" : "#5d5d65");
    };
    updateColors();

    const themeObserver = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.attributeName === "class" || m.attributeName === "data-theme") {
          updateColors();
        }
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Shooting star state (Dark mode only)
    const shootingStar: ShootingStar = {
      active: false,
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      length: 60,
      duration: 700,
      startTime: 0,
      nextSpawnTime: performance.now() + 4000,
    };

    // Interactive click-spawned shooting stars and falling stardust sparks
    const clickShootingStars: ShootingStar[] = [];
    const activeSparks: StardustSpark[] = [];

    const spawnClickShootingStar = (cursorX: number, cursorY: number) => {
      if (clickShootingStars.length >= 8) return;

      const startY = -40;
      const endY = currentHeight + 60;
      const distY = cursorY - startY;

      // Determine horizontal slant:
      // If cursor is on left half, bias coming from top-left toward bottom-right
      // If cursor is on right half, bias coming from top-right toward bottom-left
      const comesFromLeft =
        cursorX < currentWidth * 0.5 ? Math.random() > 0.2 : Math.random() > 0.8;
      const desiredSlant = (comesFromLeft ? 1 : -1) * (0.35 + Math.random() * 0.30);

      let startX = cursorX - desiredSlant * distY;
      // Clamp startX to remain inside the upper boundary of the screen [20, currentWidth - 20]
      startX = Math.max(20, Math.min(currentWidth - 20, startX));

      // Recompute exact slant so line passes PRECISELY through the clicked cursor point
      const actualSlant = (cursorX - startX) / (cursorY - startY);
      const endX = cursorX + actualSlant * (endY - cursorY);

      const totalDx = endX - startX;
      const totalDy = endY - startY;
      const totalDist = Math.hypot(totalDx, totalDy) || 1;

      // Swift speed: ~22-28 px/frame so it takes ~650-850ms to cross the entire screen
      const speed = 22 + Math.random() * 6;
      const duration = (totalDist / (speed * 60)) * 1000;

      clickShootingStars.push({
        active: true,
        startX,
        startY,
        endX,
        endY,
        totalDx,
        totalDy,
        cursorX,
        cursorY,
        cursorReached: false,
        x: startX,
        y: startY,
        vx: (totalDx / totalDist) * speed,
        vy: (totalDy / totalDist) * speed,
        length: 90 + Math.random() * 45, // 90 - 135px luminous tail
        duration: Math.max(600, Math.min(950, duration)),
        startTime: performance.now(),
      });
    };

    // Interactive Magnetic Gravity Well (Light Mode click gravitational lens)
    const activeWells: GravityWell[] = [];

    const spawnGravityWell = (clickX: number, clickY: number) => {
      if (activeWells.length >= 4) {
        activeWells.shift();
      }
      activeWells.push({
        x: clickX,
        y: clickY,
        startTime: performance.now(),
        duration: 720,
        radius: 155,
      });
    };

    let targets: { x: number; y: number }[] = [];
    let recruitAccumulator = 0;
    let targetStep = 0;

    // Setup and resize canvas
    const setupCanvas = (width: number, height: number) => {
      if (width <= 0 || height <= 0) return;
      const oldWidth = currentWidth || width;
      const oldHeight = currentHeight || height;
      currentWidth = width;
      currentHeight = height;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      // Recreating the backing store resets fillStyle/globalAlpha/transform to defaults.
      lastFillStyle = "";

      const isDesktop = width >= 768;
      const totalCount = isDesktop ? TOTAL_PARTICLES_DESKTOP : TOTAL_PARTICLES_MOBILE;
      const targetCount = isDesktop ? TARGET_COUNT_DESKTOP : TARGET_COUNT_MOBILE;

      targets = sampleTargetPoints(width, height, targetCount, shapeText);
      edges = precomputeConstellationEdges(targets);

      if (particles.length === 0) {
        // ONE SINGLE POOL: All particles are born as ambient background drifters
        particles = createParticles(width, height, totalCount);
      } else {
        const widthChanged = Math.abs(width - oldWidth) > 1;
        const scaleX = widthChanged ? width / oldWidth : 1;
        const scaleY = widthChanged ? height / oldHeight : 1;

        for (const p of particles) {
          p.baseX = Math.min(width, Math.max(0, p.baseX * scaleX));
          p.currentX = Math.min(width, Math.max(0, p.currentX * scaleX));
          // Height-only changes come from mobile browser bars / the keyboard.
          // Keep particles in place instead of squashing them into the top area.
          if (widthChanged) {
            p.baseY = Math.min(height, Math.max(0, p.baseY * scaleY));
            p.currentY = Math.min(height, Math.max(0, p.currentY * scaleY));
          }
          if (p.targetIndex >= 0 && targets[p.targetIndex]) {
            p.targetX = targets[p.targetIndex].x;
            p.targetY = targets[p.targetIndex].y;
          }
        }
      }
    };

    const measureAndInit = () => {
      const w = Math.floor(container.clientWidth || window.innerWidth);
      const h = Math.floor(container.clientHeight || window.innerHeight);
      if (w > 0 && h > 0) {
        setupCanvas(w, h);
      }
    };
    measureAndInit();

    // Resize is applied inside the RAF loop before drawing so the canvas backing
    // store always matches its CSS box (no stretched frame while the keyboard opens).
    let pendingResize: { width: number; height: number } | null = null;

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (width > 0 && height > 0) {
          if (
            Math.abs(width - currentWidth) > 8 ||
            Math.abs(height - currentHeight) > 8
          ) {
            pendingResize = {
              width: Math.floor(width),
              height: Math.floor(height),
            };
          }
        }
      }
    });
    resizeObserver.observe(container);

    // ========================================================================
    // MAIN RAF RENDER LOOP (Butter-smooth 60/120/144 FPS Delta-Time Normalized)
    // ========================================================================
    let lastRenderTime = 0;
    let focusBlend = 0;
    let wasFormed = false;
    let lastBlurTime = 0;

    // Shared dot renderer: one culled, state-diffed draw call per particle.
    // fillStyle and globalAlpha are only touched when they actually change, which
    // removes thousands of redundant canvas state writes per frame.
    const TAU = Math.PI * 2;
    const drawParticleDot = (p: Particle) => {
      const alpha = p.currentOpacity;
      if (alpha <= 0.01) return;

      const x = p.currentX + p.magOffsetX;
      const y = p.currentY + p.magOffsetY;
      if (x < -8 || y < -8 || x > currentWidth + 8 || y > currentHeight + 8) return;

      ctx.globalAlpha = alpha > 1 ? 1 : alpha;
      if (p.currentColor !== lastFillStyle) {
        ctx.fillStyle = p.currentColor;
        lastFillStyle = p.currentColor;
      }

      const size = p.currentSize;
      if (size <= QUAD_DOT_MAX_SIZE) {
        ctx.fillRect(x - size * 0.5, y - size * 0.5, size, size);
      } else {
        ctx.beginPath();
        ctx.arc(x, y, size * 0.5, 0, TAU);
        ctx.fill();
      }
    };

    const render = (time: number) => {
      if (!lastRenderTime) lastRenderTime = time;
      const deltaMs = time - lastRenderTime;

      // High-refresh guard: on 120/144 Hz displays every other frame is skipped so the
      // particle physics does not run twice as often for no visible gain. Displays at
      // 60-85 Hz are unaffected.
      if (deltaMs < HIGH_REFRESH_SKIP_MS) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      lastRenderTime = time;

      // A theme switch snapshots the page and sweeps a clip-path over it. The field keeps
      // animating underneath and competes with that sweep for main-thread frames, so it is
      // paused for the ~400 ms the transition attribute is present.
      if (document.documentElement.hasAttribute("data-theme-transition")) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      if (pendingResize) {
        const next = pendingResize;
        pendingResize = null;
        if (
          Math.abs(next.width - currentWidth) > 8 ||
          Math.abs(next.height - currentHeight) > 8
        ) {
          setupCanvas(next.width, next.height);
        }
      }

      // Normalized delta time: 1.0 at standard 60 FPS (16.667ms).
      // Clamped between 0.1 and 2.0 to guard against browser tab switches or sudden lag spikes.
      const dt = Math.min(Math.max(deltaMs / 16.6667, 0.1), 2.0);

      const formed = isFormedRef.current;

      // Smooth focus color blend transition (0.0 to 1.0)
      if (formed) {
        focusBlend = Math.min(1.0, focusBlend + 0.05 * dt);
      } else {
        focusBlend = Math.max(0.0, focusBlend - 0.04 * dt);
      }

      // ----------------------------------------------------------------------
      // INITIAL BURST WHEN FOCUS FLIPS TRUE (Debounced > 1000ms after blur)
      // Recruits BURST_COUNT = 45 drifters nearest to the glyph bounding centers
      // ----------------------------------------------------------------------
      if (formed && !wasFormed) {
        wasFormed = true;
        const timeSinceBlur = lastBlurTime === 0 ? Infinity : time - lastBlurTime;
        const canBurst = timeSinceBlur >= 1000;

        if (canBurst && targets.length > 0) {
          const halfCount = Math.floor(targets.length / 2);

          // Gather all DRIFT particles from reservoir
          const driftersWithDist: { particle: Particle }[] = [];
          for (let i = 0; i < particles.length; i++) {
            const p = particles[i];
            if (p.phase === "DRIFT") {
              driftersWithDist.push({ particle: p });
            }
          }

          const isDesktop = currentWidth >= 768;
          const burstLimit = isDesktop ? BURST_COUNT : Math.round(BURST_COUNT * 0.5);
          const reserveFloor = Math.floor(particles.length * BACKGROUND_RESERVE_RATIO);
          const burstTotal = Math.min(
            burstLimit,
            Math.max(0, driftersWithDist.length - reserveFloor)
          );

          for (let k = 0; k < burstTotal; k++) {
            const randIdx = Math.floor(Math.random() * driftersWithDist.length);
            const { particle: p } = driftersWithDist[randIdx];
            driftersWithDist[randIdx] = driftersWithDist[driftersWithDist.length - 1];
            driftersWithDist.pop();

            // Stagger delay acak 0-250ms per partikel supaya tetap terlihat sebagai aliran
            const delay =
              BURST_STAGGER_MS[0] +
              Math.random() * (BURST_STAGGER_MS[1] - BURST_STAGGER_MS[0]);

            // Round-robin target with left/right bracket alternation and uniform height stride
            const isLeft = targetStep % 2 === 0;
            // Target arrays are already shuffled per side; walk them sequentially so
            // every target is visited regardless of halfCount's factors.
            const sideStep = Math.floor(targetStep / 2) % halfCount;
            const targetIdx = isLeft ? sideStep : halfCount + sideStep;
            targetStep++;

            // Precise target sitting on the spine: TARGET_JITTER_PX = 1.0
            const jitterX = (Math.random() * 2 - 1) * TARGET_JITTER_PX;
            const jitterY = (Math.random() * 2 - 1) * TARGET_JITTER_PX;

            p.phase = "TRAVEL";
            p.travelStartX = p.currentX;
            p.travelStartY = p.currentY;
            p.travelT0 = time;
            p.travelDelay = delay;
            p.travelDuration = TRAVEL_DURATION_MS;
            p.targetX = targets[targetIdx].x + jitterX;
            p.targetY = targets[targetIdx].y + jitterY;
            p.targetIndex = targetIdx;
          }
        }
        recruitAccumulator = 0;
      } else if (!formed && wasFormed) {
        wasFormed = false;
        lastBlurTime = time;

        // BUBAR = PARTIKEL PULANG (fase baru DISPERSE)
        // SEMUA partikel berfase TRAVEL, HOLD, DISSOLVE langsung pindah ke DISPERSE
        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          if (p.phase === "TRAVEL" || p.phase === "HOLD" || p.phase === "DISSOLVE") {
            p.phase = "DISPERSE";
            p.disperseStartX = p.currentX;
            p.disperseStartY = p.currentY;
            p.disperseHomeX = p.baseX;
            p.disperseHomeY = p.baseY;
            p.disperseT0 = time + Math.random() * 200; // stagger acak 0-200ms
            p.disperseDuration = 750; // 750ms
            p.disperseStartOpacity = p.currentOpacity;
            p.disperseStartSize = p.currentSize;
            p.disperseStartRgb = isSpaceMode ? [...p.focusBlueRgb] : [...p.focusRedRgb];
            p.targetIndex = -1; // Lepas target agar constellation edges meluruh
          }
        }
      }

      // ----------------------------------------------------------------------
      // CONTINUOUS STEADY-STATE RECRUITMENT TICKER (Active only when formed)
      // RECRUIT_INTERVAL_MS = 80, K = 2, ACAK (random selection for ambient fountain)
      // ----------------------------------------------------------------------
      if (formed && targets.length > 0) {
        recruitAccumulator += deltaMs;
        while (recruitAccumulator >= RECRUIT_INTERVAL_MS) {
          recruitAccumulator -= RECRUIT_INTERVAL_MS;

          // Collect available drifters from reservoir
          const drifters: Particle[] = [];
          for (let i = 0; i < particles.length; i++) {
            if (particles[i].phase === "DRIFT") {
              drifters.push(particles[i]);
            }
          }

          if (drifters.length > 0) {
            const K = currentWidth >= 768 ? RECRUIT_BATCH_DESKTOP : RECRUIT_BATCH_MOBILE;
            const reserveFloor = Math.floor(particles.length * BACKGROUND_RESERVE_RATIO);
            const recruitBudget = Math.max(0, drifters.length - reserveFloor);
            const recruitCount = Math.min(K, recruitBudget);
            const halfCount = Math.floor(targets.length / 2);

            for (let k = 0; k < recruitCount; k++) {
              const randIdx = Math.floor(Math.random() * drifters.length);
              const p = drifters[randIdx];
              drifters[randIdx] = drifters[drifters.length - 1];
              drifters.pop();

              const isLeft = targetStep % 2 === 0;
              const sideStep = Math.floor(targetStep / 2) % halfCount;
              const targetIdx = isLeft ? sideStep : halfCount + sideStep;
              targetStep++;

              const jitterX = (Math.random() * 2 - 1) * TARGET_JITTER_PX;
              const jitterY = (Math.random() * 2 - 1) * TARGET_JITTER_PX;

              p.phase = "TRAVEL";
              p.travelStartX = p.currentX;
              p.travelStartY = p.currentY;
              p.travelT0 = time;
              p.travelDelay = 0;
              p.travelDuration = TRAVEL_DURATION_MS;
              p.targetX = targets[targetIdx].x + jitterX;
              p.targetY = targets[targetIdx].y + jitterY;
              p.targetIndex = targetIdx;
            }
          }

          if (recruitAccumulator > RECRUIT_INTERVAL_MS * 3) {
            recruitAccumulator = 0;
            break;
          }
        }
      } else {
        recruitAccumulator = 0;
      }

      // Clear canvas buffer
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.scale(dpr, dpr);

      if (particles.length === 0) {
        measureAndInit();
      }

      // Reset target-to-particle map for constellation edge rendering
      targetToParticleMap.length = 0;

      // ----------------------------------------------------------------------
      // 1. UPDATE PARTICLES PHYSICS & RENDER VALUES
      // ----------------------------------------------------------------------
      const ambientDim = 1 - 0.15 * focusBlend; // Redupkan ambient 15% saat formed

      // Spring damping is frame-constant, so it is resolved once per frame instead of
      // twice per particle (Math.pow is expensive at 1700 particles x 60 fps).
      const dampVx = Math.pow(0.84, dt);
      const dampOffset = Math.pow(0.88, dt);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        switch (p.phase) {
          case "DRIFT": {
            // Ambient drifter motion (Cosmic drift / atmospheric buoyancy)
            if (isSpaceMode) {
              p.baseX += p.driftSpeed * dt;
              if (p.baseX > currentWidth + 24) {
                p.baseX -= currentWidth + 48;
              }
              p.currentX = p.baseX;
              p.currentY =
                p.baseY + Math.sin(time * p.floatFreq + p.floatPhase) * p.floatAmp;

              const twinkleDelta =
                Math.sin((time * (Math.PI * 2)) / p.twinklePeriod + p.twinklePhase) * 0.2;
              p.currentOpacity = p.twinkleBaseOpacity * (1 + twinkleDelta) * ambientDim;
              p.currentSize = p.starSize;
              p.currentColor = colors.primary;
            } else {
              p.baseY -= p.lightBuoyancySpeed * dt;
              if (p.baseY < -24) {
                p.baseY += currentHeight + 48;
              }
              const lightSwayX =
                Math.sin(time * p.lightSwayFreq + p.lightSwayPhase) * p.lightSwayAmp;
              p.currentX = p.baseX + lightSwayX;
              p.currentY = p.baseY;

              const breath = Math.sin(time * p.lightBreathFreq + p.lightBreathPhase);
              p.currentSize = p.lightSize * (1 + breath * 0.14);
              p.currentOpacity = p.lightBaseOpacity * (1 + breath * 0.10) * ambientDim;

              if (focusBlend > 0.02) {
                const r = Math.round(13 + (p.focusRedRgb[0] - 13) * focusBlend * 0.4);
                const g = Math.round(13 + (p.focusRedRgb[1] - 13) * focusBlend * 0.4);
                const b = Math.round(13 + (p.focusRedRgb[2] - 13) * focusBlend * 0.4);
                p.currentColor = `rgb(${r}, ${g}, ${b})`;
              } else {
                p.currentColor = colors.primary;
              }
            }
            break;
          }

          case "TRAVEL": {
            const baseSize = isSpaceMode ? p.starSize : p.lightSize;
            const holdSize = isSpaceMode ? p.starSize + 0.9 : p.lightSize + 0.7;
            const baseOp = isSpaceMode ? p.twinkleBaseOpacity : p.lightBaseOpacity;

            const elapsed = time - p.travelT0 - p.travelDelay;

            if (elapsed <= 0) {
              // Stagger delay waiting: remains visibly at ambient drift position
              p.currentX = p.travelStartX;
              p.currentY = p.travelStartY;
              p.currentOpacity = baseOp * ambientDim;
              p.currentSize = baseSize;
              p.currentColor = colors.primary;
            } else {
              // Fixed-duration flight tween with easeOutCubic: 1 - (1 - t)^3
              const t = Math.min(1.0, elapsed / p.travelDuration);
              const ease = 1 - Math.pow(1 - t, 3);

              p.currentX = p.travelStartX + (p.targetX - p.travelStartX) * ease;
              p.currentY = p.travelStartY + (p.targetY - p.travelStartY) * ease;
              p.currentOpacity = baseOp + (1.0 - baseOp) * ease;
              p.currentSize = baseSize + (holdSize - baseSize) * ease;

              if (isSpaceMode) {
                const r = Math.round(244 + (p.focusBlueRgb[0] - 244) * ease);
                const g = Math.round(244 + (p.focusBlueRgb[1] - 244) * ease);
                const b = Math.round(245 + (p.focusBlueRgb[2] - 245) * ease);
                p.currentColor = `rgb(${r}, ${g}, ${b})`;
              } else {
                const r = Math.round(13 + (p.focusRedRgb[0] - 13) * ease);
                const g = Math.round(13 + (p.focusRedRgb[1] - 13) * ease);
                const b = Math.round(13 + (p.focusRedRgb[2] - 13) * ease);
                p.currentColor = `rgb(${r}, ${g}, ${b})`;
              }

              if (t >= 1.0) {
                p.phase = "HOLD";
                p.phaseStartTime = time;
                p.currentX = p.targetX;
                p.currentY = p.targetY;
                p.currentOpacity = 1.0;
                p.currentSize = holdSize;
                p.currentColor = isSpaceMode ? p.focusBlueHex : p.focusRedHex;
              }
            }
            break;
          }

          case "HOLD": {
            const holdSize = isSpaceMode ? p.starSize + 0.9 : p.lightSize + 0.7;

            // Crisp living micro-jitter <= 0.5px (HOLD_JITTER_PX = 0.5)
            const jx = Math.sin(time * p.jitterSpeed + p.jitterPhase) * HOLD_JITTER_PX;
            const jy = Math.cos(time * (p.jitterSpeed * 1.2) + p.jitterPhase) * HOLD_JITTER_PX;
            p.currentX = p.targetX + jx;
            p.currentY = p.targetY + jy;

            p.currentOpacity = 1.0;
            p.currentSize = holdSize;
            p.currentColor = isSpaceMode ? p.focusBlueHex : p.focusRedHex;

            if (p.targetIndex >= 0) {
              targetToParticleMap[p.targetIndex] = p;
            }

            // Steady-state continuous fountain cycle while formed: HOLD -> DISSOLVE
            if (time - p.phaseStartTime >= p.holdDuration) {
              p.phase = "DISSOLVE";
              p.phaseStartTime = time;
              p.dissolveStartOpacity = 1.0;
            }
            break;
          }

          case "DISSOLVE": {
            const baseSize = isSpaceMode ? p.starSize : p.lightSize;
            const holdSize = isSpaceMode ? p.starSize + 0.9 : p.lightSize + 0.7;

            const elapsed = time - p.phaseStartTime;
            const progress = Math.min(1.0, elapsed / p.dissolveDuration);

            const jx =
              Math.sin(time * p.jitterSpeed + p.jitterPhase) * (HOLD_JITTER_PX * (1 - progress));
            const jy =
              Math.cos(time * (p.jitterSpeed * 1.2) + p.jitterPhase) *
              (HOLD_JITTER_PX * (1 - progress));
            p.currentX = p.targetX + jx;
            p.currentY = p.targetY + jy;

            p.currentOpacity = Math.max(0, 1.0 * (1 - progress));
            p.currentSize = holdSize + (baseSize - holdSize) * progress;
            p.currentColor = isSpaceMode ? p.focusBlueHex : p.focusRedHex;

            if (p.targetIndex >= 0 && p.currentOpacity > 0.15) {
              targetToParticleMap[p.targetIndex] = p;
            }

            if (progress >= 1.0 || p.currentOpacity <= 0) {
              p.phase = "RETURN";
              p.phaseStartTime = time;
              p.baseX = Math.random() * currentWidth;
              p.baseY = Math.random() * currentHeight;
              p.currentX = p.baseX;
              p.currentY = p.baseY;
              p.currentOpacity = 0;
              p.currentSize = baseSize;
              p.targetIndex = -1;
              p.returnTargetOpacity = isSpaceMode ? p.twinkleBaseOpacity : p.lightBaseOpacity;
            }
            break;
          }

          case "RETURN": {
            const baseSize = isSpaceMode ? p.starSize : p.lightSize;

            if (isSpaceMode) {
              p.baseX += p.driftSpeed * dt;
              if (p.baseX > currentWidth + 24) {
                p.baseX -= currentWidth + 48;
              }
              p.currentX = p.baseX;
              p.currentY =
                p.baseY + Math.sin(time * p.floatFreq + p.floatPhase) * p.floatAmp;
            } else {
              p.baseY -= p.lightBuoyancySpeed * dt;
              if (p.baseY < -24) {
                p.baseY += currentHeight + 48;
              }
              const lightSwayX =
                Math.sin(time * p.lightSwayFreq + p.lightSwayPhase) * p.lightSwayAmp;
              p.currentX = p.baseX + lightSwayX;
              p.currentY = p.baseY;
            }

            const elapsed = time - p.phaseStartTime;
            const progress = Math.min(1.0, elapsed / p.returnDuration);
            p.currentOpacity = (p.returnTargetOpacity * progress) * ambientDim;
            p.currentSize = baseSize;
            p.currentColor = colors.primary;

            if (progress >= 1.0) {
              p.phase = "DRIFT";
              p.phaseStartTime = time;
            }
            break;
          }

          case "DISPERSE": {
            const baseSize = isSpaceMode ? p.starSize : p.lightSize;
            const ambientBaseOpacity = isSpaceMode ? p.twinkleBaseOpacity : p.lightBaseOpacity;
            const elapsed = time - p.disperseT0;

            if (elapsed <= 0) {
              // Stagger delay waiting: remain at last position with tiny living flutter
              const jx = Math.sin(time * p.jitterSpeed + p.jitterPhase) * 0.3;
              const jy = Math.cos(time * (p.jitterSpeed * 1.2) + p.jitterPhase) * 0.3;
              p.currentX = p.disperseStartX + jx;
              p.currentY = p.disperseStartY + jy;
              p.currentOpacity = p.disperseStartOpacity;
              p.currentSize = p.disperseStartSize;
              p.currentColor = isSpaceMode ? p.focusBlueHex : p.focusRedHex;
            } else {
              const t = Math.min(1.0, elapsed / p.disperseDuration);
              // easeInOutCubic: t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
              const ease =
                t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

              // Posisi = lerp(start, home, ease) — partikel TERBANG kembali ke background
              p.currentX = p.disperseStartX + (p.disperseHomeX - p.disperseStartX) * ease;
              p.currentY = p.disperseStartY + (p.disperseHomeY - p.disperseStartY) * ease;

              // Opacity = lerp(startOpacity, ambientBaseOpacity layer-nya, t)
              p.currentOpacity =
                p.disperseStartOpacity + (ambientBaseOpacity - p.disperseStartOpacity) * t;

              // Size = lerp(startSize, baseSize, t)
              p.currentSize = p.disperseStartSize + (baseSize - p.disperseStartSize) * t;

              // Warna = lerp rgb focusColor -> rgb ambient token (primary)
              const targetRgb: [number, number, number] = isSpaceMode
                ? [244, 244, 245]
                : [13, 13, 13];
              const r = Math.round(
                p.disperseStartRgb[0] + (targetRgb[0] - p.disperseStartRgb[0]) * t
              );
              const g = Math.round(
                p.disperseStartRgb[1] + (targetRgb[1] - p.disperseStartRgb[1]) * t
              );
              const b = Math.round(
                p.disperseStartRgb[2] + (targetRgb[2] - p.disperseStartRgb[2]) * t
              );
              p.currentColor = `rgb(${r}, ${g}, ${b})`;

              if (t >= 1.0) {
                p.baseX = p.disperseHomeX;
                p.baseY = p.disperseHomeY;
                p.currentX = p.baseX;
                p.currentY = p.baseY;
                p.phase = "DRIFT";
                p.phaseStartTime = time;
                p.currentOpacity = ambientBaseOpacity;
                p.currentSize = baseSize;
                p.currentColor = colors.primary;
              }
            }
            break;
          }
        }

        // Apply magnetic spring damping with dt (Light Mode)
        if (p.magOffsetX !== 0 || p.magOffsetY !== 0 || p.magVx !== 0 || p.magVy !== 0) {
          p.magOffsetX += p.magVx * dt;
          p.magOffsetY += p.magVy * dt;
          p.magVx *= dampVx;
          p.magVy *= dampVx;
          p.magOffsetX *= dampOffset;
          p.magOffsetY *= dampOffset;
          if (Math.abs(p.magOffsetX) < 0.04 && Math.abs(p.magVx) < 0.04) {
            p.magOffsetX = 0;
            p.magVx = 0;
          }
          if (Math.abs(p.magOffsetY) < 0.04 && Math.abs(p.magVy) < 0.04) {
            p.magOffsetY = 0;
            p.magVy = 0;
          }
        }
      }

      // ----------------------------------------------------------------------
      // PASS 1: Render background & dispersing particles (DRIFT, RETURN, DISPERSE)
      // ----------------------------------------------------------------------
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.phase === "DRIFT" || p.phase === "RETURN" || p.phase === "DISPERSE") {
          drawParticleDot(p);
        }
      }

      // ----------------------------------------------------------------------
      // 2. CONSTELLATION EDGES (Dark Mode Only, Formed State)
      // Only draw edge between adjacent stars on the bracket (distance <= 28px and in HOLD/DISSOLVE state)
      // ----------------------------------------------------------------------
      if (isSpaceMode && edges.length > 0) {
        ctx.save();
        ctx.lineWidth = 1;
        ctx.strokeStyle = "#38bdf8"; // Luminous celestial cyan/sky blue edge

        const maxDistSq = CONSTELLATION_EDGE_PX * CONSTELLATION_EDGE_PX;

        for (let e = 0; e < edges.length; e++) {
          const edge = edges[e];
          const pA = targetToParticleMap[edge.i];
          const pB = targetToParticleMap[edge.j];

          if (
            pA &&
            pB &&
            (pA.phase === "HOLD" || pA.phase === "DISSOLVE") &&
            (pB.phase === "HOLD" || pB.phase === "DISSOLVE") &&
            pA.currentOpacity > 0.15 &&
            pB.currentOpacity > 0.15
          ) {
            const dx = pA.currentX - pB.currentX;
            const dy = pA.currentY - pB.currentY;
            const distSq = dx * dx + dy * dy;

            if (distSq <= maxDistSq) {
              const edgeAlpha =
                CONSTELLATION_EDGE_OPACITY * Math.min(pA.currentOpacity, pB.currentOpacity);

              if (edgeAlpha > 0.01) {
                ctx.globalAlpha = edgeAlpha;
                ctx.beginPath();
                ctx.moveTo(pA.currentX, pA.currentY);
                ctx.lineTo(pB.currentX, pB.currentY);
                ctx.stroke();
              }
            }
          }
        }
        ctx.restore();
      }

      // ----------------------------------------------------------------------
      // PASS 2: Render focus bracket particles (TRAVEL, HOLD, DISSOLVE)
      // Bracket shape is always cleanly layered above ambient background noise!
      // ----------------------------------------------------------------------
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.phase === "TRAVEL" || p.phase === "HOLD" || p.phase === "DISSOLVE") {
          drawParticleDot(p);
        }
      }

      // ----------------------------------------------------------------------
      // 3. SHOOTING STARS & STARDUST SPARKS (Dark Mode Only)
      // ----------------------------------------------------------------------
      if (isSpaceMode && !prefersReducedMotion && !document.hidden) {
        // A. Rare Ambient Shooting Star
        if (!shootingStar.active && time >= shootingStar.nextSpawnTime!) {
          shootingStar.active = true;
          shootingStar.x = Math.random() * currentWidth;
          shootingStar.y = Math.random() * (currentHeight * 0.2); // Top 20%
          const speed = 8 + Math.random() * 4; // 8 - 12 px/frame
          const goRight = Math.random() > 0.5;
          const angle = (Math.PI / 180) * (30 + Math.random() * 25);
          shootingStar.vx = (goRight ? 1 : -1) * Math.cos(angle) * speed;
          shootingStar.vy = Math.sin(angle) * speed;
          shootingStar.length = 50 + Math.random() * 20; // ~60px
          shootingStar.duration = 650 + Math.random() * 150; // ~700ms
          shootingStar.startTime = time;
        }

        if (shootingStar.active) {
          const elapsed = time - shootingStar.startTime;

          if (elapsed > shootingStar.duration) {
            shootingStar.active = false;
            shootingStar.nextSpawnTime =
              time +
              SHOOTING_INTERVAL_MS[0] +
              Math.random() * (SHOOTING_INTERVAL_MS[1] - SHOOTING_INTERVAL_MS[0]);
          } else {
            const progress = elapsed / shootingStar.duration;
            shootingStar.x += shootingStar.vx;
            shootingStar.y += shootingStar.vy;

            // Tail coordinates pointing backwards
            const velMag = Math.hypot(shootingStar.vx, shootingStar.vy) || 1;
            const tailX = shootingStar.x - (shootingStar.vx / velMag) * shootingStar.length;
            const tailY = shootingStar.y - (shootingStar.vy / velMag) * shootingStar.length;

            const fade = progress < 0.2 ? progress / 0.2 : 1 - (progress - 0.2) / 0.8;
            const headAlpha = 0.9 * fade;
            const tailAlpha = 0.5 * fade;

            // Tail: linear alpha gradient 0.5 -> 0
            const grad = ctx.createLinearGradient(
              shootingStar.x,
              shootingStar.y,
              tailX,
              tailY
            );
            grad.addColorStop(0, `rgba(244, 244, 245, ${tailAlpha})`);
            grad.addColorStop(1, "rgba(244, 244, 245, 0)");

            ctx.save();
            ctx.beginPath();
            ctx.moveTo(shootingStar.x, shootingStar.y);
            ctx.lineTo(tailX, tailY);
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Head: 1.5px fillRect opacity 0.9
            ctx.fillStyle = colors.primary;
            ctx.globalAlpha = headAlpha;
            ctx.fillRect(shootingStar.x - 0.75, shootingStar.y - 0.75, 1.5, 1.5);
            ctx.restore();
          }
        }

        // B. Interactive Click-Spawned Shooting Stars
        for (let idx = clickShootingStars.length - 1; idx >= 0; idx--) {
          const star = clickShootingStars[idx];
          const elapsed = time - star.startTime;

          if (elapsed >= star.duration) {
            clickShootingStars.splice(idx, 1);
            continue;
          }

          const progress = elapsed / star.duration;

          // Trajectory from top to bottom passing through cursor
          if (
            star.startX !== undefined &&
            star.totalDx !== undefined &&
            star.totalDy !== undefined &&
            star.startY !== undefined
          ) {
            star.x = star.startX + star.totalDx * progress;
            star.y = star.startY + star.totalDy * progress;
          } else {
            star.x += star.vx;
            star.y += star.vy;
          }

          // Trigger flurry of stardust sparks when shooting star reaches the clicked cursor point!
          if (
            !star.cursorReached &&
            star.cursorY !== undefined &&
            star.cursorX !== undefined &&
            star.y >= star.cursorY
          ) {
            star.cursorReached = true;
            for (let k = 0; k < 8; k++) {
              const burstAngle = Math.random() * Math.PI * 2;
              const burstSpeed = 1.0 + Math.random() * 2.5;
              activeSparks.push({
                x: star.cursorX + (Math.random() - 0.5) * 6,
                y: star.cursorY + (Math.random() - 0.5) * 6,
                vx: Math.cos(burstAngle) * burstSpeed,
                vy: Math.sin(burstAngle) * burstSpeed * 0.6 + 0.8,
                size: 1.2 + Math.random() * 1.5,
                alpha: 0.95,
                decay: 0.02 + Math.random() * 0.018,
                color: Math.random() > 0.25 ? "#ffffff" : "#f4f4f5",
              });
            }
          }

          // Continuously shed falling stardust sparks along the meteor trajectory
          if (activeSparks.length < 60 && Math.random() > 0.35) {
            activeSparks.push({
              x: star.x + (Math.random() - 0.5) * 3,
              y: star.y + (Math.random() - 0.5) * 3,
              vx: -star.vx * 0.08 + (Math.random() - 0.5) * 1.2,
              vy: star.vy * 0.05 + Math.random() * 1.0,
              size: 1.0 + Math.random() * 1.3,
              alpha: 0.9,
              decay: 0.025 + Math.random() * 0.02,
              color: Math.random() > 0.3 ? "#ffffff" : "#f4f4f5",
            });
          }

          const dx = star.totalDx !== undefined ? star.totalDx : star.vx;
          const dy = star.totalDy !== undefined ? star.totalDy : star.vy;
          const velMag = Math.hypot(dx, dy) || 1;
          const tailX = star.x - (dx / velMag) * star.length;
          const tailY = star.y - (dy / velMag) * star.length;

          // Fade in at top, stay bright through cursor, fade out near bottom
          const fade =
            progress < 0.10
              ? progress / 0.10
              : progress > 0.85
              ? (1 - progress) / 0.15
              : 1.0;
          const headAlpha = 0.98 * fade;
          const tailAlpha = 0.70 * fade;

          const grad = ctx.createLinearGradient(star.x, star.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 255, 255, ${tailAlpha})`);
          grad.addColorStop(0.3, `rgba(244, 244, 245, ${tailAlpha * 0.6})`);
          grad.addColorStop(1, "rgba(244, 244, 245, 0)");

          ctx.save();
          ctx.beginPath();
          ctx.moveTo(star.x, star.y);
          ctx.lineTo(tailX, tailY);
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.stroke();

          // Luminous meteor head
          ctx.fillStyle = "#ffffff";
          ctx.globalAlpha = headAlpha;
          ctx.fillRect(star.x - 1.1, star.y - 1.1, 2.2, 2.2);
          ctx.restore();
        }

        // C. Cascading Falling Stardust Sparks ("Partikel Jatuh")
        for (let s = activeSparks.length - 1; s >= 0; s--) {
          const sp = activeSparks[s];
          sp.x += sp.vx;
          sp.y += sp.vy;
          sp.vy += 0.045; // Gentle gravity pulling sparks downward
          sp.vx *= 0.98; // Air resistance
          sp.alpha -= sp.decay;

          if (sp.alpha <= 0.01) {
            activeSparks.splice(s, 1);
            continue;
          }

          ctx.save();
          ctx.globalAlpha = Math.max(0, sp.alpha);
          ctx.fillStyle = sp.color;
          ctx.fillRect(sp.x, sp.y, sp.size, sp.size);
          ctx.restore();
        }
      }

      // ----------------------------------------------------------------------
      // 4. MAGNETIC GRAVITY WELL (Light Mode Only, Interactive)
      // ----------------------------------------------------------------------
      if (!isSpaceMode && !prefersReducedMotion && activeWells.length > 0) {
        for (let w = activeWells.length - 1; w >= 0; w--) {
          const well = activeWells[w];
          const elapsed = time - well.startTime;

          if (elapsed >= well.duration) {
            activeWells.splice(w, 1);
            continue;
          }

          const progress = elapsed / well.duration; // 0.0 to 1.0

          // A. Physics Attraction & Elastic Rebound
          // Phase 1 (0.00 -> 0.32): Swift inward gravitational suction
          // Phase 2 (0.32 -> 0.70): Elastic spring rebound kick outward
          const isAttracting = progress < 0.32;
          const isRebounding = progress >= 0.32 && progress < 0.70;

          if (isAttracting || isRebounding) {
            for (let i = 0; i < particles.length; i++) {
              const p = particles[i];
              const formResistance = p.phase === "HOLD" ? 0.05 : 1.0;

              const px = p.currentX + p.magOffsetX;
              const py = p.currentY + p.magOffsetY;
              const dx = well.x - px;
              const dy = well.y - py;
              const dist = Math.hypot(dx, dy);

              if (dist < well.radius && dist > 1) {
                const normX = dx / dist;
                const normY = dy / dist;
                const proximity = Math.cos((dist / well.radius) * (Math.PI * 0.5));

                if (isAttracting) {
                  const tNorm = progress / 0.32;
                  const pullCurve = Math.sin(tNorm * Math.PI);
                  const force = pullCurve * proximity * 3.4 * formResistance;
                  p.magVx += normX * force;
                  p.magVy += normY * force;
                } else if (isRebounding) {
                  const tNorm = (progress - 0.32) / 0.38;
                  const reboundCurve = Math.sin(tNorm * Math.PI);
                  const force = reboundCurve * proximity * 1.8 * formResistance;
                  p.magVx -= normX * force;
                  p.magVy -= normY * force;
                }
              }
            }
          }

          // B. Visual Geometric Gravity Well Optics (Clean Developer-Grade Aesthetics)
          ctx.save();

          // 1. Contracting Implosion Ring (progress < 0.32)
          if (progress < 0.32) {
            const inNorm = progress / 0.32;
            const inEase = Math.pow(1 - inNorm, 2);
            const inRadius = 14 + (well.radius * 0.65 - 14) * inEase;
            const inAlpha = 0.32 * Math.sin(inNorm * Math.PI);

            if (inAlpha > 0.01) {
              ctx.strokeStyle = colors.primary;
              ctx.lineWidth = 1;
              ctx.globalAlpha = inAlpha;
              ctx.beginPath();
              ctx.arc(well.x, well.y, Math.max(0.1, inRadius), 0, Math.PI * 2);
              ctx.stroke();

              // Converging hairline tick marks
              const tickDist = inRadius + 6;
              const tickLen = 4;
              ctx.globalAlpha = inAlpha * 0.8;
              ctx.beginPath();
              ctx.moveTo(well.x, well.y - tickDist);
              ctx.lineTo(well.x, well.y - tickDist - tickLen);
              ctx.moveTo(well.x, well.y + tickDist);
              ctx.lineTo(well.x, well.y + tickDist + tickLen);
              ctx.moveTo(well.x - tickDist, well.y);
              ctx.lineTo(well.x - tickDist - tickLen, well.y);
              ctx.moveTo(well.x + tickDist, well.y);
              ctx.lineTo(well.x + tickDist + tickLen, well.y);
              ctx.stroke();
            }
          }

          // 2. Focal Singularity Core Pulse (progress 0.24 -> 0.46)
          if (progress >= 0.24 && progress <= 0.46) {
            const coreNorm = (progress - 0.24) / 0.22;
            const coreAlpha = 0.50 * Math.sin(coreNorm * Math.PI);
            if (coreAlpha > 0.01) {
              ctx.fillStyle = colors.primary;
              ctx.globalAlpha = coreAlpha;
              ctx.fillRect(well.x - 1, well.y - 1, 2, 2);

              ctx.strokeStyle = colors.primary;
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              ctx.moveTo(well.x - 4, well.y);
              ctx.lineTo(well.x + 4, well.y);
              ctx.moveTo(well.x, well.y - 4);
              ctx.lineTo(well.x, well.y + 4);
              ctx.stroke();
            }
          }

          // 3. Expanding Elastic Rebound Halo (progress >= 0.32)
          if (progress >= 0.32) {
            const outNorm = (progress - 0.32) / 0.68;
            const outEase = 1 - Math.pow(1 - outNorm, 3);
            const outRadius = 8 + (well.radius - 8) * outEase;
            const outAlpha = 0.30 * (1 - outNorm);

            if (outAlpha > 0.01) {
              ctx.strokeStyle = colors.primary;
              ctx.lineWidth = 1;
              ctx.globalAlpha = outAlpha;
              ctx.beginPath();
              ctx.arc(well.x, well.y, Math.max(0.1, outRadius), 0, Math.PI * 2);
              ctx.stroke();

              // Secondary trailing echo halo
              if (outNorm > 0.15) {
                const echoNorm = (outNorm - 0.15) / 0.85;
                const echoEase = 1 - Math.pow(1 - echoNorm, 3);
                const echoRadius = 6 + (well.radius * 0.75 - 6) * echoEase;
                const echoAlpha = 0.16 * (1 - echoNorm);
                if (echoAlpha > 0.01) {
                  ctx.globalAlpha = echoAlpha;
                  ctx.beginPath();
                  ctx.arc(well.x, well.y, Math.max(0.1, echoRadius), 0, Math.PI * 2);
                  ctx.stroke();
                }
              }
            }
          }

          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    if (prefersReducedMotion) {
      setupCanvas(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.scale(dpr, dpr);
      for (const p of particles) {
        ctx.globalAlpha = isSpaceMode ? p.twinkleBaseOpacity : p.lightBaseOpacity;
        ctx.fillStyle = colors.primary;
        const size = isSpaceMode ? p.starSize : p.lightSize;
        ctx.beginPath();
        ctx.arc(p.baseX, p.baseY, size * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }

    animationFrameId = requestAnimationFrame(render);

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
          animationFrameId = 0;
        }
      } else {
        lastRenderTime = 0;
        if (!animationFrameId && !prefersReducedMotion) {
          animationFrameId = requestAnimationFrame(render);
        }
      }
    };
    const handlePointerDown = (e: MouseEvent | PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        target.closest(
          "button, a, input, textarea, select, [role='button'], [tabindex], nav, footer a"
        )
      ) {
        return;
      }

      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      if (
        clickX >= 0 &&
        clickX <= currentWidth &&
        clickY >= 0 &&
        clickY <= currentHeight
      ) {
        if (isSpaceMode) {
          spawnClickShootingStar(clickX, clickY);
        } else {
          spawnGravityWell(clickX, clickY);
        }
      }
    };
    window.addEventListener("pointerdown", handlePointerDown);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pointerdown", handlePointerDown);
      themeObserver.disconnect();
      resizeObserver.disconnect();
    };
  }, [shapeText]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none"
      style={{ contain: "strict" }}
      aria-hidden="true"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
}
