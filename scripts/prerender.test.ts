import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterAll, describe, expect, it } from "vitest";
import { addressOf, fileOf, loaderKey, match, mergeAssets, pagesOf, prerender } from "./prerender.ts";

const scratch = mkdtempSync(join(tmpdir(), "shawared-prerender-"));
afterAll(() => rmSync(scratch, { recursive: true, force: true }));

function folder(files: Record<string, string>): string {
  const dir = mkdtempSync(join(scratch, "dir-"));
  for (const [path, text] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, path)), { recursive: true });
    writeFileSync(join(dir, path), text);
  }
  return dir;
}

const ENTRY = "/_expo/static/js/web/entry-1.js";

/** A server build as Expo exports it, small: a home page, one poem, and the not-found page. */
const serverBuild = () =>
  folder({
    "package.json": JSON.stringify({ type: "commonjs" }),
    "server/_expo/routes.json": JSON.stringify({
      htmlRoutes: [
        { file: "./(tabs)/index.tsx", page: "/(tabs)/index", namedRegex: "^/(?:/)?$", routeKeys: {} },
        {
          file: "./poems/[id].tsx",
          page: "/poems/[id]",
          namedRegex: "^/poems/(?<id>[^/]+?)(?:/)?$",
          routeKeys: { id: "id" },
          loader: "_expo/loaders/poems/[id].js",
        },
      ],
      notFoundRoutes: [
        {
          file: "./+not-found.tsx",
          page: "/+not-found",
          namedRegex: "^(?:/(?<notfound>.+?))?(?:/)?$",
          routeKeys: { notfound: "not-found" },
        },
      ],
      assets: { css: [], js: [ENTRY] },
      rendering: { mode: "ssr", file: "_expo/server/render.js" },
    }),
    "server/_expo/server/render.js": `
      const leaf = (path) => ({ path, screens: {} });
      exports.getManifest = async () => ({
        screens: {
          "+not-found": leaf("*not-found"),
          "(tabs)": { path: "(tabs)", screens: { index: leaf("") } },
          "poems/[id]": leaf("poems/:id"),
          "poems/x": leaf("poems/x"),
        },
      });
      exports.resolveMetadata = async () => null;
      exports.getStreamingContent = async (location, options) =>
        "<p>" + location.pathname + " " + options.assets.js.join() + " " + JSON.stringify(options.loader ?? null) + "</p>";
    `,
    "server/_expo/loaders/poems/[id].js": `exports.loader = async (_, params) => ({ id: params.id });`,
    [`client${ENTRY}`]: "",
    "client/content/v1/catalog.json": "{}",
  });

describe("prerender", () => {
  it("renders every page with its loader's data, into the site, once for each build", async () => {
    const build = serverBuild();
    const site = join(scratch, "site");
    expect(await prerender({ build, site, concurrency: 2 })).toMatchObject({ pages: 3, loaders: 1 });
    expect(readFileSync(join(site, "poems/x.html"), "utf8")).toBe(`<p>/poems/x ${ENTRY} {"data":{"id":"x"},"key":"/poems/x"}</p>`);
    expect(readFileSync(join(site, "index.html"), "utf8")).toBe(`<p>/ ${ENTRY} null</p>`);
    expect(existsSync(join(site, "+not-found.html"))).toBe(true);
    expect(JSON.parse(readFileSync(join(site, "_expo/loaders/poems/x"), "utf8"))).toEqual({ id: "x" });

    // The client's files are the site now: a second run would leave the site its pages alone.
    const before = readdirSync(site, { recursive: true }).sort();
    await expect(prerender({ build, site, concurrency: 2 })).rejects.toThrow(/export again/);
    expect(readdirSync(site, { recursive: true }).sort()).toEqual(before);
    expect(existsSync(join(build, "client"))).toBe(false);
  });

  it.each([0, -1, 1.5, NaN])("renders nothing with a concurrency of %s", async (concurrency) => {
    const build = serverBuild();
    const site = folder({ "index.html": "the site" });
    await expect(prerender({ build, site, concurrency })).rejects.toThrow(/--concurrency/);
    expect(readFileSync(join(site, "index.html"), "utf8")).toBe("the site");
    expect(existsSync(join(build, "client", ENTRY))).toBe(true);
  });
});

// The routes as Expo's manifest gives them (React Navigation's linking config), with a
// dynamic route both as itself and once for each of its static params.
const leaf = (path: string) => ({ path, screens: {} });
const screens = {
  "+not-found": leaf("*not-found"),
  about: leaf("about"),
  "(tabs)": { path: "(tabs)", screens: { index: leaf(""), poets: leaf("poets") } },
  en: {
    path: "en",
    screens: { "(tabs)": { path: "(tabs)", screens: { index: leaf("") } }, "poems/[id]": leaf("poems/:id"), "poems/x": leaf("poems/x") },
  },
  "meters/index": leaf("meters"),
  "poems/[id]": leaf("poems/:id"),
  "poems/x": leaf("poems/x"),
};

describe("pagesOf", () => {
  it("lists each page once, as the static export names it, with a dynamic route's own name", () => {
    expect(pagesOf(screens).sort()).toEqual(
      [
        "+not-found",
        "about",
        "(tabs)/index",
        "(tabs)/poets",
        "en/(tabs)/index",
        "en/poems/[id]",
        "en/poems/x",
        "meters/index",
        "poems/[id]",
        "poems/x",
      ].sort(),
    );
  });
});

describe("a page's file and address", () => {
  it.each([
    ["(tabs)/index", "index.html", "/"],
    ["(tabs)/poets", "poets.html", "/poets"],
    ["en/(tabs)/index", "en/index.html", "/en"],
    ["meters/index", "meters/index.html", "/meters"],
    ["poems/x", "poems/x.html", "/poems/x"],
    ["+not-found", "+not-found.html", "/+not-found"],
  ])("%s is %s at %s", (page, file, address) => {
    expect(fileOf(page)).toBe(file);
    expect(addressOf(page)).toBe(address);
  });
});

describe("match", () => {
  const route = (page: string, namedRegex: string, routeKeys: Record<string, string> = {}) => ({
    file: `.${page}.tsx`,
    page,
    namedRegex,
    routeKeys,
  });
  const routes = [route("/(tabs)/poets", "^/poets(?:/)?$"), route("/poems/[id]", "^/poems/(?<id>[^/]+?)(?:/)?$", { id: "id" })];

  it("finds the route a server would, with its params", () => {
    expect(match(routes, "/poems/x")).toEqual({ route: routes[1], params: { id: "x" } });
    expect(match(routes, "/poets")).toEqual({ route: routes[0], params: {} });
  });

  it("finds none for an address no route has", () => {
    expect(match(routes, "/nowhere")).toBeNull();
  });
});

describe("loaderKey", () => {
  it("puts the params into the route's page", () => {
    expect(loaderKey("/poems/[id]", { id: "x" })).toBe("/poems/x");
    expect(loaderKey("/en/(tabs)/index", {})).toBe("/en/(tabs)/index");
    expect(loaderKey("/docs/[...rest]", { rest: ["a", "b"] })).toBe("/docs/a/b");
  });
});

describe("mergeAssets", () => {
  it("puts the site's assets before the route's own", () => {
    expect(mergeAssets({ js: ["/entry.js"], favicon: "/favicon.ico" }, { js: ["/route.js"] })).toEqual({
      css: [],
      js: ["/entry.js", "/route.js"],
      favicon: "/favicon.ico",
    });
  });
});
