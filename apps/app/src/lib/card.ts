import type { UiLang } from "@shawared/contracts";

// The picture a shared link to any page of shawared.com shows (Open Graph), one per language:
// Shawared's cover tile in the caesura of the bayt the name comes from. scripts/og-card.ts
// draws it into apps/app/public, and server/pages.ts names it on every page.

/** The size link previews show large (1.91:1). */
export const CARD = { width: 1200, height: 630 } as const;

/** The bayt on the card: al-Mutanabbi's «أنام ملء جفوني عن شواردها», as the poem's page shows it. */
export const CARD_BAYT = { poem: "wa-harra-qalbah", n: 17, word: "شواردها" } as const;

/** Where the site serves each language's card. */
export const cardPath = (lang: UiLang) => `/og-card-${lang}.png`;

/** What the card shows, for those who can't see it. */
export const CARD_ALT: Record<UiLang, string> = {
  ar: "غلاف شوارد بين شطري بيت المتنبي: أنام ملء جفوني عن شواردها، ويسهر الخلق جرّاها ويختصم",
  en: "The Shawared cover between the two halves of al-Mutanabbi's verse, with its translation: I sleep soundly, leaving my wandering verses, while others lose sleep over them and dispute.",
};
