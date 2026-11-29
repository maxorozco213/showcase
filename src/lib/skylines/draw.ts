/**
 * Shared helpers for the hero skylines. Every city is drawn in a 600 × 280
 * viewBox with the street (or waterline) at GROUND; y grows downward.
 */

export const GROUND = 250;

export type Point = [number, number];

/**
 * One building. Its outline shapes are filled with the page background, so a
 * building hides whatever was drawn before it; `detail` holds its thin floor
 * and window lines, and `lines` any full-weight open strokes such as spires.
 */
export interface TowerShape {
  name: string;
  outline: string[];
  detail?: string;
  lines?: string;
}

/** Rounds to one decimal place, which keeps path data short. */
export const round = (n: number) => Number(n.toFixed(1));

/** Horizontal floor lines across a tower, every `step` units. */
export function floors(x1: number, x2: number, top: number, step = 8, bottom = GROUND - 3): string {
  let d = "";
  for (let y = top + step; y < bottom; y += step) d += `M${x1} ${round(y)} H${x2} `;
  return d.trim();
}

/** Vertical mullion lines across a tower, every `step` units. */
export function mullions(x1: number, x2: number, top: number, step = 5, bottom = GROUND): string {
  let d = "";
  for (let x = x1 + step; x < x2 - 0.5; x += step) d += `M${round(x)} ${top} V${bottom} `;
  return d.trim();
}

/**
 * Smooth curve segments through `points` (Catmull-Rom as cubic Béziers).
 * Returned per segment, so a sub-range can be reused to trace part of the
 * same outline exactly.
 */
export function smoothSegments(points: Point[]): string[] {
  const p = [points[0], ...points, points[points.length - 1]];
  const segments: string[] = [];
  for (let i = 1; i < p.length - 2; i++) {
    const [x0, y0] = p[i - 1];
    const [x1, y1] = p[i];
    const [x2, y2] = p[i + 1];
    const [x3, y3] = p[i + 2];
    segments.push(
      `C${round(x1 + (x2 - x0) / 6)} ${round(y1 + (y2 - y0) / 6)} ${round(x2 - (x3 - x1) / 6)} ${round(y2 - (y3 - y1) / 6)} ${x2} ${y2}`,
    );
  }
  return segments;
}
