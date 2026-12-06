import type { Page } from "@playwright/test";
import { waitForApp } from "./app-ready";

/**
 * Presses one of a poem's actions: a button beside its title on wide windows, a choice in the ⋯
 * menu beside the heart on phones (features/listening/PoemMenu.tsx). The translation is a switch
 * in both.
 */
export async function pressPoemAction(page: Page, name: string, role: "button" | "switch" = "button") {
  await waitForApp(page);
  const more = page.getByRole("button", { name: /^(More|المزيد)$/ }).filter({ visible: true });
  if (await more.count()) {
    await more.first().click();
    await page.getByRole(role === "button" ? "menuitem" : "switch", { name, exact: true }).click();
  } else await page.getByRole(role, { name, exact: true }).filter({ visible: true }).first().click();
}
