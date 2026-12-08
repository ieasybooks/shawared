import {
  POET_ALIASES,
  SITE,
  themeOf,
  type Catalog,
  type CatalogPerson,
  type CatalogPoem,
  type PersonKind,
  type UiLang,
} from "@shawared/contracts";
import type { Metadata } from "expo-router/server";
import { ABOUT, PRIVACY, SUPPORT, TERMS } from "../features/about/texts";
import { abyatCount, METER_FEET, METER_IDS, meterName, poemsCount, rhymeName, t } from "../lib/i18n";
import { CARD, CARD_ALT, cardPath } from "../lib/card";
import { recordingsByReciter } from "../lib/counts";
import { nameOf, poemsForMeter, poemsForRhyme, poemsForTheme, poemsWithIds } from "../lib/catalog";
import { rhymeById, rhymeCounts } from "../lib/rhymes";
import { pathInLang, paths } from "../lib/routes";
import { catalog, personBundle, poemBundle } from "./content";

/** Where metadata links recordings: the release audio host when configured; the site's /audio otherwise. */
const AUDIO = process.env.EXPO_PUBLIC_AUDIO_URL ?? `${SITE}/audio`;

// What each web page is rendered with ahead of time, and how it describes itself to search
// engines and link previews. Server only (see ./content.ts).

/** Route params as the router passes them. */
export type Params = Record<string, string | string[]>;
export const idOf = (params: Params) => String(params.id);

/** Poems the home page renders ahead of time; the rest arrive with the catalog. */
const HOME_FIRST = 12;

/** Part of the catalog: some poems, and the people they name. */
function slice(c: Catalog, poems: CatalogPoem[], extra: Partial<Catalog> = {}): Catalog {
  const poets: Record<string, CatalogPerson> = {};
  const reciters: Record<string, CatalogPerson> = {};
  for (const p of poems) {
    const poet = c.poets[p.poet];
    if (poet) poets[p.poet] = poet;
    for (const r of p.recitations) {
      const reciter = c.reciters[r.reciter];
      if (reciter) reciters[r.reciter] = reciter;
    }
  }
  return { schema: c.schema, poems, poets, reciters, meters: {}, ...extra };
}

/** Every page's params, for rendering ahead of time. */
export const staticParams = {
  poems: () => catalog().poems.map((p) => ({ id: p.id })),
  people: (kind: PersonKind) => {
    const people = catalog()[kind];
    const ids = Object.keys(people);
    if (kind === "poets") {
      for (const [alias, poet] of POET_ALIASES) {
        if (people[poet]) ids.push(alias);
      }
    }
    return ids.map((id) => ({ id }));
  },
  rhymes: () => Object.keys(rhymeCounts(catalog().poems)).map((id) => ({ id })),
  meters: () => METER_IDS.map((id) => ({ id })),
  themes: () => Object.keys(catalog().themes ?? {}).map((id) => ({ id })),
};

/** Each page's data (its loader's result). Null when there is no such page. */
export const pageData = {
  home: () => {
    const c = catalog();
    return { catalog: slice(c, c.poems.slice(0, HOME_FIRST)) };
  },
  people: (kind: PersonKind) => {
    const c = catalog();
    return { catalog: slice(c, [], { [kind]: c[kind] }), ...(kind === "reciters" ? { recordings: recordingsByReciter(c.poems) } : {}) };
  },
  meters: () => {
    const c = catalog();
    return { catalog: slice(c, [], { meters: c.meters }) };
  },
  rhymes: () => ({ counts: rhymeCounts(catalog().poems) }),
  rhyme: (id: string) => {
    const c = catalog();
    const poems = poemsForRhyme(c.poems, id);
    return poems.length ? { catalog: slice(c, poems) } : null;
  },
  themes: () => {
    const c = catalog();
    return { catalog: slice(c, [], { themes: c.themes }) };
  },
  theme: (id: string) => {
    const c = catalog();
    const theme = themeOf(c, id);
    if (!theme) return null;
    return {
      catalog: slice(c, poemsForTheme(c.poems, id), { themes: { [id]: theme } }),
    };
  },
  person: (kind: PersonKind, id: string, lang: UiLang) => {
    const person = personBundle(kind, id, lang);
    if (!person) return null;
    const c = catalog();
    return {
      catalog: slice(c, poemsWithIds(c.poems, person.poems)),
      person,
    };
  },
  meter: (id: string) => {
    const c = catalog();
    return {
      catalog: slice(c, poemsForMeter(c.poems, id)),
    };
  },
  poem: (id: string, lang: UiLang) => {
    const bundle = poemBundle(id, lang);
    return bundle ? { bundle } : null;
  },
};

