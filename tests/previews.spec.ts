// What a shared link shows: every page names the card in its language (lib/card), with its
// size and what it shows, as a large preview. scripts/og-card.ts draws the cards.
import { expect, test } from "@playwright/test";

const POEM = "/poems/taqulu-buthaynatu";
const CARD = { ar: "https://shawared.com/og-card-ar.png", en: "https://shawared.com/og-card-en.png" };

test.skip(({ isMobile }) => isMobile, "pages are the same for every window");

const metaOf = (html: string, key: string) =>
  [...html.matchAll(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`, "g"))].map((m) => m[1]);

for (const [path, lang] of [
  ["/", "ar"],
  ["/en", "en"],
  [POEM, "ar"],
  [`/en${POEM}`, "en"],
  ["/poets", "ar"],
  ["/about", "ar"],
  ["/app", "ar"],
  ["/en/app", "en"],
  ["/playlist", "ar"],
] as const) {
  test(`${path} names the ${lang === "ar" ? "Arabic" : "English"} card as its preview`, async ({ request }) => {
    const html = await (await request.get(path)).text();
    expect(metaOf(html, "og:image")).toEqual([CARD[lang]]);
    expect(metaOf(html, "og:image:width")).toEqual(["1200"]);
    expect(metaOf(html, "og:image:height")).toEqual(["630"]);
    expect(metaOf(html, "og:image:type")).toEqual(["image/png"]);
    expect(metaOf(html, "og:image:alt")[0]).toContain(lang === "ar" ? "شوارد" : "Shawared");
    expect(metaOf(html, "twitter:card")).toEqual(["summary_large_image"]);
  });
}

test("a poem keeps its recording beside the card", async ({ request }) => {
  const html = await (await request.get(POEM)).text();
  expect(html).toContain('<meta property="og:audio"');
});

test("the site serves both cards as PNGs", async ({ request }) => {
  for (const url of Object.values(CARD)) {
    const r = await request.get(new URL(url).pathname);
    expect(r.status(), url).toBe(200);
    expect(r.headers()["content-type"], url).toBe("image/png");
    expect((await r.body()).subarray(1, 4).toString("latin1"), url).toBe("PNG");
  }
});
