import { waitForApp } from "./app-ready";
import { pressPoemAction } from "./poem-actions";
// Sharing abyat as an image (features/share): picking them on the poem's page, and the image
// the browser draws of them, shaped by how many there are.
import { expect, test, type Page } from "@playwright/test";

const POEM = "/poems/taqulu-buthaynatu";
const AR = "٠١٢٣٤٥٦٧٨٩";
const bayt = (page: Page, n: number) =>
  page.getByRole("checkbox", { name: `البيت ${String(n).replace(/\d/g, (d) => AR[+d]!)}`, exact: true });
const bar = (page: Page) => page.getByText(/^(اختر حتى|.* من ٥$)/).filter({ visible: true });

async function open(page: Page, path = POEM) {
  await page.goto(path);
  await waitForApp(page);
}

/** The picked image's size in pixels, once the preview has made it. */
async function imageSize(page: Page) {
  const image = page.getByRole("dialog").locator("img").first();
  await expect(image).toBeVisible({ timeout: 20_000 });
  return image.evaluate(async (img: HTMLImageElement) => {
    await img.decode();
    return { width: img.naturalWidth, height: img.naturalHeight };
  });
}

test("picked abyat make an image whose shape follows their count", async ({ page }) => {
  await open(page);
  await pressPoemAction(page, "مشاركة الأبيات");
  await expect(bar(page)).toHaveText("اختر حتى ٥ أبيات");
  for (const n of [1, 2, 4]) await bayt(page, n).click();
  await expect(bayt(page, 2)).toBeChecked();
  await expect(bayt(page, 3)).not.toBeChecked();
  await expect(bar(page)).toHaveText("٣ أبيات من ٥");

  await page.getByRole("button", { name: "التالي", exact: true }).click();
  expect(await imageSize(page)).toEqual({ width: 1080, height: 1350 });

  // ✕ goes back to the picked abyat; one less makes a square.
  await page.getByRole("dialog").getByRole("button", { name: "إغلاق", exact: true }).click();
  await bayt(page, 4).click();
  await page.getByRole("button", { name: "التالي", exact: true }).click();
  expect(await imageSize(page)).toEqual({ width: 1080, height: 1080 });
});

test("the image holds five abyat; the others fade until one is taken out", async ({ page }) => {
  await open(page);
  await pressPoemAction(page, "مشاركة الأبيات");
  for (const n of [1, 2, 3, 4, 5]) await bayt(page, n).click();
  await expect(page.getByText("هذا أقصى ما تتّسع له الصورة").filter({ visible: true })).toBeVisible();
  await bayt(page, 6).click();
  await expect(bayt(page, 6)).not.toBeChecked();
  await expect(bayt(page, 6)).toHaveCSS("opacity", "0.4");
  await bayt(page, 3).click();
  await bayt(page, 6).click();
  await expect(bayt(page, 6)).toBeChecked();
  await page.getByRole("button", { name: "التالي", exact: true }).click();
  expect(await imageSize(page)).toEqual({ width: 1080, height: 1920 });
});

test("a bayt's explanation starts the picking with that bayt", async ({ page }) => {
  await open(page);
  await page.getByLabel("البيت ٢", { exact: true }).click({ position: { x: 40, y: 12 } });
  await page.getByRole("button", { name: "شارك هذا البيت", exact: true }).filter({ visible: true }).click();
  await expect(bayt(page, 2)).toBeChecked();
  await expect(bar(page)).toHaveText("بيت واحد من ٥");
  // Picking stops with Cancel, and the bayt opens its explanation again.
  await page.getByRole("button", { name: "إلغاء", exact: true }).click();
  await expect(page.getByRole("checkbox")).toHaveCount(0);
});

test("with translations each half carries its own, and the image holds four", async ({ page }) => {
  await open(page, `/en${POEM}`);
  await pressPoemAction(page, "Share verses");
  for (const n of [1, 2, 3, 4]) await page.getByRole("checkbox", { name: `Verse ${n}`, exact: true }).click();
  await expect(page.getByText("That's all the image holds").filter({ visible: true })).toBeVisible();
  await expect(page.getByText("4 of 4 verses").filter({ visible: true })).toBeVisible();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  expect(await imageSize(page)).toEqual({ width: 1080, height: 1920 });
  const card = page.getByTestId("share-card");
  for (const line of ["Buthayna said, when she saw", "streaks of red in my hair:", "in the nights we spent at Dhu Jahwar,"])
    await expect(card.getByText(line, { exact: true })).toHaveCount(1);
});

