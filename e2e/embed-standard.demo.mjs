import { expect, test } from "@playwright/test";
import { solveTubes } from "../dist/tube-sort.js";
import { TUBE_SORT_LEVELS } from "../dist/tube-sort.levels.js";
import { serve } from "./demo.mjs";

const moveCursor = async (canvas, x, y) =>
  canvas.evaluate(
    (node, { x, y }) => {
      const position = { x: Number(node.dataset.keyX), y: Number(node.dataset.keyY) };
      for (const axis of ["x", "y"]) {
        const wanted = Math.round(axis === "x" ? x : y);
        while (Math.round(position[axis]) !== wanted) {
          const delta = wanted - position[axis];
          const fine = Math.abs(delta) < 10;
          const key = axis === "x" ? (delta < 0 ? "ArrowLeft" : "ArrowRight") : delta < 0 ? "ArrowUp" : "ArrowDown";
          node.dispatchEvent(
            new globalThis.KeyboardEvent("keydown", { key, shiftKey: fine, bubbles: true, cancelable: true }),
          );
          position[axis] = Number(node.dataset[axis === "x" ? "keyX" : "keyY"]);
        }
      }
    },
    { x, y },
  );
test("the builder keeps the playable preview, eleven settings, nine tabs and three actions", async ({ page }) => {
  await serve(page);
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: async (text) => {
          globalThis.copied = text;
        },
      },
    });
  });
  await page.goto("/builder.html?lang=en");
  const panel = page.getByTestId("bld-embed");
  const code = panel.locator('[part="code"]');
  await expect(page.locator("#bld-stage canvas")).toHaveCount(1);
  await expect(panel.locator('[part="preview"]')).toBeHidden();
  await expect(panel.locator('[part="size"]')).toBeHidden();
  await expect(panel.locator("#opt-game option")).toHaveCount(8);
  const settings = panel.locator("[data-option]");
  await expect(settings).toHaveCount(11);
  expect(await settings.evaluateAll((rows) => rows.map((row) => row.dataset.option))).toEqual([
    "game",
    "level",
    "clock",
    "controls",
    "keyboard",
    "keyboard-step",
    "size",
    "width",
    "theme",
    "lang",
    "label",
  ]);
  await expect(panel.locator("#opt-size button")).toHaveText(["small", "medium", "large"]);
  await expect(panel.getByRole("tab")).toHaveText([
    "Custom element",
    "iframe",
    "ES module",
    "React 19",
    "Vue",
    "Svelte",
    "Angular",
    "Plain HTML",
    "iframe URL",
  ]);
  await expect(panel.locator('[part="copy"]')).toHaveText("Copy code");
  await expect(panel.getByTestId("bld-link")).toHaveText("Copy a link to this level");
  await expect(panel.getByTestId("bld-reset")).toHaveText("Start again");
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/");
  await expect(panel.locator('[part="credits"]')).toContainText("Karakuri package (MIT)");
  await expect(panel.locator('[part="note"]')).toContainText("game, level, size");

  await panel.locator("#opt-game").selectOption("grid-escape");
  await panel.locator('#opt-level [data-value="3"]').click();
  await panel.locator('#opt-size [data-value="small"]').click();
  await expect(page.locator("#bld-stage karakuri-board")).toHaveAttribute("level", "3");
  await panel.getByRole("tab", { name: "iframe URL" }).click();
  await expect(code).toContainText("embed/?game=grid-escape&level=3&size=small&lang=en");
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", "embed/?game=grid-escape&level=3&size=small&lang=en");
  await panel.locator('[part="copy"]').click();
  await expect.poll(() => page.evaluate(() => globalThis.copied)).toBe(await code.textContent());
  await panel.getByTestId("bld-link").click();
  const link = await page.evaluate(() => globalThis.copied);
  expect(link).toBe(page.url());
  expect(link).toContain("show=url");
  await page.goto("about:blank");
  await page.goto(link);
  await expect(panel.getByRole("tab", { name: "iframe URL" })).toHaveAttribute("aria-selected", "true");
  await expect(code).toContainText("game=grid-escape&level=3&size=small");
  await panel.getByTestId("bld-reset").click();
  await expect(code).toContainText("game=tube-sort&level=1&size=medium");
});

