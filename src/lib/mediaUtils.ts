/**
 * Pure Node-safe Media & PDF Geometry / Color / Page Reorder Utilities
 * (Zero DOM / Canvas dependencies so all functions run cleanly in Vitest Node environment)
 */

export interface CropRect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/**
 * Compute centered crop rectangle matching target aspect ratio (ratioW : ratioH)
 * inside a source image of dimensions (srcW x srcH).
 */
export function calculateAspectCrop(
  srcW: number,
  srcH: number,
  ratioW: number,
  ratioH: number
): CropRect {
  const w = Math.max(1, srcW || 1);
  const h = Math.max(1, srcH || 1);
  const rw = Math.max(0.01, ratioW || 1);
  const rh = Math.max(0.01, ratioH || 1);

  const srcRatio = w / h;
  const targetRatio = rw / rh;

  let cropW = w;
  let cropH = h;

  if (srcRatio > targetRatio) {
    // Source is wider than target: constrain by height
    cropH = h;
    cropW = h * targetRatio;
  } else {
    // Source is taller than target: constrain by width
    cropW = w;
    cropH = w / targetRatio;
  }

  const width = Math.max(1, Math.round(cropW));
  const height = Math.max(1, Math.round(cropH));
  const x = Math.max(0, Math.round((w - width) / 2));
  const y = Math.max(0, Math.round((h - height) / 2));

  return { x, y, width, height };
}

/**
 * Compute resized image dimensions with optional aspect-ratio lock and safe >= 1 clamping.
 */
export function calculateResizedDimensions(
  origW: number,
  origH: number,
  targetW?: number,
  targetH?: number,
  lockAspect = true
): { width: number; height: number } {
  const w0 = Math.max(1, Math.round(origW || 1));
  const h0 = Math.max(1, Math.round(origH || 1));

  const validW =
    typeof targetW === "number" && Number.isFinite(targetW) && targetW > 0
      ? Math.round(targetW)
      : undefined;
  const validH =
    typeof targetH === "number" && Number.isFinite(targetH) && targetH > 0
      ? Math.round(targetH)
      : undefined;

  if (!validW && !validH) {
    return { width: w0, height: h0 };
  }

  if (!lockAspect) {
    return {
      width: Math.max(1, validW ?? w0),
      height: Math.max(1, validH ?? h0),
    };
  }

  const ratio = w0 / h0;
  if (validW && !validH) {
    return {
      width: Math.max(1, validW),
      height: Math.max(1, Math.round(validW / ratio)),
    };
  }
  if (!validW && validH) {
    return {
      width: Math.max(1, Math.round(validH * ratio)),
      height: Math.max(1, validH),
    };
  }

  // Both provided with lockAspect: use targetW as primary driver
  return {
    width: Math.max(1, validW!),
    height: Math.max(1, Math.round(validW! / ratio)),
  };
}

export interface StitchPlacement {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface StitchLayoutResult {
  totalWidth: number;
  totalHeight: number;
  placements: StitchPlacement[];
}

/**
 * Compute combined canvas dimensions and per-image placements for vertical or horizontal stitching.
 * - Vertical: normalizes all images to the max width among inputs
 * - Horizontal: normalizes all images to the max height among inputs
 */
export function computeStitchLayout(
  items: Array<{ width: number; height: number }>,
  direction: "vertical" | "horizontal",
  gap: number
): StitchLayoutResult {
  if (items.length === 0) {
    return { totalWidth: 0, totalHeight: 0, placements: [] };
  }

  const safeGap = Math.max(0, Math.round(gap || 0));
  const safeItems = items.map((it) => ({
    width: Math.max(1, Math.round(it.width || 1)),
    height: Math.max(1, Math.round(it.height || 1)),
  }));

  if (direction === "vertical") {
    const targetW = Math.max(...safeItems.map((it) => it.width));
    const placements: StitchPlacement[] = [];
    let cursorY = 0;

    for (let i = 0; i < safeItems.length; i++) {
      const it = safeItems[i];
      const scaledH = Math.max(1, Math.round((it.height * targetW) / it.width));
      placements.push({ x: 0, y: cursorY, width: targetW, height: scaledH });
      cursorY += scaledH + (i < safeItems.length - 1 ? safeGap : 0);
    }

    return {
      totalWidth: targetW,
      totalHeight: cursorY,
      placements,
    };
  }

  // Horizontal
  const targetH = Math.max(...safeItems.map((it) => it.height));
  const placements: StitchPlacement[] = [];
  let cursorX = 0;

  for (let i = 0; i < safeItems.length; i++) {
    const it = safeItems[i];
    const scaledW = Math.max(1, Math.round((it.width * targetH) / it.height));
    placements.push({ x: cursorX, y: 0, width: scaledW, height: targetH });
    cursorX += scaledW + (i < safeItems.length - 1 ? safeGap : 0);
  }

  return {
    totalWidth: cursorX,
    totalHeight: targetH,
    placements,
  };
}

// ============================================================================
// Color Conversions (HEX / RGB / HSL)
// ============================================================================

function clampByte(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.max(0, Math.min(255, Math.round(n)));
}

export function rgbToHex(r: number, g: number, b: number): string {
  const rr = clampByte(r).toString(16).padStart(2, "0");
  const gg = clampByte(g).toString(16).padStart(2, "0");
  const bb = clampByte(b).toString(16).padStart(2, "0");
  return `#${rr}${gg}${bb}`.toUpperCase();
}

export function hexToRgb(
  hex: string
): { r: number; g: number; b: number } | null {
  const cleaned = hex.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    const r = parseInt(cleaned[0] + cleaned[0], 16);
    const g = parseInt(cleaned[1] + cleaned[1], 16);
    const b = parseInt(cleaned[2] + cleaned[2], 16);
    return { r, g, b };
  }
  if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    const r = parseInt(cleaned.slice(0, 2), 16);
    const g = parseInt(cleaned.slice(2, 4), 16);
    const b = parseInt(cleaned.slice(4, 6), 16);
    return { r, g, b };
  }
  return null;
}

export function rgbToHsl(
  r: number,
  g: number,
  b: number
): { h: number; s: number; l: number } {
  const rn = clampByte(r) / 255;
  const gn = clampByte(g) / 255;
  const bn = clampByte(b) / 255;

  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const delta = max - min;

  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (delta !== 0) {
    s = l > 0.5 ? delta / (2 - max - min) : delta / (max + min);
    switch (max) {
      case rn:
        h = ((gn - bn) / delta + (gn < bn ? 6 : 0)) * 60;
        break;
      case gn:
        h = ((bn - rn) / delta + 2) * 60;
        break;
      default:
        h = ((rn - gn) / delta + 4) * 60;
        break;
    }
  }

  return {
    h: Math.round(h),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
}

// ============================================================================
// Immutable Page Reorder
// ============================================================================

export function reorderPages<T>(
  items: readonly T[],
  fromIndex: number,
  toIndex: number
): T[] {
  const copy = [...items];
  if (
    fromIndex < 0 ||
    toIndex < 0 ||
    fromIndex >= copy.length ||
    toIndex >= copy.length ||
    fromIndex === toIndex
  ) {
    return copy;
  }
  const [moved] = copy.splice(fromIndex, 1);
  copy.splice(toIndex, 0, moved);
  return copy;
}
