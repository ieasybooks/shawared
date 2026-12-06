import { describe, expect, it } from "vitest";
import { limitFor, shapeFor, toggle, withGaps } from "./selection";

describe("picking abyat for an image", () => {
  it("adds abyat in poem order and takes them out again", () => {
    let picked = toggle([], 7, 5);
    picked = toggle(picked, 2, 5);
    picked = toggle(picked, 4, 5);
    expect(picked).toEqual([2, 4, 7]);
    expect(toggle(picked, 4, 5)).toEqual([2, 7]);
  });

  it("adds nothing once the image is full, but still takes abyat out", () => {
    const full = [1, 2, 3, 4, 5];
    expect(toggle(full, 9, limitFor(false))).toEqual(full);
    expect(toggle(full, 3, limitFor(false))).toEqual([1, 2, 4, 5]);
    expect(toggle([1, 2, 3, 4], 9, limitFor(true))).toEqual([1, 2, 3, 4]);
  });

  it("marks a bayt that doesn't follow the one before", () => {
    expect(withGaps([9, 1, 2])).toEqual([
      { n: 1, afterGap: false },
      { n: 2, afterGap: false },
      { n: 9, afterGap: true },
    ]);
  });
});

describe("the image's shape", () => {
  it("grows with the count so the verses keep their size", () => {
    expect([1, 2, 3, 4, 5].map((n) => shapeFor(n, false))).toEqual(["square", "square", "portrait", "story", "story"]);
  });

  it("grows a bayt sooner when each half carries its translation", () => {
    expect([1, 2, 3, 4].map((n) => shapeFor(n, true))).toEqual(["square", "portrait", "story", "story"]);
  });
});
