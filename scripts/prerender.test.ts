import { describe, expect, it } from "vitest";
import { addressOf, fileOf, loaderKey, match, mergeAssets, pagesOf } from "./prerender.ts";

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
