import type { Locator, Page } from "@playwright/test";

/**
 * One of a poem's actions: a button beside its title on wide windows, a choice in the ⋯ menu
 * beside the heart on phones (features/listening/PoemMenu.tsx), which this opens. The
 * translation is a switch in both.
 */
export async function poemAction(page: Page, name: string, role: "button" | "switch" = "button"): Promise<Locator> {
  const more = page.getByRole("button", { name: /^(More|المزيد)$/ }).filter({ visible: true });
  if (await more.count()) {
    await more.first().click();
    return page.getByRole(role === "button" ? "menuitem" : "switch", { name, exact: true });
  }
  return page.getByRole(role, { name, exact: true }).filter({ visible: true }).first();
}
