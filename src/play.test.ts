// @vitest-environment happy-dom
import { afterEach, describe, expect, it, onTestFinished, vi } from "vitest";
import { tubeSort } from "./index.ts";
import { TUBE_SORT_LEVELS } from "./levels.ts";
import { createController, KARAKURI_GAME_IDS, KARAKURI_GAMES, mountKarakuri, type Point } from "./play-entry.ts";

afterEach(() => {
  document.body.replaceChildren();
  vi.restoreAllMocks();
});

describe("the game registry", () => {
  it.each(KARAKURI_GAME_IDS)("creates a playable %s controller and clamps its level number", (game) => {
    const info = KARAKURI_GAMES[game];
    const first = createController(game, 1);
    const last = createController(game, info.levels);
    expect(first.gesture).toBe(info.gesture);
    expect(first.status).toBe("playing");
    expect(first.result).toBeNull();
    expect(createController(game, -4).snapshot()).toEqual(first.snapshot());
    expect(createController(game, info.levels + 10).snapshot()).toEqual(last.snapshot());
    expect(createController(game, 1.6).snapshot()).toEqual(createController(game, 2).snapshot());
  });
});

describe("the mounted board", () => {
  it("translates pointer taps into pours, announces the result and starts the next level", () => {
    const host = document.createElement("div");
    document.body.append(host);
    const onStatus = vi.fn();
    const statusEvent = vi.fn();
    host.addEventListener("karakuri-status", statusEvent);
    const player = mountKarakuri(host, { game: "tube-sort", clock: "manual", onStatus });
    onTestFinished(() => player.destroy());

    const { width, height } = player.controller;
    vi.spyOn(player.canvas, "getBoundingClientRect").mockReturnValue(new DOMRect(40, 70, width / 2, height / 2));
    const tap = (point: Point) => {
      const client = player.toClient(point.x, point.y);
      const event = { pointerId: 1, pointerType: "mouse", button: 0, clientX: client.x, clientY: client.y };
      player.canvas.dispatchEvent(new PointerEvent("pointerdown", event));
      player.canvas.dispatchEvent(new PointerEvent("pointerup", event));
    };

    expect(onStatus).toHaveBeenCalledWith(expect.objectContaining({ game: "tube-sort", level: 1, status: "playing" }));
    const { centres } = player.controller.snapshot() as { centres: Point[] };
    const result = tubeSort.solveTubes(TUBE_SORT_LEVELS[0].tubes);
    expect(result.solution).not.toBeNull();
    for (const [from, to] of result.solution!.pours) {
      tap(centres[from]);
      tap(centres[to]);
      player.advance(30);
    }

    expect(player.status).toBe("won");
    expect(onStatus).toHaveBeenCalledTimes(2);
    expect(onStatus).toHaveBeenLastCalledWith(
      expect.objectContaining({ level: 1, status: "won", result: { key: "tubeWon", values: { n: result.solution!.pours.length } } }),
    );
    expect(statusEvent.mock.lastCall?.[0].detail).toEqual(onStatus.mock.lastCall?.[0]);
    expect(host.querySelector<HTMLElement>('[data-testid="card"]')?.hidden).toBe(false);

    host.querySelector<HTMLButtonElement>('[data-testid="card-next"]')?.click();
    expect(player.level).toBe(2);
    expect(player.status).toBe("playing");
    expect(host.querySelector<HTMLElement>('[data-testid="card"]')?.hidden).toBe(true);
    expect(player.canvas.getAttribute("aria-label")).toContain("Tube Sort, level 2");
  });

  it("supports fine keyboard movement, drops a held stroke on blur, and redraws labels in Japanese", () => {
    const host = document.createElement("div");
    document.body.append(host);
    const player = mountKarakuri(host, { game: "save-the-character", clock: "manual", keyboardStep: 19 });
    onTestFinished(() => player.destroy());
    const key = (key: string, shiftKey = false) =>
      player.canvas.dispatchEvent(new KeyboardEvent("keydown", { key, shiftKey, cancelable: true }));

    const start = player.controller.snapshot();
    const centre = player.controller.width / 2;
    player.canvas.focus();
    key("Enter");
    key("ArrowRight");
    key("ArrowRight", true);
    expect(player.canvas.dataset.keyX).toBe(String(centre + 20));
    expect(player.canvas.dataset.keyActive).toBe("true");
    expect(player.controller.snapshot()).toMatchObject({ phase: "draw", inkUsed: 19 });

    player.canvas.blur();
    expect(player.canvas.dataset.keyActive).toBe("false");
    expect(player.controller.snapshot()).toEqual(start);
    key("Home");
    expect(player.canvas.dataset.keyX).toBe(String(centre));

    player.setLang("ja");
    expect(player.canvas.getAttribute("aria-label")).toContain("キャラを守れ");
    expect(host.querySelector('[data-testid="restart"]')?.textContent).toBe("やり直す");
    player.destroy();
    expect(host.childElementCount).toBe(0);
  });
});