/** Makes the browser able to share files or not; `share` records what it was given, or backs out. */
async function webShare(page: Page, can: "none" | "share" | "abort") {
  await page.addInitScript((can) => {
    const shared: string[] = [];
    Object.assign(window, { shared });
    Object.defineProperty(navigator, "canShare", { configurable: true, value: () => can !== "none" });
    Object.defineProperty(navigator, "share", {
      configurable: true,
      value: async (data: ShareData) => {
        if (can === "abort") throw new DOMException("The share was cancelled", "AbortError");
        shared.push(...(data.files ?? []).map((f) => f.name));
      },
    });
  }, can);
}

async function pickAndShow(page: Page, abyat: number[]) {
  await open(page);
  await pressPoemAction(page, "مشاركة الأبيات");
  for (const n of abyat) await bayt(page, n).click();
  await page.getByRole("button", { name: "التالي", exact: true }).click();
  await imageSize(page);
}

test("where the browser can't share files, the image is copied or downloaded", async ({ page }) => {
  await webShare(page, "none");
  await pickAndShow(page, [1]);
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByRole("button", { name: "مشاركة", exact: true })).toHaveCount(0);
  const [file] = await Promise.all([page.waitForEvent("download"), dialog.getByRole("button", { name: "تنزيل", exact: true }).click()]);
  expect(file.suggestedFilename()).toBe("shawared-taqulu-buthaynatu-1.png");
});

test("shared through the browser, the reader is back on the poem", async ({ page }) => {
  await webShare(page, "share");
  await pickAndShow(page, [1, 3]);
  await page.getByRole("dialog").getByRole("button", { name: "مشاركة", exact: true }).click();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("checkbox")).toHaveCount(0);
  expect(await page.evaluate(() => (window as unknown as { shared: string[] }).shared)).toEqual(["shawared-taqulu-buthaynatu-1-3.png"]);
});

test("backing out of the browser's share sheet keeps the image open", async ({ page }) => {
  await webShare(page, "abort");
  await pickAndShow(page, [2]);
  await page.getByRole("dialog").getByRole("button", { name: "مشاركة", exact: true }).click();
  await expect(page.getByRole("dialog").locator("img")).toBeVisible();
  await expect(page.getByRole("dialog").getByRole("button", { name: "مشاركة", exact: true })).toBeEnabled();
});

test("a bayt is picked with Space too, without playing or pausing the recitation", async ({ page }) => {
  await open(page);
  await pressPoemAction(page, "مشاركة الأبيات");
  await bayt(page, 2).focus();
  await page.keyboard.press("Space");
  await expect(bayt(page, 2)).toBeChecked();
  // Space away from the abyat still plays: had the first Space played too, this one would pause.
  await page.evaluate(() => (document.activeElement as HTMLElement | null)?.blur());
  await page.keyboard.press("Space");
  await expect.poll(() => page.evaluate(() => navigator.mediaSession.playbackState)).toBe("playing");
});

test("Escape puts the image away, then stops the picking", async ({ page }) => {
  await open(page);
  await pressPoemAction(page, "مشاركة الأبيات");
  await bayt(page, 1).click();
  await page.getByRole("button", { name: "التالي", exact: true }).click();
  await imageSize(page);
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(bayt(page, 1)).toBeChecked();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("checkbox")).toHaveCount(0);
});

test("Escape in a question asked while picking, or on a page opened over the poem, leaves the picking alone", async ({ page }) => {
  await open(page);
  await pressPoemAction(page, "مشاركة الأبيات");
  await bayt(page, 1).click();
  await pressPoemAction(page, "أضف إلى قائمة");
  await page.getByRole("menuitem", { name: "قائمة جديدة", exact: true }).click();
  await expect(page.getByRole("textbox", { name: "اسم القائمة" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("textbox", { name: "اسم القائمة" })).toHaveCount(0);
  await expect(bayt(page, 1)).toBeChecked();

  await page.locator('a[href="/poets/jamil-buthayna"]').filter({ visible: true }).first().click();
  await expect(page).toHaveURL(/\/poets\/jamil-buthayna$/);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "رجوع", exact: true }).filter({ visible: true }).first().click();
  await expect(bayt(page, 1)).toBeChecked();
});
