// Which abyat go on a shared image, and the image's shape. Pure, tested in selection.test.ts.

/**
 * How many abyat one image holds: five, or four when each half carries its translation. At
 * these counts every poem fits at the full verse size in the shape below (measured over the
 * whole library with the poems' own measures and kashida).
 */
export function limitFor(translated: boolean): number {
  return translated ? 4 : 5;
}

export type Shape = "square" | "portrait" | "story";

/** The image's height for a width of 1, by shape: 1:1, 4:5 and 9:16. */
export const ASPECT: Record<Shape, number> = { square: 1, portrait: 5 / 4, story: 16 / 9 };

/**
 * The shape follows the count, so the verses keep their size: one or two abyat make a square,
 * three a 4:5 post and four or five a story. Translations take about a bayt's room each, so
 * with them the steps come one bayt sooner.
 */
export function shapeFor(count: number, translated: boolean): Shape {
  const n = translated ? count + 1 : count;
  return n <= 2 ? "square" : n === 3 ? "portrait" : "story";
}

/** The picked abyat after tapping `n`: in again, or out; nothing changes once the image is full. */
export function toggle(picked: readonly number[], n: number, limit: number): number[] {
  if (picked.includes(n)) return picked.filter((p) => p !== n);
  if (picked.length >= limit) return [...picked];
  return [...picked, n].sort((a, b) => a - b);
}

/** The picked abyat in order, each marked where it doesn't follow the one before (shown as ⋯). */
export function withGaps(picked: readonly number[]): { n: number; afterGap: boolean }[] {
  const sorted = [...picked].sort((a, b) => a - b);
  return sorted.map((n, i) => ({ n, afterGap: i > 0 && n - sorted[i - 1]! > 1 }));
}
