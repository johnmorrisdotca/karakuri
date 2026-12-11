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
test("the shared builder covers game options and every host format in Japanese", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await serve(page);
  await page.goto("http://karakuri.test/builder.html?lang=ja");
  await expect(page.locator("#bld-stage canvas")).toBeVisible();
  await expect(page.locator("#bld-preview-title")).toHaveText("プレビュー");
  await expect(page.locator("#bld-copy")).toHaveText("コードをコピー");
  for (const format of ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"]) {
    await page.locator(`#bld-formats [data-format="${format}"]`).click();
    await expect(page.locator("#bld-code")).not.toHaveText("");
  }
  expect(errors).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= globalThis.innerWidth)).toBe(true);
});
test("a tube-sort level is solved using keyboard input through the native controller", async ({ page }) => {
  await serve(page);
  await page.goto("http://karakuri.test/embed/?game=tube-sort&level=1&clock=manual&size=small");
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
  await page.goto("http://karakuri.test/embed/?game=save-the-character&clock=manual&size=small");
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
  await page.goto("http://karakuri.test/embed/?game=tube-sort&clock=manual&size=small");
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
  await page.goto("http://karakuri.test/embed/");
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
test("copied iframe forwards native detail, fits a phone and ignores malformed inputs", async ({ page }) => {
  await serve(page);
  await page.goto("http://karakuri.test/builder.html?lang=en");
  await expect(page.locator("#bld-stage canvas")).toBeVisible();
  await page.locator('#bld-formats [data-format="iframe"]').click();
  const code = (await page.locator("#bld-code").textContent())
    .replaceAll("https://johnmorrisdotca.github.io/karakuri/", "http://karakuri.test/")
    .replace('loading="lazy"', "");
  await page.route("http://article.test/", (route) =>
    route.fulfill({
      contentType: "text/html",
      body: `<style>body{margin:0;width:320px}</style><script>window.messages=[];addEventListener('message',e=>messages.push(e.data));</script>${code}`,
    }),
  );
  await page.goto("http://article.test/");
  await expect(page.frameLocator("iframe").locator("canvas")).toBeVisible();
  await expect.poll(() => page.evaluate(() => globalThis.messages.some((m) => m.type === "karakuri-load"))).toBe(true);
  const frame = page.frames().find((f) => f.url().includes("karakuri.test/embed/"));
  expect(
    await frame.evaluate(
      () =>
        document.documentElement.scrollHeight <= globalThis.innerHeight &&
        document.documentElement.scrollWidth <= globalThis.innerWidth &&
        localStorage.length === 0,
    ),
  ).toBe(true);
  await page.goto(
    "http://karakuri.test/embed/?game=bad&level=999&clock=bad&keyboard-step=-1&width=Infinity&label=%3Cimg%3E",
  );
  await expect(page.locator("canvas")).toBeVisible();
  await expect(page.locator("karakuri-board")).toHaveAttribute("game", "tube-sort");
  await expect(page.locator("karakuri-board")).toHaveAttribute("aria-label", "<img>");
  for (const name of ["level", "clock", "keyboard-step", "width"])
    await expect(page.locator("karakuri-board")).not.toHaveAttribute(name, /.*/);
  expect(await page.locator("img").count()).toBe(0);
});
