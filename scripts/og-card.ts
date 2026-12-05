// Draws the pictures a shared link to shawared.com shows (Open Graph), one per language, into
// apps/app/public (lib/card.ts names them, server/pages.ts gives them to every page).
//
// Shawared's cover tile sits in the caesura of the bayt the name comes from, al-Mutanabbi's
// «أنام ملء جفوني عن شواردها», between its two halves. The halves are the poem's, set to one
// measure with kashida as the app sets them (scripts/kashida.ts), and the word the name comes
// from is in saffron. The English card names Shawared under the wordmark and gives the bayt's
// translation under the tile. Chat apps that crop a preview to a square keep the tile.
//
// Run it after changing the tile, the palette or the bayt, and commit what it writes:
//
//   bun scripts/og-card.ts
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { chromium } from "@playwright/test";
import { UI_LANGS, withKashida, type UiLang } from "@shawared/contracts";
import { palettes, tile } from "@shawared/design";
import { CARD, CARD_BAYT, cardPath } from "../apps/app/src/lib/card.ts";
import { planHalf } from "./kashida.ts";
import { root } from "./repository.ts";

const { width: W, height: H } = CARD;
const day = palettes.day;

/** The cover tile's side, and the halves' size and distance from it, in px. */
const TILE = 372;
const VERSE = 34;
const GAP = 44;
/** The tile sits a little above the middle, with the line under it. */
const MIDDLE = H / 2 - 16;

/** The bayt as the poem's page shows it, and its English translation. */
function bayt() {
  const dir = join(root(), "content/poems", CARD_BAYT.poem);
  const poem = JSON.parse(readFileSync(join(dir, "poem.json"), "utf8")) as { abyat: { n: number; sadr: string; ajuz: string }[] };
  const en = JSON.parse(readFileSync(join(dir, "en.json"), "utf8")) as { abyat: Record<string, { translation: string[] }> };
  const { sadr, ajuz } = poem.abyat.find((b) => b.n === CARD_BAYT.n)!;
  return { sadr, ajuz, translation: en.abyat[String(CARD_BAYT.n)]!.translation.join(" ") };
}

const plain = (word: string) => word.replace(/[ً-ْـ]/g, "");

/** One half at `measure` em, its words spread across it, the name's word in saffron. */
function half(text: string, measure: number) {
  const words = withKashida(text, planHalf(text, measure).kashida).split(" ");
  return words.map((w) => `<span${plain(w) === CARD_BAYT.word ? ' class="name"' : ""}>${w}</span>`).join("");
}

