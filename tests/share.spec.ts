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
});

test("a browser that can't share files downloads the image instead", async ({ page }) => {
  await open(page);
  await pressPoemAction(page, "مشاركة الأبيات");
  await bayt(page, 1).click();
  await page.getByRole("button", { name: "التالي", exact: true }).click();
  await imageSize(page);
  const canShare = await page.evaluate(
    () => typeof navigator.canShare === "function" && navigator.canShare({ files: [new File([], "x.png", { type: "image/png" })] }),
  );
  await expect(page.getByRole("dialog").getByRole("button", { name: "مشاركة", exact: true })).toHaveCount(canShare ? 1 : 0);
  const [file] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "تنزيل", exact: true }).click()]);
  expect(file.suggestedFilename()).toBe("shawared-taqulu-buthaynatu-1.png");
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
