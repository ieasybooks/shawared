// The link previews scripts/og-card.ts draws into apps/app/public: one per language, opaque,
// at the size the pages give for them, small enough for chat apps to fetch, and with the bayt
// the card names still in its poem.
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { UI_LANGS } from "@shawared/contracts";
import { describe, expect, it } from "vitest";
import { CARD, CARD_BAYT, cardPath } from "../apps/app/src/lib/card";

const PUBLIC = join(import.meta.dirname, "../apps/app/public");

describe("the link previews", () => {
  for (const lang of UI_LANGS) {
    it(`${lang}: a PNG at the card's size, without transparency`, () => {
      const bytes = readFileSync(join(PUBLIC, cardPath(lang)));
      expect(bytes.subarray(1, 4).toString("latin1")).toBe("PNG");
      const colorType = bytes[25];
      expect({ width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20), alpha: colorType === 4 || colorType === 6 }).toEqual({
        width: CARD.width,
        height: CARD.height,
        alpha: false,
      });
      expect(bytes.length).toBeLessThan(300_000);
    });
  }

  it("show a bayt of the poem, with the word the name comes from", () => {
    const poem = JSON.parse(readFileSync(join(import.meta.dirname, "../content/poems", CARD_BAYT.poem, "poem.json"), "utf8")) as {
      abyat: { n: number; sadr: string }[];
    };
    const bayt = poem.abyat.find((b) => b.n === CARD_BAYT.n);
    expect(bayt?.sadr.replace(/[\u064B-\u0652]/g, "")).toContain(CARD_BAYT.word);
  });
});
