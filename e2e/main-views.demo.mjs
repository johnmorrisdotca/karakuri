import process from "node:process";

import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

import { serve } from "./demo.mjs";

const views = [
  {
    name: "games",
    path: "/?game=tube-sort&level=1&lang=en&help=off",
    ready: "#board canvas",
    screenshot: "games.png",
    projects: ["chromium-desk", "chromium-phone"],
  },
  {
    name: "embed builder",
    path: "/builder.html?lang=en",
    ready: "#bld-stage canvas",
    screenshot: "embed-builder.png",
    projects: ["chromium-desk"],
  },
  { name: "embedded board", path: "/embed/?game=tube-sort&clock=manual&lang=en", ready: "karakuri-board canvas" },
  {
    name: "documentation",
    path: "/docs/index.html",
    ready: "main h1",
    screenshot: "documentation.png",
    projects: ["chromium-desk"],
  },
  { name: "API reference", path: "/api.html?lang=en", ready: "main h1" },
];

test.use({ colorScheme: "light", timezoneId: "UTC" });

test.beforeEach(async ({ page }) => {
  await serve(page);
});

for (const { name, path, ready, screenshot, projects } of views) {
  test(`${name} has no axe violations`, async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "chromium-desk", "Scan each main page once in Chromium.");
    await page.goto(path);
    await expect(page.locator(ready)).toBeVisible();
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect(
      violations.map(({ id, nodes }) => ({
        id,
        nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })),
      })),
    ).toEqual([]);
  });

  if (screenshot === undefined) continue;
  test(`${name} matches its screenshot`, async ({ page }, testInfo) => {
    test.skip(
      process.platform !== "linux" || !projects.includes(testInfo.project.name),
      "Use the Linux Chromium baselines.",
    );
    await page.goto(path);
    await expect(page.locator(ready)).toBeVisible();
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    const subject = testInfo.project.name === "chromium-phone" ? page.locator("#board") : page;
    await expect(subject).toHaveScreenshot(screenshot, { animations: "disabled", caret: "hide", scale: "css" });
  });
}
