import { expect, test } from "@playwright/test";

import { frameHeight } from "../demo/snippets.js";
import { at, open, serve } from "./demo.mjs";

test("the embed panel follows the chosen game and level, and writes their code", async ({ page }) => {
  const errors = await open(page, "?game=grid-escape&level=3&lang=en");
  const tabs = page.locator("[data-family-tabs]");
  const use = tabs.getByRole("tab", { name: "Use it", exact: true });
  await use.click();
  const panel = page.locator(at("embed-panel"));
  await expect(panel.locator("pre").first()).toContainText('game="grid-escape" level="3"');
  await tabs.getByRole("tab", { name: "Play", exact: true }).click();
  await page.locator(at("game-tube-sort")).click();
  await use.click();
  await expect(panel.locator("pre").first()).toContainText('game="tube-sort"');
  await page.locator(`${at("embed-level")} button[data-value="5"]`).click();
  await expect(panel.locator("pre").first()).toContainText('level="5"');
  await page.locator(`${at("embed-size")} button[data-value="320"]`).click();
  await expect(panel.locator("pre").first()).toContainText('width="320"');
  expect(errors).toEqual([]);
});

for (const width of [320, 480, 640]) {
  for (const lang of ["en", "ja"]) {
    test(`a frame ${width} wide holds the whole board and the credit of every game, in ${lang}`, async ({ page }, testInfo) => {
      test.skip(testInfo.project.name !== "chromium-desk", "The frame has the size the code gives it, not the window's.");
      await serve(page);
      await page.setViewportSize({ width, height: frameHeight(width) });
      for (const game of ["save-the-character", "pin-rescue", "nuts-and-bolts", "stretch-grabber", "grid-escape", "rope-cut", "tube-sort", "choice-story"]) {
        await page.goto(`/embed/?game=${game}&level=1&width=${width}&lang=${lang}`);
        await expect(page.locator("karakuri-board canvas")).toBeVisible();
        await expect(page.locator("kazoku-page-credits")).toBeVisible();
        await page.evaluate(() => document.fonts.ready.then(() => undefined));
        const size = await page.evaluate(() => [document.documentElement.scrollHeight, document.documentElement.scrollWidth]);
        expect(size[0], game).toBeLessThanOrEqual(frameHeight(width));
        expect(size[1], game).toBeLessThanOrEqual(width);
      }
    });
  }
}
