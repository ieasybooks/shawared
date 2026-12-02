import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { expect, test } from "@playwright/test";
import { AUDIO_HOST, bundlePath, Catalog, catalogPath, SITE, UI_LANGS } from "@shawared/contracts";
import { pathInLang, paths } from "../apps/app/src/lib/routes";
import { servingProblem } from "../scripts/verify-audio";
import { waitForApp } from "./app-ready";

const content = resolve(import.meta.dirname, "../apps/app/public/content");
const catalog = Catalog.parse(JSON.parse(readFileSync(resolve(content, catalogPath()), "utf8")));
// On a PR, HEAD is GitHub's test merge and its first parent is the base. A
// shallow local checkout without that parent still samples the newest recording.
const diff = spawnSync("git", ["diff", "--name-only", "HEAD^", "HEAD", "--", "content/poems"], { encoding: "utf8" });
const changed = new Set(diff.status === 0 ? diff.stdout.split("\n").map((path) => path.split("/")[2]) : []);
const recorded = catalog.poems.filter((poem) => poem.recitations[0]?.audio);
const poem = recorded.find((poem) => changed.has(poem.id)) ?? recorded[0];
if (!poem) throw new Error("The smoke test needs a published poem with a recording.");
const { id } = poem;
const audio = `${AUDIO_HOST}/${poem.recitations[0]!.audio}`;

test("the Arabic home page opens the current catalog", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await waitForApp(page);
  await expect(page.locator("html")).toHaveAttribute("lang", "ar");
  await expect(page.locator(`a[href="${paths.poem(catalog.poems[0]!.id)}"]`).first()).toBeVisible();
});

for (const lang of UI_LANGS) {
  test(`${lang} poem page · ${id}`, async ({ page }) => {
    const path = pathInLang(paths.poem(id), lang);
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await waitForApp(page);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", SITE + path);
    await expect(page.locator('meta[property="og:audio"]')).toHaveAttribute("content", audio);
    if (lang === "en") {
      await page.getByRole("button", { name: "Play", exact: true }).first().click();
      const clock = page.getByRole("slider").first();
      await expect.poll(async () => Number(await clock.getAttribute("aria-valuenow")), { timeout: 15_000 }).toBeGreaterThan(0);
    }
  });
}

test(`published verse data · ${id}`, async ({ request }) => {
  const path = bundlePath(id, "en");
  const response = await request.get("/content/" + path, { maxRedirects: 0 });
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/json");
  expect(await response.text()).toBe(readFileSync(resolve(content, path), "utf8"));
});

test(`public recording accepts a one-byte range · ${id}`, async () => {
  expect(await servingProblem(audio)).toBeNull();
});
