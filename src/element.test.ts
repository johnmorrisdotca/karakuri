// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from "vitest";
import { defineBoard, type KarakuriBoard } from "./element.ts";
import type { Point } from "./play-entry.ts";

const tag = "article-puzzle";
defineBoard(tag);

afterEach(() => {
  document.body.replaceChildren();
});

describe("the custom board", () => {
  it("reports invalid attributes, recovers with usable controls, and disconnects cleanly", async () => {
    const board = document.createElement(tag) as KarakuriBoard;
    const onError = vi.fn();
    const onLoad = vi.fn();
    board.addEventListener("karakuri-error", onError);
    board.addEventListener("karakuri-load", onLoad);
    board.game = "missing";
    board.clock = "manual";
    document.body.append(board);

    expect(board.mount).toBeNull();
    expect(board.querySelector('[role="status"]')?.textContent).toBe("Choose a known Karakuri game.");
    expect(onError.mock.lastCall?.[0].detail).toEqual({ message: "Choose a known Karakuri game." });

    board.game = "tube-sort";
    board.keyboardStep = 101;
    await Promise.resolve();
    expect(board.mount).toBeNull();
    expect(onError.mock.lastCall?.[0].detail).toEqual({ message: "Choose a keyboard step from 1 to 100." });

    board.level = -50;
    board.keyboardStep = 15;
    await Promise.resolve();
    expect(onLoad.mock.lastCall?.[0].detail).toEqual({ game: "tube-sort", level: 1, status: "playing" });
    const canvas = board.mount?.canvas;
    expect(canvas?.tabIndex).toBe(0);
    expect(canvas?.isConnected).toBe(true);

    board.remove();
    expect(board.mount).toBeNull();
    expect(board.querySelector("canvas")).toBeNull();
  });

  it("preserves the current puzzle when the host changes presentation and restores the host's own size and label", async () => {
    const board = document.createElement(tag) as KarakuriBoard;
    board.game = "tube-sort";
    board.clock = "manual";
    board.style.width = "75%";
    board.setAttribute("aria-label", "Article puzzle");
    document.body.append(board);
    const controller = board.mount!.controller;
    const { centres } = controller.snapshot() as { centres: Point[] };
    controller.pointerUp(centres[0], 1);
    expect(controller.snapshot()).toMatchObject({ picked: 0 });

    board.size = "small";
    board.controls = "off";
    board.keyboard = false;
    board.lang = "ja";
    board.label = "パズルの盤";
    await Promise.resolve();
    expect(board.style.width).toBe("320px");
    expect(board.getAttribute("aria-label")).toBe("パズルの盤");
    expect(board.getAttribute("role")).toBe("group");
    expect(board.mount?.controller).toBe(controller);
    expect(board.mount?.controller.snapshot()).toMatchObject({ picked: 0 });
    expect(board.mount?.canvas.getAttribute("role")).toBe("img");
    expect(board.mount?.canvas.getAttribute("aria-label")).toContain("チューブ仕分け");
    expect(board.mount?.canvas.tabIndex).toBe(-1);

    board.size = null;
    board.label = null;
    board.level = 2;
    await Promise.resolve();
    expect(board.style.width).toBe("75%");
    expect(board.getAttribute("aria-label")).toBe("Article puzzle");
    expect(board.hasAttribute("role")).toBe(false);
    expect(board.mount?.level).toBe(2);
    expect(board.mount?.controller.snapshot()).toMatchObject({ picked: -1 });
  });
});
