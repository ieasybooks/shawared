// Renders the web site's pages ahead of time from Expo's server build, a few at
// a time, in place of Expo's own static export. The web exports run it
// (apps/app's export:web and export:web:clean; docs/web-deployment.md).
//
// Expo's static export (web.output "static") starts every page at once, and for
// each page bundles and runs the route's loader again, so its memory grows with
// the pages, about 20 MB each (expo/expo#54288): at 381 poems it passed the 4 GB
// a Node heap has on GitHub's runners. Its server build (web.output "server",
// which app.config.ts picks for the exports) holds the same renderer,
// `_expo/server/render.js`, and each route's loader, built once, for a server
// to run on each request. This runs them for every page as the static export
// does (the same calls, options and loader data) and writes each page, with
// its loader's data, among the client's files:
//
// - pages: the routes Expo finds, a route with `generateStaticParams` once for
//   each of its params, named as the static export names them (poems/x.html,
//   en/index.html), and the not-found page (+not-found.html). It leaves out the
//   copies the static export adds under group names ("(tabs)/poets.html") and
//   the pages it renders for a dynamic route's own name ("poems/[id].html"),
//   which no address reaches.
// - loader data: _expo/loaders/<key>, as the static export files it.
//
// Then it moves the client's files, the site, to apps/app/dist. Memory stays
// level however many pages there are: about 55 MB of live heap at 3,200 pages.
//
// It reads the build from apps/app/dist-server, where the web exports put it.
// A build renders once: its client's files become the site, so a second run
// fails and leaves the site alone. Export again to render again.
//
//   node scripts/prerender.ts [--concurrency 6]
import { existsSync, mkdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { parseArgs } from "node:util";

const APP = resolve(dirname(fileURLToPath(import.meta.url)), "../apps/app");
/** Where the web exports (apps/app's package.json) put Expo's server build, and the site. */
const BUILD = join(APP, "dist-server");
const SITE = join(APP, "dist");

type Params = Record<string, string | string[]>;
type Assets = { css?: unknown[]; externalCss?: unknown[]; js?: string[]; favicon?: string };
type ManifestRoute = {
  file: string;
  page: string;
  namedRegex: string;
  routeKeys: Record<string, string>;
  loader?: string;
  assets?: Assets;
  generated?: boolean;
};
type RoutesManifest = {
  htmlRoutes: ManifestRoute[];
  notFoundRoutes: ManifestRoute[];
  assets?: Assets;
  rendering?: { mode: string; file: string };
};
type RenderOptions = {
  route: { file: string; page: string };
  params: Params;
  assets: Assets;
  metadata?: unknown;
  loader?: { data: unknown; key: string };
  hydrate: boolean;
  output: "static";
};
type RenderModule = {
  getManifest(options: { preserveApiRoutes: boolean } & Record<string, unknown>): Promise<{ screens: Screens }>;
  resolveMetadata(input: { route: { file: string; page: string }; request: undefined; params: Params }): Promise<unknown>;
  getStreamingContent(location: URL, options: RenderOptions): Promise<string>;
};
type Screens = Record<string, string | Screen>;
type Screen = { path?: string; screens?: Screens; _route?: unknown };
type LoaderModule = { loader(request: undefined, params: Params): unknown };

/** Any origin: the renderer reads the path and query only. */
const ORIGIN = "http://localhost";

/**
 * The pages a static export of `screens` (React Navigation's linking config, which Expo
 * builds with every route's static params) writes, as paths with their group segments: the
 * walk of Expo's `getHtmlFiles` (@expo/cli export/exportStaticAsync), without its copies
 * under group names.
 */
export function pagesOf(screens: Screens): string[] {
  const pages = new Set<string>();
  const walk = (screens: Screens, base: string) => {
    for (const [key, value] of Object.entries(screens)) {
      let leaf: string | null = null;
      if (typeof value === "string") leaf = value;
      else if (value.screens && Object.keys(value.screens).length === 0) leaf = key === `${value.path}/index` ? key : (value.path ?? "");
      if (leaf !== null) {
        let file = base + leaf;
        if (leaf === "") file = base === "" ? "index" : base.endsWith("/") ? `${base}index` : base.slice(0, -1);
        else if (withoutGroups(file) === "") file += "/index";
        pages.add(file);
      } else if (typeof value === "object" && value.screens) {
        walk(value.screens, value.path ? `${base}${value.path}/` : base);
      }
    }
  };
  walk(screens, "");
  return [...pages].map((page) =>
    page
      .split("/")
      .map((part) =>
        part === "*not-found"
          ? "+not-found"
          : part.startsWith(":")
            ? `[${part.slice(1)}]`
            : part.startsWith("*")
              ? `[...${part.slice(1)}]`
              : part,
      )
      .join("/"),
  );
}

const withoutGroups = (path: string) =>
  path
    .split("/")
    .filter((part) => !/^\(.+\)$/.test(part))
    .join("/");

/** A page's file in the export: its path without group segments, "index" kept. */
export const fileOf = (page: string) => `${withoutGroups(page)}.html`;

/** The address a page is served at: "en/index" is /en, "(tabs)/poets" is /poets. */
export const addressOf = (page: string) => `/${withoutGroups(page).replace(/(^|\/)index$/, "")}`;

/** The route a server would match an address to (expo-server's `parseParams`, in order). */
export function match(routes: ManifestRoute[], address: string): { route: ManifestRoute; params: Params } | null {
  for (const route of routes) {
    const found = new RegExp(route.namedRegex).exec(address);
    if (!found) continue;
    const params: Params = {};
    for (const [key, value] of Object.entries(found.groups ?? {})) {
      const name = route.routeKeys[key];
      if (name != null && value != null) params[name] = value;
    }
    return { route, params };
  }
  return null;
}

/** expo-server's `resolveLoaderContextKey`: "/poems/[id]" with { id: "x" } is "/poems/x". */
export function loaderKey(page: string, params: Params): string {
  const key = page
    .replace(/^\//, "")
    .split("/")
    .map((segment) => {
      const deep = /^\[\.\.\.(.+)\]$/.exec(segment)?.[1];
      if (deep) return params[deep] == null ? segment : ([] as string[]).concat(params[deep]).join("/");
      const name = /^\[(.+)\]$/.exec(segment)?.[1];
      if (name) return params[name] == null ? segment : String(params[name]);
      return segment;
    });
  return `/${key.join("/")}`;
}

/** expo-server's `mergeAssets`: the site's assets, then the route's own chunks. */
export function mergeAssets(site: Assets = {}, route: Assets = {}): Assets {
  const externalCss = [...(site.externalCss ?? []), ...(route.externalCss ?? [])];
  return {
    css: [...(site.css ?? []), ...(route.css ?? [])],
    ...(externalCss.length ? { externalCss } : {}),
    js: [...(site.js ?? []), ...(route.js ?? [])],
    favicon: site.favicon,
  };
}

/**
 * Runs `task` over `items`, `limit` at a time. After each task it lets Node's event loop
 * turn: a render settles through promises alone, so without that the loop would never reach
 * the callbacks React leaves with `setImmediate` after each page, and they would hold every
 * page's request, loader data included, until the end.
 */
async function pool<T>(items: T[], limit: number, task: (item: T) => Promise<void>) {
  let next = 0;
  const worker = async () => {
    while (next < items.length) {
      await task(items[next++]!);
      await new Promise((resolve) => setImmediate(resolve));
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker));
}

export type Options = {
  /** Expo's server build: server/, with the renderer and the loaders, and client/, the browser's files. */
  build: string;
  /** Where the site goes: the client's files and the pages. Whatever is there is replaced. */
  site: string;
  /** How many pages render at a time. */
  concurrency: number;
  /** The Expo Router plugin's options (app.json's), which Expo hands the manifest as well. */
  router?: Record<string, unknown>;
};

/**
 * Renders every page of `build` among its client's files, then moves them to `site`. Fails,
 * before writing anything, unless the client's files are all there: after a run they're the
 * site, and the pages alone would replace it.
 */
export async function prerender({ build, site, concurrency, router = {} }: Options) {
  if (!Number.isSafeInteger(concurrency) || concurrency < 1) throw new Error("--concurrency takes a whole number of pages, 1 or more");
  const server = join(build, "server");
  const client = join(build, "client");
  const manifest = JSON.parse(readFileSync(join(server, "_expo/routes.json"), "utf8")) as RoutesManifest;
  if (manifest.rendering?.mode !== "ssr") throw new Error(`${build} isn't a server build: export it with web.output "server"`);
  const scripts = manifest.assets?.js ?? [];
  const missing = scripts.filter((script) => !existsSync(join(client, script)));
  if (!scripts.length || missing.length) {
    throw new Error(
      `${client} lacks the site's scripts (${missing.join(", ") || "the manifest names none"}): a run has made it a site already; export again`,
    );
  }
  const require = createRequire(import.meta.url);
  const render = require(join(server, manifest.rendering.file)) as RenderModule;
  const loaders = new Map<string, LoaderModule>();
  const loaderOf = (file: string) => {
    if (!loaders.has(file)) loaders.set(file, require(join(server, file)) as LoaderModule);
    return loaders.get(file)!;
  };

  const started = performance.now();
  const routes = await render.getManifest({ preserveApiRoutes: false, ...router });
  const pages = pagesOf(routes.screens).filter((page) => !page.includes("["));
  if (!pages.length) throw new Error(`${build}'s routes have no pages`);
  let written = 0;
  let largest = { page: "", size: 0 };
  await pool(pages, concurrency, async (page) => {
    const address = addressOf(page);
    try {
      const found = page === "+not-found" ? match(manifest.notFoundRoutes, address) : match(manifest.htmlRoutes, address);
      if (!found) throw new Error("no route matches it");
      const { route, params } = found;
      const target = { file: route.file, page: route.page };
      const options: RenderOptions = {
        route: target,
        params,
        assets: mergeAssets(manifest.assets, route.assets),
        metadata: await render.resolveMetadata({ route: target, request: undefined, params }),
        hydrate: true,
        output: "static",
      };
      if (route.loader) {
        // As Expo files it: through a JSON response, so the data is what a fetch would read.
        const data = JSON.parse(JSON.stringify((await loaderOf(route.loader).loader(undefined, params)) ?? null));
        const key = loaderKey(route.page, params);
        options.loader = { data, key };
        write(join(client, "_expo/loaders", key), JSON.stringify(data, null, 2));
      }
      const html = await render.getStreamingContent(new URL(address, ORIGIN), options);
      write(join(client, fileOf(page)), html);
      written++;
      if (html.length > largest.size) largest = { page: address, size: html.length };
    } catch (error) {
      throw new Error(`rendering ${address}: ${error instanceof Error ? error.message : String(error)}`, { cause: error });
    }
  });

  if (existsSync(site)) rmSync(site, { recursive: true });
  renameSync(client, site);
  return { pages: written, loaders: loaders.size, largest, seconds: (performance.now() - started) / 1000 };
}

async function main() {
  const { values } = parseArgs({ options: { concurrency: { type: "string", default: "6" } } });
  const concurrency = /^\d+$/.test(values.concurrency) ? Number(values.concurrency) : NaN;
  // The pages' server code reads the published content from the app's folder (src/server/content.ts).
  process.chdir(APP);
  // With app.json's `sitemap: false`, no /_sitemap page.
  const expo = createRequire(createRequire(join(APP, "package.json")).resolve("expo/package.json"));
  const { getConfig } = expo("@expo/config") as {
    getConfig(root: string): { exp: { extra?: { router?: Record<string, unknown> } } };
  };
  const router = getConfig(APP).exp.extra?.router ?? {};

  const { pages, loaders, largest, seconds } = await prerender({ build: BUILD, site: SITE, concurrency, router });
  console.log(
    `prerendered ${pages} pages in ${seconds.toFixed(1)} s, ${concurrency} at a time, into ${SITE} ` +
      `(${loaders} loaders; the largest page, ${largest.page}, ${(largest.size / 2 ** 20).toFixed(1)} MB)`,
  );
}

function write(file: string, contents: string) {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, contents);
}

if (import.meta.main) await main();