/** The cover tile's girih (components/ui/girihPattern.web.tsx), `cell` px apart. */
function girih(cell: number) {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${cell}" height="${cell}" viewBox="0 0 40 40"><g fill="none" stroke="${tile.girih}" stroke-opacity="0.55" stroke-width="${((1 * 40) / cell).toFixed(2)}">` +
    `<rect x="11" y="11" width="18" height="18"/><rect x="11" y="11" width="18" height="18" transform="rotate(45 20 20)"/>` +
    `<path d="M0 0L10 10M40 0L30 10M0 40L10 30M40 40L30 30"/></g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

/** The card in `lang` as a page of W by H pixels, with the app's fonts inlined. */
export function cardHtml(lang: UiLang): string {
  const fonts = createRequire(join(root(), "apps/app/package.json"));
  const font = (name: string, path: string, style = "normal") =>
    `@font-face { font-family: ${name}; font-style: ${style}; src: url(data:font/ttf;base64,${readFileSync(fonts.resolve(path)).toString("base64")}); }`;
  const { sadr, ajuz, translation } = bayt();
  const measure = Math.max(planHalf(sadr, 0).natural, planHalf(ajuz, 0).natural);
  const side = measure * VERSE;
  const edge = (W - TILE) / 2 - GAP - side;
  const radius = Math.round(TILE * 0.07);
  const cell = Math.round(TILE / 7);
  const en = lang === "en";
  return `<!doctype html><html lang="${lang}" dir="${en ? "ltr" : "rtl"}"><head><style>
    ${font("Verse", "@expo-google-fonts/amiri/400Regular/Amiri_400Regular.ttf")}
    ${font("Display", "@expo-google-fonts/reem-kufi/600SemiBold/ReemKufi_600SemiBold.ttf")}
    ${font("Ui", "@expo-google-fonts/readex-pro/400Regular/ReadexPro_400Regular.ttf")}
    ${font("Translation", "@expo-google-fonts/newsreader/400Regular_Italic/Newsreader_400Regular_Italic.ttf", "italic")}
    html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; background: ${day.bg}; }
    p { margin: 0; }
    .tile {
      position: absolute; left: ${(W - TILE) / 2}px; top: ${MIDDLE - TILE / 2}px; width: ${TILE}px; height: ${TILE}px;
      border-radius: ${radius}px; background: ${tile.bg}; overflow: hidden; box-shadow: 0 28px 64px -24px ${day.shadow};
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: ${Math.round(TILE * 0.04)}px;
    }
    .girih {
      position: absolute; inset: 0; background-image: ${girih(cell)}; background-size: ${cell}px ${cell}px; background-position: center;
      -webkit-mask-image: radial-gradient(circle, transparent 32%, black 75%);
    }
    .ring { position: absolute; inset: 0; border-radius: ${radius}px; border: 1px solid rgba(255,255,255,0.10); }
    .wordmark { position: relative; font: 600 ${Math.round(TILE * 0.3)}px/1 Display; color: ${tile.fg}; }
    .under { position: relative; font: 400 ${Math.round(TILE * 0.052)}px/1.3 Ui; color: rgba(243,240,232,0.62); }
    .latin { letter-spacing: 0.42em; margin-inline-start: 0.42em; }
    .half {
      position: absolute; top: ${MIDDLE}px; transform: translateY(-50%); width: ${side.toFixed(1)}px; padding: 12px 0;
      border-block: 1px solid ${day.line2}; direction: rtl; display: flex; justify-content: space-between;
      font: 400 ${VERSE}px/1.8 Verse; color: ${day.fg}; white-space: nowrap;
    }
    .sadr { right: ${edge.toFixed(1)}px; }
    .ajuz { left: ${edge.toFixed(1)}px; }
    .name { color: ${day.accentInk}; }
    .line {
      position: absolute; left: 0; right: 0; top: ${MIDDLE + TILE / 2 + 34}px; text-align: center;
      display: flex; align-items: center; justify-content: center; gap: 14px; color: ${day.muted};
    }
    .line i { width: 7px; height: 7px; background: ${day.accent}; transform: rotate(45deg); flex: none; }
    .poet { font: 400 19px/1.4 Ui; }
    .translation { font: italic 400 21px/1.4 Translation; }
  </style></head><body>
    <p class="half sadr" lang="ar">${half(sadr, measure)}</p>
    <div class="tile">
      <div class="girih"></div>
      <p class="wordmark" lang="ar">شوارد</p>
      ${en ? `<p class="under latin">SHAWARED</p>` : `<p class="under">الشعر العربي كما يُلقى</p>`}
      <div class="ring"></div>
    </div>
    <p class="half ajuz" lang="ar">${half(ajuz, measure)}</p>
    <div class="line"><i></i>${en ? `<p class="translation">${translation}</p><span>·</span><p class="poet">al-Mutanabbi</p>` : `<p class="poet">المتنبي</p>`}<i></i></div>
  </body></html>`;
}

if (import.meta.main) {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const lang of UI_LANGS) {
      const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
      await page.setContent(cardHtml(lang));
      await page.evaluate(() => document.fonts.ready);
      const file = join(root(), "apps/app/public", cardPath(lang));
      await page.screenshot({ path: file });
      await page.close();
      console.log(`${lang}: ${file}`);
    }
  } finally {
    await browser.close();
  }
}
