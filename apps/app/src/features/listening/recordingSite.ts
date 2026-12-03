/** The sites the recordings come from, each with its name in the interface's strings. */
export type RecordingSite = "youtube" | "islamweb" | "islamhouse";

const SITES: [RegExp, RecordingSite][] = [
  [/(^|\.)youtube\.com$|^youtu\.be$/, "youtube"],
  [/(^|\.)islamweb\.net$/, "islamweb"],
  [/(^|\.)islamhouse\.com$/, "islamhouse"],
];

/** Which site a recording's address is on, or null for one the app doesn't name. */
export function recordingSite(url: string): RecordingSite | null {
  // Read by hand: React Native's URL can't give a hostname on every platform.
  const host = /^https?:\/\/([^/?#:]+)/i.exec(url)?.[1]?.toLowerCase();
  return (host && SITES.find(([pattern]) => pattern.test(host))?.[1]) || null;
}
