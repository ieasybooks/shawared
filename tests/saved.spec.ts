import { waitForApp } from "./app-ready";
import { pressPoemAction } from "./poem-actions";
import { hasHandler, press, sessionTitle, watchMediaSession } from "./media-session";
// What the reader keeps (features/saved): favourite poems, poets and reciters, and playlists,
// saved in the browser and shown in the library tab. Downloads are the apps' only.
import { expect, test, type Locator, type Page } from "@playwright/test";

type CatalogPoem = { id: string; title: string; poet: string; recitations: { reciter: string }[] };
type Catalog = { poems: CatalogPoem[]; poets: Record<string, { name: string }>; reciters: Record<string, { name: string }> };

async function catalogOf(page: Page): Promise<Catalog> {
  const res = await page.request.get("/content/v1/catalog.json");
  return (await res.json()) as Catalog;
}

/** What is on the current screen: screens you left stay mounted behind it, inert. */
const live = (page: Page, locator: Locator) => locator.and(page.locator(":not([inert]):not([inert] *)")).filter({ visible: true }).first();
const button = (page: Page, name: string) => live(page, page.getByRole("button", { name, exact: true }));
/** A section of the app: a tab on phones, a link in the header's navigation on wide windows. */
const section = (page: Page, name: string) =>
  live(page, page.getByRole("tab", { name, exact: true }).or(page.getByRole("navigation").getByRole("link", { name, exact: true })));
/** A verse or a title on screen, whatever kashida stretches it with. */
const titled = (page: Page, title: string) => live(page, page.getByText(new RegExp(`^${[...title].join("ـ*")}$`)));

function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  return errors;
}

/** Opens a page and waits until React has taken it over, so taps do something. */
async function open(page: Page, path: string) {
  await page.goto(path);
  await waitForApp(page);
}

/** The library tab: from the header on wide windows; phones show the tabs only on tab pages. */
async function openLibrary(page: Page) {
  const tab = section(page, "مكتبتي");
  if (await tab.isVisible()) await tab.click();
  else await open(page, "/library");
  await expect(page).toHaveURL(/\/library$/);
}

/** Drags a row by its grip until it is over another row: by touch on phones, by mouse on computers. */
async function dragOnto(page: Page, grip: Locator, target: Locator) {
  const from = (await grip.boundingBox())!;
  const to = (await target.boundingBox())!;
  const x = from.x + from.width / 2;
  const y0 = from.y + from.height / 2;
  const y1 = to.y + to.height / 2;
  const steps = 12;
  if (await page.evaluate(() => matchMedia("(pointer: coarse)").matches)) {
    const cdp = await page.context().newCDPSession(page);
    const touch = (type: "touchStart" | "touchMove" | "touchEnd", y: number) =>
      cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
    await touch("touchStart", y0);
    for (let i = 1; i <= steps; i++) await touch("touchMove", y0 + ((y1 - y0) * i) / steps);
    await touch("touchEnd", y1);
  } else {
    await page.mouse.move(x, y0);
    await page.mouse.down();
    await page.mouse.move(x, y1, { steps });
    await page.mouse.up();
  }
}

const stored = (page: Page) =>
  page.evaluate(() => JSON.parse(localStorage.getItem("shawared.saved.v1") ?? "{}") as { poems: string[]; playlists: { id: string }[] });

