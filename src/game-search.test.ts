import { describe, expect, it } from "vitest";
import { choiceStory } from "./index.ts";
import * as levels from "./levels.ts";
import { PIN_RESCUE_LEVELS as originalPinLevels } from "./pin-rescue.levels.ts";
import { facets, findGames, KARAKURI_GAME_IDS, KARAKURI_GAMES, type KarakuriTagId, TAGS } from "./play-entry.ts";

const levelLists = {
  "save-the-character": levels.SAVE_THE_CHARACTER_LEVELS,
  "pin-rescue": levels.PIN_RESCUE_LEVELS,
  "nuts-and-bolts": levels.NUTS_AND_BOLTS_LEVELS,
  "stretch-grabber": levels.STRETCH_GRABBER_LEVELS,
  "grid-escape": levels.GRID_ESCAPE_LEVELS,
  "rope-cut": levels.ROPE_CUT_LEVELS,
  "tube-sort": levels.TUBE_SORT_LEVELS,
  "choice-story": levels.STORIES,
};

describe("game tags", () => {
  const vocabulary = new Map(TAGS.map((tag) => [tag.id, tag]));

  it("has unique ids, words in all three languages, and valid parents without cycles", () => {
    expect(vocabulary.size).toBe(TAGS.length);
    expect(levels.TAGS).toBe(TAGS);
    for (const tag of TAGS) {
      expect(tag.id).toMatch(/^[a-z]+(?:-[a-z]+)*$/);
      expect(tag.reading).toMatch(/^[\p{Script=Hiragana}ー]+$/u);
      for (const language of ["en", "ja", "fr"] as const) {
        expect(tag[language].trim()).not.toBe("");
        expect(tag.search[language].length).toBeGreaterThan(0);
        for (const word of tag.search[language]) expect(word.trim()).not.toBe("");
      }
      const seen = new Set([tag.id]);
      for (let parent = tag.parent; parent !== undefined; parent = vocabulary.get(parent)?.parent) {
        expect(vocabulary.has(parent)).toBe(true);
        expect(seen.has(parent)).toBe(false);
        seen.add(parent);
      }
    }
  });

  it("covers every game and fixed level with sorted tags, including every parent", () => {
    const used = new Set<KarakuriTagId>();
    const records = [...Object.values(KARAKURI_GAMES), ...Object.values(levelLists).flat()];
    expect(Object.values(levelLists).flat()).toHaveLength(39);
    for (const record of records) {
      expect(record.tags.length).toBeGreaterThan(0);
      expect(record.tags).toEqual([...new Set(record.tags)].sort());
      for (const id of record.tags) {
        const tag = vocabulary.get(id);
        expect(tag).toBeDefined();
        if (tag?.parent !== undefined) expect(record.tags).toContain(tag.parent);
        used.add(id);
      }
    }
    expect([...used].sort()).toEqual([...vocabulary.keys()].sort());
    for (const game of KARAKURI_GAME_IDS) {
      const info = KARAKURI_GAMES[game];
      expect(levelLists[game]).toHaveLength(info.levels);
      expect(info.tags.includes("physics")).toBe(info.physics);
      for (const level of levelLists[game]) {
        const goldGoal = game === "pin-rescue" && "goal" in level && level.goal === "gold";
        expect(level.tags).toEqual(goldGoal ? info.tags.filter((tag) => tag !== "rescue") : info.tags);
      }
    }
    expect(levels.STORIES).toBe(choiceStory.STORIES);
    expect(levels.PIN_RESCUE_LEVELS.map(({ tags: _tags, ...level }) => level)).toEqual(originalPinLevels);
  });

  it("indexes every label, reading and synonym for the games that carry it", () => {
    for (const tag of TAGS) {
      const games = findGames({ tag: tag.id });
      expect(games.length).toBeGreaterThan(0);
      for (const text of [tag.id, tag.en, tag.ja, tag.fr, tag.reading, ...Object.values(tag.search).flat()]) {
        const hits = findGames({ text });
        for (const game of games) expect(hits, `${tag.id} / ${text}`).toContain(game);
      }
    }
  });
});

describe("finding games", () => {
  it.each([
    ["Physics puzzles", ["save-the-character", "pin-rescue", "rope-cut"]],
    ["sliding blocks", ["grid-escape"]],
    ["色分けパズル", ["tube-sort"]],
    ["いろわけぱずる", ["tube-sort"]],
    ["color sorting", ["tube-sort"]],
    ["Retrait de goupilles", ["pin-rescue"]],
    ["DEVISSAGE", ["nuts-and-bolts"]],
    ["stretchy arm-control", ["stretch-grabber"]],
    ["   ", KARAKURI_GAME_IDS],
    ["snorfwinkel", []],
  ])("matches %s in the expected order", (text, ids) => {
    expect(findGames({ text }).map((game) => game.id)).toEqual(ids);
  });

  it("keeps exact ids and names first, with game and tag filters combined with text", () => {
    expect(findGames().map((game) => game.id)).toEqual(KARAKURI_GAME_IDS);
    expect(findGames({ text: "  PIN_Rescue " })[0]).toBe(KARAKURI_GAMES["pin-rescue"]);
    expect(findGames({ text: "ECROUS ET BOULONS" })[0]).toBe(KARAKURI_GAMES["nuts-and-bolts"]);
    expect(findGames({ text: "block", tag: ["sliding-block", "rope-cutting"] })).toEqual([KARAKURI_GAMES["grid-escape"]]);
    expect(findGames({ tag: ["sliding-block", "rope-cutting"], physics: true })).toEqual([KARAKURI_GAMES["rope-cut"]]);
    expect(findGames({ tag: "physics", game: "tube-sort" })).toEqual([]);
    expect(findGames({ tag: [] })).toEqual([]);
  });

  it("counts matching games once per tag, including parents", () => {
    expect(facets().tags).toMatchObject({ physics: 3, rescue: 2, story: 1 });
    expect(facets({ text: "puzzles", tag: ["rescue", "rope-cutting"], physics: true }).tags).toEqual({
      "line-drawing": 1,
      physics: 3,
      "pin-pulling": 1,
      rescue: 2,
      "rope-cutting": 1,
    });
    expect(facets({ text: "snorfwinkel" }).tags).toEqual({});
  });
});