/** Cuts text at a word boundary, for descriptions. */
function clip(text: string, max = 180): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max / 2)).replace(/[\s,.،؛:]+$/, "")}…`;
}

/** What a shared link to any page shows, large: the card in the page's language (lib/card). */
const cardImage = (lang: UiLang) => ({
  url: `${SITE}${cardPath(lang)}`,
  width: CARD.width,
  height: CARD.height,
  type: "image/png",
  alt: CARD_ALT[lang],
});

/** A page in both languages: its address, the other language's address, and its preview. */
function describe(lang: UiLang, path: string, title: string, description: string, more: { type?: string; audio?: string } = {}): Metadata {
  const url = (l: UiLang) => `${SITE}${pathInLang(path, l)}`;
  const other: UiLang = lang === "ar" ? "en" : "ar";
  const brand = t(lang, "brand");
  return {
    title,
    description,
    alternates: { canonical: url(lang), languages: { ar: url("ar"), en: url("en"), "x-default": url("ar") } },
    openGraph: {
      title,
      description,
      url: url(lang),
      siteName: brand,
      type: more.type ?? "website",
      locale: lang === "ar" ? "ar_AR" : "en_US",
      alternateLocale: [other === "ar" ? "ar_AR" : "en_US"],
      images: cardImage(lang),
      ...(more.audio ? { audio: { url: more.audio, type: "audio/mp4" } } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

const titled = (lang: UiLang, ...parts: string[]) => [...parts, t(lang, "brand")].join(" · ");

/** A page search engines leave out, with no description: its title, and the card. */
const titleOnly = (lang: UiLang, title: string): Metadata => ({
  title,
  robots: { index: false },
  openGraph: { title, images: cardImage(lang) },
  twitter: { card: "summary_large_image" },
});

const notFound = (lang: UiLang): Metadata => titleOnly(lang, titled(lang, t(lang, "notFound")));

/** Each page's title, description and preview. */
export const pageMeta = {
  home: (lang: UiLang) => describe(lang, paths.home, t(lang, "siteTitle"), t(lang, "tagline")),
  about: (lang: UiLang) => describe(lang, paths.about, ABOUT[lang].title, ABOUT[lang].description),
  privacy: (lang: UiLang) => describe(lang, paths.privacy, titled(lang, PRIVACY[lang].title), PRIVACY[lang].description),
  terms: (lang: UiLang) => describe(lang, paths.terms, titled(lang, TERMS[lang].title), TERMS[lang].description),
  support: (lang: UiLang) => describe(lang, paths.support, titled(lang, SUPPORT[lang].title), SUPPORT[lang].description),
  people: (kind: PersonKind, lang: UiLang) =>
    describe(
      lang,
      kind === "poets" ? paths.poets : paths.reciters,
      titled(lang, t(lang, kind)),
      t(lang, kind === "poets" ? "metaPoets" : "metaReciters"),
    ),
  meters: (lang: UiLang) => describe(lang, paths.meters, titled(lang, t(lang, "meters")), t(lang, "metaMeters")),
  rhymes: (lang: UiLang) => describe(lang, paths.rhymes, titled(lang, t(lang, "rhymes")), t(lang, "metaRhymes")),
  rhyme: (id: string, lang: UiLang) => {
    const rhyme = rhymeById(id);
    const count = rhymeCounts(catalog().poems)[id];
    if (!rhyme || !count) return notFound(lang);
    const name = rhymeName(rhyme.letter, lang);
    return describe(lang, paths.rhyme(id), titled(lang, name), t(lang, "metaRhyme", { name, count: poemsCount(count, lang) }));
  },
  themes: (lang: UiLang) => describe(lang, paths.themes, titled(lang, t(lang, "themes")), t(lang, "metaThemes")),
  theme: (id: string, lang: UiLang) => {
    const theme = themeOf(catalog(), id);
    return theme
      ? describe(lang, paths.theme(id), titled(lang, theme.name[lang], t(lang, "themes")), theme.definition[lang])
      : notFound(lang);
  },
  // What the reader keeps lives on their device: nothing for search engines.
  library: (lang: UiLang): Metadata => ({
    ...describe(lang, paths.library, titled(lang, t(lang, "library")), t(lang, "metaLibrary")),
    robots: { index: false },
  }),
  playlist: (lang: UiLang): Metadata => titleOnly(lang, titled(lang, t(lang, "playlists"))),
  // A phone leaves this page for its store as it loads (lib/stores): an address to share, not
  // a page for search engines. Link previews still read its title and description.
  app: (lang: UiLang): Metadata => ({
    ...describe(lang, paths.app, titled(lang, t(lang, "appTitle")), t(lang, "metaApp")),
    robots: { index: false },
  }),
  person: (kind: PersonKind, id: string, lang: UiLang) => {
    const bundle = personBundle(kind, id, lang);
    if (!bundle) return notFound(lang);
    const name = nameOf(bundle.person, lang);
    const description = bundle.person.bio
      ? clip(bundle.person.bio)
      : t(lang, "metaPerson", { name, count: poemsCount(bundle.poems.length, lang) });
    const path = kind === "poets" ? paths.poet(bundle.person.id) : paths.reciter(id);
    return describe(lang, path, titled(lang, name), description, { type: "profile" });
  },
  meter: (id: string, lang: UiLang) => {
    if (!METER_FEET[id]) return notFound(lang);
    const name = meterName(id, lang);
    const count = catalog().meters[id] ?? 0;
    return describe(
      lang,
      paths.meter(id),
      titled(lang, name),
      t(lang, "metaMeter", { meter: name, feet: METER_FEET[id], count: poemsCount(count, lang) }),
    );
  },
  poem: (id: string, lang: UiLang) => {
    const bundle = poemBundle(id, lang);
    const entry = catalog().poems.find((p) => p.id === id);
    if (!bundle || !entry) return notFound(lang);
    const { poem, poet } = bundle;
    const recitation = bundle.recitations[0];
    const reciter = recitation ? (bundle.reciters[recitation.reciter]?.name ?? "") : "";
    const title = lang === "ar" ? poem.title : (entry.titles[lang] ?? poem.title);
    const description = [
      t(lang, "metaPoem", {
        opening: `${entry.opening.sadr} … ${entry.opening.ajuz}`,
        poet: poet.name,
        meter: meterName(poem.meter, lang),
        abyat: abyatCount(poem.abyat.length, lang),
        reciter,
      }),
      bundle.sources.length ? t(lang, "metaNotes") : "",
    ]
      .filter(Boolean)
      .join(" ");
    return describe(lang, paths.poem(id), titled(lang, title, poet.name), description, {
      type: "article",
      ...(recitation ? { audio: `${AUDIO}/${recitation.audio}` } : {}),
    });
  },
  notFound,
};