test("both historic poet links and favourites open Sultan al-Sabhan's two poems", async ({ page }) => {
  const canonical = "sultan-al-shammari";
  const former = "sultan-al-subhan";
  await open(page, "/en/library");
  await page.evaluate((poets) => localStorage.setItem("shawared.saved.v1", JSON.stringify({ poets })), [former, canonical]);
  await page.reload();
  await expect(page.locator(`a[href="/en/poets/${canonical}"]`).filter({ visible: true })).toHaveCount(1);
  await expect(page.locator(`a[href="/en/poets/${former}"]`)).toHaveCount(0);
  for (const prefix of ["", "/en"]) {
    await open(page, `${prefix}/poets/${former}`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", `https://shawared.com${prefix}/poets/${canonical}`);
    for (const poem of ["jarra", "hadiyat-uli-al-fahm"]) {
      await expect(page.locator(`a[href="${prefix}/poems/${poem}"]`).first()).toBeVisible();
    }
  }
  await page.getByRole("button", { name: "Remove from favourites" }).click();
  await open(page, `/en/poets/${canonical}`);
  await expect(page.getByRole("button", { name: "Add to favourites" })).toBeVisible();
});

/** Closes a menu by tapping beside it. */
async function closeMenu(page: Page) {
  const size = page.viewportSize()!;
  await live(page, page.getByLabel("إغلاق", { exact: true })).click({ position: { x: 8, y: size.height - 8 } });
}

test("a poem's favourite keeps it in the library, after a reload too", async ({ page }, info) => {
  const errors = watchErrors(page);
  const [poem] = (await catalogOf(page)).poems;
  await open(page, `/poems/${poem!.id}`);
  // A heart beside the title on wide windows, a choice in ⋯ on phones.
  await pressPoemAction(page, "أضف إلى المفضّلة");
  if (info.project.name !== "phone") await expect(button(page, "أزل من المفضّلة")).toHaveAttribute("aria-pressed", "true");

  await openLibrary(page);
  await expect(live(page, page.getByText("القصائد المفضّلة"))).toBeVisible();
  await expect(titled(page, poem!.title)).toBeVisible();
  await page.reload();
  await waitForApp(page);
  await expect(titled(page, poem!.title)).toBeVisible();

  // Taken out again on its page: the library has nothing left but the hint.
  await open(page, `/poems/${poem!.id}`);
  await pressPoemAction(page, "أزل من المفضّلة");
  await openLibrary(page);
  await expect(live(page, page.getByText(/أضفه إلى المفضّلة من صفحة القصيدة/))).toBeVisible();
  await expect(page.getByText("القصائد المفضّلة")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("poets and reciters are kept from their pages", async ({ page }) => {
  const catalog = await catalogOf(page);
  const [poem] = catalog.poems;
  const poet = catalog.poets[poem!.poet]!.name;
  const reciterId = poem!.recitations[0]!.reciter;
  const reciter = catalog.reciters[reciterId]!.name;
  await open(page, `/poets/${poem!.poet}`);
  await button(page, "أضف إلى المفضّلة").click();
  await expect(button(page, "أزل من المفضّلة")).toBeVisible();
  await open(page, `/reciters/${reciterId}`);
  await button(page, "أضف إلى المفضّلة").click();
  await expect(button(page, "أزل من المفضّلة")).toBeVisible();

  await openLibrary(page);
  await expect(live(page, page.getByText("الشعراء المفضّلون"))).toBeVisible();
  await expect(live(page, page.getByText("المُلقون المفضّلون"))).toBeVisible();
  await expect(live(page, page.getByRole("link", { name: new RegExp(poet) }))).toBeVisible();
  await expect(live(page, page.getByRole("link", { name: new RegExp(reciter) }))).toBeVisible();
});

test("a playlist is made from a poem's page, reordered, renamed, played and deleted", async ({ page }) => {
  await watchMediaSession(page);
  const errors = watchErrors(page);
  const [a, b] = (await catalogOf(page)).poems;

  // Made from the first poem's page, with it in it.
  await open(page, `/poems/${a!.id}`);
  await pressPoemAction(page, "أضف إلى قائمة");
  await live(page, page.getByRole("menuitem", { name: "قائمة جديدة" })).click();
  await live(page, page.getByRole("textbox", { name: "اسم القائمة" })).fill("  قصائد   المساء ");
  await button(page, "أنشئ").click();

  // The second poem joins it from the menu, which ticks it.
  await open(page, `/poems/${b!.id}`);
  await pressPoemAction(page, "أضف إلى قائمة");
  const entry = live(page, page.getByRole("menuitem", { name: "قصائد المساء" }));
  await entry.click();
  await expect(entry).toHaveAttribute("aria-checked", "true");
  await closeMenu(page);

  await openLibrary(page);
  await live(page, page.getByRole("link", { name: /قصائد المساء/ })).click();
  await expect(page).toHaveURL(/\/playlist\?id=/);
  const order = async () => {
    const first = await titled(page, a!.title).boundingBox();
    const second = await titled(page, b!.title).boundingBox();
    return first && second ? (first.y < second.y ? "ab" : "ba") : null;
  };
  await expect.poll(order).toBe("ab");

  // Reordered: the second poem is dragged above the first.
  await button(page, "رتّب").click();
  await dragOnto(page, live(page, page.getByLabel(`انقل «${b!.title}»`)), live(page, page.getByLabel(`انقل «${a!.title}»`)));
  await button(page, "تمّ").click();
  await expect.poll(order).toBe("ba");

  // Renamed.
  await button(page, "غيّر الاسم").click();
  await live(page, page.getByRole("textbox", { name: "اسم القائمة" })).fill("ليل");
  await button(page, "احفظ").click();
  await expect(live(page, page.getByRole("heading", { name: "ليل" }).or(page.getByText("ليل", { exact: true })))).toBeVisible();

  await button(page, "شغّل الكل").click();
  await expect(live(page, page.getByRole("button", { name: "إيقاف مؤقت" }))).toBeVisible();
  await expect.poll(() => sessionTitle(page)).toBe(b!.title);
  await expect.poll(() => page.evaluate(() => navigator.mediaSession.playbackState)).toBe("playing");
  await expect.poll(() => hasHandler(page, "nexttrack")).toBe(true);
  await press(page, "nexttrack");
  await expect.poll(() => sessionTitle(page)).toBe(a!.title);
  await expect.poll(() => page.evaluate(() => navigator.mediaSession.playbackState)).toBe("playing");

  // Deleted, after asking: back in the library, it's gone.
  await button(page, "احذف القائمة").click();
  await expect(live(page, page.getByText(/أتحذف قائمة «ليل»/))).toBeVisible();
  await button(page, "احذف").click();
  await expect(page).not.toHaveURL(/\/playlist/);
  await openLibrary(page);
  await expect(page.getByRole("link", { name: /ليل/ })).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("the library is put in order by dragging, and ✕ takes things out", async ({ page }) => {
  const errors = watchErrors(page);
  const [a, b, c] = (await catalogOf(page)).poems;
  await open(page, "/library");
  await page.evaluate(
    (saved) => localStorage.setItem("shawared.saved.v1", JSON.stringify(saved)),
    {
      poems: [a!.id, b!.id, c!.id],
      poets: [],
      reciters: [],
      playlists: [
        { id: "l1", name: "الأولى", poems: [a!.id] },
        { id: "l2", name: "الثانية", poems: [b!.id] },
      ],
    },
  );
  await page.reload();
  await waitForApp(page);
  const grip = (name: string) => live(page, page.getByLabel(`انقل «${name}»`));

  // One Reorder, beside My playlists, for every section; what doesn't move steps aside.
  await button(page, "رتّب").click();
  await expect(button(page, "تمّ")).toBeVisible();
  await expect(page.getByText("قائمة جديدة", { exact: true }).filter({ visible: true })).toHaveCount(0);
  await expect(page.getByRole("button", { name: "شغّل الكل" }).filter({ visible: true })).toHaveCount(0);

  await dragOnto(page, grip(c!.title), grip(a!.title));
  await expect.poll(async () => (await stored(page)).poems).toEqual([c!.id, a!.id, b!.id]);
  await dragOnto(page, grip("الثانية"), grip("الأولى"));
  await expect.poll(async () => (await stored(page)).playlists.map((p) => p.id)).toEqual(["l2", "l1"]);
  // A focused grip moves a step with the arrow keys.
  await grip(a!.title).focus();
  await page.keyboard.press("ArrowDown");
  await expect.poll(async () => (await stored(page)).poems).toEqual([c!.id, b!.id, a!.id]);

  // ✕ takes a favourite out at once, and asks before deleting a list.
  await button(page, "أزل من المفضّلة").click();
  await expect.poll(async () => (await stored(page)).poems).toEqual([b!.id, a!.id]);
  await button(page, "احذف القائمة").click();
  await expect(live(page, page.getByText(/أتحذف قائمة «الثانية»/))).toBeVisible();
  await button(page, "إلغاء").click();
  await button(page, "احذف القائمة").click();
  await button(page, "احذف").click();
  await expect.poll(async () => (await stored(page)).playlists.map((p) => p.id)).toEqual(["l1"]);

  // Done: the library as it was, in the new order.
  await button(page, "تمّ").click();
  await expect(button(page, "رتّب")).toBeVisible();
  const first = await titled(page, b!.title).boundingBox();
  const second = await titled(page, a!.title).boundingBox();
  expect(first!.y).toBeLessThan(second!.y);
  expect(errors).toEqual([]);
});

test("a playlist the browser doesn't have says so", async ({ page }) => {
  await open(page, "/playlist?id=nothing-here");
  await expect(live(page, page.getByText("لم نجد هذه القائمة على هذا الجهاز."))).toBeVisible();
});

test("the web has no downloads, and keeps the library out of search engines", async ({ page }) => {
  const [poem] = (await catalogOf(page)).poems;
  await open(page, `/poems/${poem!.id}`);
  await expect(page.getByRole("button", { name: "نزّل للاستماع دون اتصال" })).toHaveCount(0);
  await open(page, "/library");
  await expect(page.getByText("التنزيلات")).toHaveCount(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});
