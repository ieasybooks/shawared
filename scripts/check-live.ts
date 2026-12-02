// Checks that shawared.com serves the build in apps/app/dist, as readers and
// search engines reach it. The web workflow runs it after each deploy, and for
// a commit that's already live; run it after deploying by hand too.
//
//   bun scripts/check-live.ts [--sample] [https://shawared.com]
// The deploy workflow samples the home page, the catalog, one poem in Arabic
// and English, and its recording. The default command runs the full audit.
//
// - The home page loads this build's scripts. A deploy takes a few seconds to
//   reach every location, and one that changes no script looks the same until
//   it has, so while the scripts and then anything below are off, it asks again
//   every 10 seconds, for up to two minutes each.
// - The sitemap and the published catalog are this build's, byte for byte, and
//   so are the app-links files under /.well-known, which Apple and Google fetch
//   without following a redirect.
// - Every address in the sitemap answers with its page, without a redirect, in
//   its language, revalidated on each visit.
// - A poem's loader is JSON, a hashed script is cached as immutable, and an
//   unknown address is a 404.
// - The recording that poem's page links plays from audio.shawared.com as the
//   player asks for it (scripts/verify-audio.ts).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";
import { AUDIO_HOST, type Catalog, SITE } from "@shawared/contracts";
import { IMMUTABLE } from "./recordings.ts";
import { root } from "./repository.ts";
import { servingProblem } from "./verify-audio.ts";

const REVALIDATE = "public, max-age=0, must-revalidate";
const LOADER_TYPE = "application/json; charset=utf-8";

export class LiveError extends Error {}

type Fetch = typeof fetch;
type Scope = "sample" | "full";
const ATTEMPTS = 12;

// The build's scripts, as a page loads them.
export function scripts(html: string): string[] {
  return [...new Set([...html.matchAll(/(?:src|href)="(\/_expo\/static\/[^"]+)"/g)].map((m) => m[1]!))].sort();
}

// The sitemap's addresses, as paths.
export function sitemapPaths(xml: string): string[] {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]!).pathname);
}

const get = (fetchFn: Fetch, url: string) => fetchFn(url, { redirect: "manual", signal: AbortSignal.timeout(30_000) });
const wait = (ms: number) => new Promise<void>((done) => setTimeout(done, ms));

// Waits until the home page loads the build's scripts.
export async function waitForBuild(site: string, dist: string, fetchFn: Fetch = fetch, sleep = wait, attempts = 12): Promise<void> {
  const expected = scripts(readFileSync(join(dist, "index.html"), "utf8"));
  if (!expected.length) throw new LiveError(`${join(dist, "index.html")} loads no scripts from /_expo/static; build the release first`);
  let served = "";
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await get(fetchFn, `${site}/?release-check=${Date.now()}`);
      const found = response.ok ? scripts(await response.text()) : [];
      if (found.join() === expected.join()) return;
      served = response.ok ? found.join("\n  ") || "a page without scripts" : `HTTP ${response.status}`;
    } catch (error) {
      served = (error as Error).message;
    }
    if (attempt === attempts) {
      throw new LiveError(
        `${site}/ still serves another build after ${attempts} tries. Expected:\n  ${expected.join("\n  ")}\nServed:\n  ${served}`,
      );
    }
    await sleep(10_000);
  }
}

type Want = { status: number; type: string; cache: string; lang?: "ar" | "en"; body?: string; audio?: string };
const pageAudio = (html: string) => /<meta property="og:audio" content="([^"]+)"/.exec(html)?.[1];

// The files that let the apps open shawared.com's links (apps/app/public/.well-known).
export const APP_LINKS = [".well-known/apple-app-site-association", ".well-known/assetlinks.json"];