test("an invalid keyboard step clears the code until the step is fixed", async ({ page }) => {
  await serve(page);
  await page.goto("/builder.html?lang=en");
  const panel = page.getByTestId("bld-embed");
  const step = panel.locator("#opt-keyboard-step");
  const copy = panel.locator('[part="copy"]');
  await expect(copy).toBeEnabled();
  await expect(panel.locator('[part="code"]')).not.toHaveText("");
  const copied = await step.evaluate((input) => {
    const writes = [];
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async (text) => writes.push(text) },
    });
    // Keep the input and click in one turn so the typing timer cannot run first.
    input.value = "1.5";
    input.dispatchEvent(new globalThis.Event("input", { bubbles: true }));
    input.closest("#bld-embed").shadowRoot.querySelector('[part="copy"]').click();
    return writes;
  });
  expect(copied).toEqual([]);
  await expect(page.getByTestId("bld-note")).toHaveText("Choose a whole keyboard step from 1 to 100.");
  await expect(panel.locator('[part="code"]')).toHaveText("");
  await expect(copy).toBeDisabled();
  await expect(panel.locator('[part="open"]')).toBeHidden();
  await step.fill("2");
  await expect(panel.locator('[part="code"]')).toContainText('keyboard-step="2"');
  await expect(copy).toBeEnabled();
  await expect(panel.locator('[part="open"]')).toBeVisible();
});

test("the embed link disappears for an invalid level and returns with the corrected level", async ({ page }) => {
  await serve(page);
  await page.goto("/builder.html?lang=en");
  const panel = page.getByTestId("bld-embed");
  const open = panel.locator('[part="open"]');
  await panel.locator("#opt-game").selectOption("grid-escape");
  await panel.locator('#opt-level [data-value="5"]').click();
  await expect(open).toBeVisible();
  await panel.locator("#opt-game").selectOption("choice-story");
  await expect(page.getByTestId("bld-note")).toHaveText("Choose a level that belongs to this game.");
  await expect(open).toBeHidden();
  await expect(open).not.toHaveAttribute("href");
  await panel.locator('#opt-level [data-value="3"]').click();
  await expect(open).toHaveAttribute("href", "embed/?game=choice-story&level=3&size=medium&lang=en");
  await expect(open).toBeVisible();
});

