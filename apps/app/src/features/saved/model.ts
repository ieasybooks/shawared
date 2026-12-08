import { canonicalPoetId, type Catalog } from "@shawared/contracts";

export type FavouriteKind = "poems" | "poets" | "reciters";

export type Playlist = {
  id: string;
  name: string;
  /** Poem ids, in the order they play. */
  poems: string[];
};

export type Saved = {
  /** Favourite poems, newest first. */
  poems: string[];
  poets: string[];
  reciters: string[];
  /** Newest first. */
  playlists: Playlist[];
};

export const EMPTY: Saved = { poems: [], poets: [], reciters: [], playlists: [] };

export const NAME_MAX = 60;

const ids = (v: unknown): string[] =>
  Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string" && x.length > 0))] : [];

/** Saved data as it was stored, read leniently: an older or damaged copy keeps what it can. */
export function parseSaved(raw: unknown): Saved {
  if (!raw || typeof raw !== "object") return EMPTY;
  const r = raw as Record<string, unknown>;
  const seen = new Set<string>();
  const playlists: Playlist[] = [];
  for (const p of Array.isArray(r.playlists) ? r.playlists : []) {
    if (!p || typeof p !== "object") continue;
    const { id, name, poems } = p as Record<string, unknown>;
    if (typeof id !== "string" || !id || seen.has(id)) continue;
    seen.add(id);
    playlists.push({ id, name: typeof name === "string" ? cleanName(name) : "", poems: ids(poems) });
  }
  const poets = [...new Set(ids(r.poets).map(canonicalPoetId))];
  return { poems: ids(r.poems), poets, reciters: ids(r.reciters), playlists };
}

export const isFavourite = (s: Saved, kind: FavouriteKind, id: string) => s[kind].includes(id);

export function toggleFavourite(s: Saved, kind: FavouriteKind, id: string): Saved {
  const list = s[kind];
  return { ...s, [kind]: list.includes(id) ? list.filter((x) => x !== id) : [id, ...list] };
}

export function removeFavourite(s: Saved, kind: FavouriteKind, id: string): Saved {
  return s[kind].includes(id) ? { ...s, [kind]: s[kind].filter((x) => x !== id) } : s;
}

/**
 * `id` moved to where `to` is, the rest keeping their order: before it when moving up, after it
 * when moving down. Unknown ids change nothing, and give back the same list.
 */
export function moveTo<T>(list: readonly T[], id: T, to: T | undefined): readonly T[] {
  const from = list.indexOf(id);
  const at = to === undefined ? -1 : list.indexOf(to);
  if (from < 0 || at < 0 || from === at) return list;
  const next = [...list];
  next.splice(from, 1);
  next.splice(at, 0, id);
  return next;
}

/** A favourite moved to where another is, as the reader drags it. */
export function moveFavourite(s: Saved, kind: FavouriteKind, id: string, to: string | undefined): Saved {
  const list = moveTo(s[kind], id, to);
  return list === s[kind] ? s : { ...s, [kind]: [...list] };
}

/** A playlist moved to where another is, in the library's order (and the sidebar's). */
export function movePlaylist(s: Saved, id: string, to: string | undefined): Saved {
  const ids = s.playlists.map((p) => p.id);
  const order = moveTo(ids, id, to);
  if (order === ids) return s;
  const byId = new Map(s.playlists.map((p) => [p.id, p] as const));
  return { ...s, playlists: order.map((x) => byId.get(x)!) };
}

/** A name as typed: spaces trimmed and collapsed, at most NAME_MAX characters. */
export function cleanName(name: string): string {
  return [...name.replace(/\s+/g, " ").trim()].slice(0, NAME_MAX).join("").trim();
}

/** An id for a new playlist, unique on this device. */
export function newPlaylistId(now = Date.now(), random = Math.random()): string {
  return `${now.toString(36)}${Math.floor(random * 36 ** 4)
    .toString(36)
    .padStart(4, "0")}`;
}

export const playlistOf = (s: Saved, id: string) => s.playlists.find((p) => p.id === id);

function updatePlaylist(s: Saved, id: string, fn: (p: Playlist) => Playlist): Saved {
  if (!playlistOf(s, id)) return s;
  return { ...s, playlists: s.playlists.map((p) => (p.id === id ? fn(p) : p)) };
}

/** A new playlist at the top, holding `poems`. An empty name stays empty: the app shows a default. */
export function createPlaylist(s: Saved, id: string, name: string, poems: string[] = []): Saved {
  if (playlistOf(s, id)) return s;
  return { ...s, playlists: [{ id, name: cleanName(name), poems: [...new Set(poems)] }, ...s.playlists] };
}

export const renamePlaylist = (s: Saved, id: string, name: string) => updatePlaylist(s, id, (p) => ({ ...p, name: cleanName(name) }));

export const deletePlaylist = (s: Saved, id: string): Saved => ({ ...s, playlists: s.playlists.filter((p) => p.id !== id) });

export const addToPlaylist = (s: Saved, id: string, poemId: string) =>
  updatePlaylist(s, id, (p) => (p.poems.includes(poemId) ? p : { ...p, poems: [...p.poems, poemId] }));

export const removeFromPlaylist = (s: Saved, id: string, poemId: string) =>
  updatePlaylist(s, id, (p) => ({ ...p, poems: p.poems.filter((x) => x !== poemId) }));

export const togglePoemInPlaylist = (s: Saved, id: string, poemId: string) =>
  playlistOf(s, id)?.poems.includes(poemId) ? removeFromPlaylist(s, id, poemId) : addToPlaylist(s, id, poemId);

/** Move to where a visible poem is; withdrawn poems keep their stored places. */
export function movePoem(s: Saved, id: string, poemId: string, neighborId: string | undefined): Saved {
  return updatePlaylist(s, id, (p) => {
    const poems = moveTo(p.poems, poemId, neighborId);
    return poems === p.poems ? p : { ...p, poems: [...poems] };
  });
}

export function playlistContent(playlist: Playlist, catalog: Catalog) {
  const known = new Map(catalog.poems.map((poem) => [poem.id, poem]));
  const poems = playlist.poems.flatMap((id) => {
    const poem = known.get(id);
    return poem ? [poem] : [];
  });
  return {
    poems,
    ids: poems.map((poem) => poem.id),
    seconds: poems.reduce((sum, poem) => sum + (poem.recitations[0]?.duration ?? 0), 0),
  };
}
