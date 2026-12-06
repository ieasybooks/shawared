// Which abyat go on a shared image, and the image's shape. Pure, tested in selection.test.ts.

/**
 * A 9:16 story holds five abyat at full size (60px verses in the 1080px image, measured over the
 * whole library with the poems' own measures and kashida). Translations under the halves need
 * about one more bayt's room, so with them every step comes a bayt sooner. Four with the longest
 * translations need 54px; ShareCard fits them.
 */
const STORY = 5;
const room = (count: number, translated: boolean) => (translated ? count + 1 : count);

/** How many abyat one image holds. */
export function limitFor(translated: boolean): number {
  return STORY - room(0, translated);
}

export type Shape = "square" | "portrait" | "story";

/** The image's height for a width of 1, by shape: 1:1, 4:5 and 9:16. */
export const ASPECT: Record<Shape, number> = { square: 1, portrait: 5 / 4, story: 16 / 9 };

/** The shape follows the count, so the verses keep their size: a square holds two abyat, a 4:5 post three. */
export function shapeFor(count: number, translated: boolean): Shape {
  const n = room(count, translated);
  return n <= 2 ? "square" : n === 3 ? "portrait" : "story";
}

/** The picked abyat after tapping `n`: in again, or out; nothing changes once the image is full. */
export function toggle(picked: readonly number[], n: number, limit: number): readonly number[] {
  if (picked.includes(n)) return picked.filter((p) => p !== n);
  if (picked.length >= limit) return picked;
  return [...picked, n].sort((a, b) => a - b);
}

/** The picked abyat in order, each marked where it doesn't follow the one before (shown as ⋯). */
export function withGaps(picked: readonly number[]): { n: number; afterGap: boolean }[] {
  const sorted = [...picked].sort((a, b) => a - b);
  return sorted.map((n, i) => ({ n, afterGap: i > 0 && n - sorted[i - 1]! > 1 }));
}