test("the shared builder covers game options and every host format in Japanese", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await serve(page);
  await page.goto("/builder.html?lang=ja");
  await expect(page.locator("#bld-stage canvas")).toBeVisible();
  await expect(page.locator("#bld-preview-title")).toHaveText("プレビュー");
  const panel = page.getByTestId("bld-embed");
  await expect(panel.locator('[part="copy"]')).toHaveText("コードをコピー");
  await expect(panel.locator('[part="docs"]')).toHaveAttribute("href", "docs/ja/");
  await expect(panel.locator('[part="credits"]')).toContainText("Karakuri パッケージ（MIT）のゲームです。");
  await expect(panel.getByTestId("bld-link")).toHaveText("このレベルへのリンクをコピー");
  await expect(panel.getByTestId("bld-reset")).toHaveText("最初からやり直す");
  await expect(panel.getByRole("tab")).toHaveCount(9);
  for (const format of ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"]) {
    const tab = panel.locator(`[data-kind="${format}"]`);
    await tab.click();
    await expect(tab).toHaveAttribute("aria-selected", "true");
    await expect(panel.locator('[part="code"]')).not.toHaveText("");
  }
  await panel.locator('#opt-lang [data-value=""]').click();
  const href = "embed/?game=tube-sort&level=1&size=medium&lang=ja";
  await expect(panel.locator('[part="open"]')).toHaveAttribute("href", href);
  await expect(panel.locator('[part="code"]')).toContainText(href);
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= globalThis.innerWidth)).toBe(true);
});
test("a tube-sort level is solved using keyboard input through the native controller", async ({ page }) => {
  await serve(page);
  await page.goto("/embed/?game=tube-sort&level=1&clock=manual&size=small");
  const board = page.locator("karakuri-board");
  const canvas = board.locator("canvas");
  await expect(canvas).toBeVisible();
  await canvas.focus();
  const solution = solveTubes(TUBE_SORT_LEVELS[0].tubes).solution.pours;
  for (const [from, to] of solution) {
    const centres = await board.evaluate((element) => element.mount.controller.snapshot().centres);
    await moveCursor(canvas, centres[from].x, centres[from].y);
    await page.keyboard.press("Enter");
    await moveCursor(canvas, centres[to].x, centres[to].y);
    await page.keyboard.press("Space");
    await board.evaluate((element) => element.mount.advance(20));
  }
  await expect(board.locator(".karakuri")).toHaveAttribute("data-status", "won");
  expect(await board.evaluate((element) => element.mount.controller.snapshot().status)).toBe("won");
});
test("keyboard drags start, move and cancel, with visible focus and spoken coordinates", async ({ page }) => {
  await serve(page);
  await page.goto("/embed/?game=save-the-character&clock=manual&size=small");
  const canvas = page.locator("canvas");
  await expect(canvas).toBeVisible();
  await canvas.focus();
  await page.keyboard.press("Enter");
  await expect(canvas).toHaveAttribute("data-key-active", "true");
  const before = Number(await canvas.getAttribute("data-key-x"));
  await page.keyboard.press("Shift+ArrowRight");
  expect(Number(await canvas.getAttribute("data-key-x"))).toBe(before + 1);
  await page.keyboard.press("Escape");
  await expect(canvas).toHaveAttribute("data-key-active", "false");
  await expect(canvas).toHaveAttribute("aria-describedby", /karakuri-keyboard/);
  await expect(page.locator(".kk-keyboard-help")).toContainText("Escape");
});
test("properties, host callbacks and layout/clock changes preserve controller progress", async ({ page }) => {
  await serve(page);
  await page.goto("/embed/?game=tube-sort&clock=manual&size=small");
  const board = page.locator("karakuri-board");
  await expect(board.locator("canvas")).toBeVisible();
  const result = await board.evaluate(async (element) => {
    const { defineBoard } = await import("../dist/element.js");
    defineBoard("article-puzzle");
    defineBoard("article-puzzle");
    const controller = element.mount.controller;
    const centre = controller.snapshot().centres[0];
    controller.pointerUp(centre, 2);
    const before = controller.snapshot().picked;
    element.options = { onChange: () => undefined };
    element.theme = "dark";
    element.lang = "ja";
    element.controls = false;
    await Promise.resolve();
    const same = element.mount.controller === controller;
    return {
      same,
      before,
      after: element.mount.controller.snapshot().picked,
      theme:
        element.mount.canvas.closest(".karakuri") &&
        globalThis.getComputedStyle(element.mount.canvas.closest(".karakuri")).getPropertyValue("--kk-scheme").trim(),
      restart: typeof element.restart,
      setLevel: typeof element.setLevel,
    };
  });
  expect(result).toMatchObject({
    same: true,
    before: 0,
    after: 0,
    theme: "dark",
    restart: "function",
    setLevel: "function",
  });
});
test("status and change events cross a shadow root with JSON-safe native detail", async ({ page }) => {
  await serve(page);
  await page.goto("/embed/");
  await expect(page.locator("canvas")).toBeVisible();
  const result = await page.evaluate(async () => {
    const host = document.createElement("div");
    const shadow = host.attachShadow({ mode: "open" });
    document.body.append(host);
    const board = document.createElement("karakuri-board");
    board.game = "tube-sort";
    board.clock = "manual";
    board.theme = "light";
    board.size = "small";
    shadow.append(board);
    const heard = new Promise((resolve) =>
      document.addEventListener(
        "karakuri-status",
        (event) =>
          resolve({
            composed: event.composed,
            bubbles: event.bubbles,
            detail: JSON.parse(JSON.stringify(event.detail)),
          }),
        { once: true },
      ),
    );
    board.restart();
    return {
      event: await heard,
      style: shadow.querySelector("style[data-karakuri]") !== null,
      keyboard: board.mount.canvas.tabIndex,
    };
  });
  expect(result).toMatchObject({
    event: { composed: true, bubbles: true, detail: { game: "tube-sort", level: 1, status: "playing" } },
    style: true,
    keyboard: 0,
  });
});
test("copied iframe forwards native detail, fits a phone and ignores malformed inputs", async ({ page, baseURL }) => {
  await serve(page);
  const article = new URL(baseURL);
  article.hostname = "article.test";
  await page.goto("/builder.html?lang=en");
  await expect(page.locator("#bld-stage canvas")).toBeVisible();
  const panel = page.getByTestId("bld-embed");
  await panel.getByRole("tab", { name: "iframe", exact: true }).click();
  const code = (await panel.locator('[part="code"]').textContent())
    .replaceAll("https://johnmorrisdotca.github.io/karakuri/", `${baseURL}/`)
    .replace('loading="lazy"', "");
  await page.route(article.href, (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<style>body{margin:0;width:320px}</style><script>window.messages=[];addEventListener('message',e=>messages.push(e.data));</script>${code}`,
    }),
  );
  await page.goto(article.href);
  await expect(page.frameLocator("iframe").locator("canvas")).toBeVisible();
  await expect.poll(() => page.evaluate(() => globalThis.messages.some((m) => m.type === "karakuri-load"))).toBe(true);
  const frame = page.frames().find((f) => f.url().startsWith(`${baseURL}/embed/`));
  expect(
    await frame.evaluate(
      () =>
        document.documentElement.scrollHeight <= globalThis.innerHeight &&
        document.documentElement.scrollWidth <= globalThis.innerWidth &&
        localStorage.length === 0,
    ),
  ).toBe(true);
  await page.goto("/embed/?game=bad&level=999&clock=bad&keyboard-step=-1&width=Infinity&label=%3Cimg%3E");
  await expect(page.locator("canvas")).toBeVisible();
  await expect(page.locator("karakuri-board")).toHaveAttribute("game", "tube-sort");
  await expect(page.locator("karakuri-board")).toHaveAttribute("aria-label", "<img>");
  for (const name of ["level", "clock", "keyboard-step", "width"])
    await expect(page.locator("karakuri-board")).not.toHaveAttribute(name, /.*/);
  expect(await page.locator("img").count()).toBe(0);
});