// What's wrong with how the site serves the build, once it serves its scripts.
export async function liveProblems(
  site: string,
  dist: string,
  fetchFn: Fetch = fetch,
  scope: Scope = "full",
): Promise<{ problems: string[]; pages: number }> {
  const problems: string[] = [];
  const read = (path: string) => readFileSync(join(dist, path), "utf8");

  // Asks for path and checks the answer; returns its body when it's right.
  async function check(path: string, want: Want): Promise<string | null> {
    let response: Response;
    let body: string;
    try {
      response = await get(fetchFn, site + path);
      body = await response.text();
    } catch (error) {
      problems.push(`${path}: ${(error as Error).message}`);
      return null;
    }
    const header = (name: string) => response.headers.get(name) ?? "none";
    const wrong: string[] = [];
    if (response.status !== want.status) {
      const to = response.headers.get("location");
      wrong.push(`HTTP ${response.status}${to ? ` to ${to}` : ""}, not ${want.status}`);
    } else {
      if (!header("content-type").includes(want.type)) wrong.push(`Content-Type ${header("content-type")}`);
      if (header("cache-control") !== want.cache) wrong.push(`Cache-Control ${header("cache-control")}`);
      if (want.lang && !body.includes(`<html lang="${want.lang}"`)) wrong.push(`not the ${want.lang === "ar" ? "Arabic" : "English"} page`);
      if (want.body !== undefined && body !== want.body) wrong.push("not this build's");
      if (want.audio && pageAudio(body) !== want.audio) wrong.push("recording differs from the catalog");
    }
    if (wrong.length) {
      problems.push(`${path}: ${wrong.join(", ")}`);
      return null;
    }
    return body;
  }

  const catalog = read("content/v1/catalog.json");
  await check("/content/v1/catalog.json", { status: 200, type: "json", cache: REVALIDATE, body: catalog });
  const { poems } = JSON.parse(catalog) as Catalog;
  const selected = scope === "sample" ? poems.find((p) => p.recitations?.[0]?.audio) : poems[0];
  const poem = selected?.id;
  const audioKey = selected?.recitations?.[0]?.audio;
  let paths = poem ? [`/poems/${poem}`, `/en/poems/${poem}`] : [];
  if (scope === "full") {
    const sitemap = read("sitemap.xml");
    await check("/sitemap.xml", { status: 200, type: "xml", cache: REVALIDATE, body: sitemap });
    paths = sitemapPaths(sitemap);
    for (const file of APP_LINKS) await check(`/${file}`, { status: 200, type: "application/json", cache: REVALIDATE, body: read(file) });
    const script = scripts(read("index.html"))[0]!;
    await check(script, { status: 200, type: "javascript", cache: IMMUTABLE });
    await check(`/no-such-page-${Date.now()}`, { status: 404, type: "text/html", cache: REVALIDATE });
    if (poem) {
      const loader = await check(`/_expo/loaders/poems/${poem}`, { status: 200, type: LOADER_TYPE, cache: REVALIDATE });
      if (loader !== null && (JSON.parse(loader) as { bundle?: { poem?: { id?: string } } }).bundle?.poem?.id !== poem) {
        problems.push(`/_expo/loaders/poems/${poem}: not ${poem}'s data`);
      }
    }
  }
  const html: Record<string, string | null> = {};
  for (let i = 0; i < paths.length; i += 8) {
    await Promise.all(
      paths.slice(i, i + 8).map(async (path) => {
        const lang = path === "/en" || path.startsWith("/en/") ? "en" : "ar";
        html[path] = await check(path, {
          status: 200,
          type: "text/html",
          cache: REVALIDATE,
          lang,
          audio: scope === "sample" && audioKey ? `${AUDIO_HOST}/${audioKey}` : undefined,
        });
      }),
    );
  }

  if (!poem) problems.push(scope === "sample" ? "the catalog has no recorded poems" : "the catalog has no poems");
  else {
    const page = html[`/poems/${poem}`];
    const audio = page && pageAudio(page);
    if (page === undefined) problems.push(`the sitemap doesn't list /poems/${poem}`);
    else if (page !== null && !audio) problems.push(`/poems/${poem} links no recording (og:audio)`);
    else if (audio) {
      const problem = await servingProblem(audio, fetchFn);
      if (problem) problems.push(`${audio}, the recording /poems/${poem} links: ${problem}`);
    }
  }

  return { problems, pages: paths.length };
}

// Waits for the build's scripts, then checks the rest until it's right; throws
// what's still wrong after the last try. Returns the number of pages checked.
export async function checkLive(
  site: string,
  dist: string,
  fetchFn: Fetch = fetch,
  sleep = wait,
  attempts = ATTEMPTS,
  scope: Scope = "full",
): Promise<number> {
  await waitForBuild(site, dist, fetchFn, sleep, attempts);
  for (let attempt = 1; ; attempt++) {
    const { problems, pages } = await liveProblems(site, dist, fetchFn, scope);
    if (!problems.length) return pages;
    if (attempt === attempts) {
      throw new LiveError(
        `${site} serves this build's scripts, but after ${attempts} tries:\n${problems.map((p) => `  - ${p}`).join("\n")}`,
      );
    }
    await sleep(10_000);
  }
}

if (import.meta.main) {
  const { values, positionals } = parseArgs({ options: { sample: { type: "boolean" } }, allowPositionals: true });
  const site = (positionals[0] ?? SITE).replace(/\/+$/, "");
  const dist = join(root(), "apps/app/dist");
  try {
    const pages = await checkLive(site, dist, fetch, wait, ATTEMPTS, values.sample ? "sample" : "full");
    console.log(
      values.sample
        ? `${site} serves this build's home, catalog, Arabic and English poem pages and recording.`
        : `${site} passed the full audit of ${pages} pages.`,
    );
  } catch (error) {
    if (!(error instanceof LiveError)) throw error;
    console.error(error.message);
    process.exit(1);
  }
}
