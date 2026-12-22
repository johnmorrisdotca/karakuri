// play-entry.ts: the `@johnmorrisdotca/karakuri/play` entry point: the player, which puts any game of the package on a canvas in a page.

export type { Controller, GameInfo, Info, Point, Say, Status, Theme } from "./controller.ts";
export { facets, findGames, type GameQuery } from "./game-search.ts";
export type { KarakuriGame } from "./games.ts";
export { createController, KARAKURI_GAME_IDS, KARAKURI_GAMES } from "./games.ts";
export type { KarakuriMount, MountOptions, StatusEvent } from "./mount.ts";
export { mountKarakuri } from "./mount.ts";
export { KARAKURI_STYLE } from "./style.ts";
export { type KarakuriTag, type KarakuriTagId, TAGS } from "./tags.ts";
export { defaultTheme, KARAKURI_THEMES, readTheme } from "./theme.ts";
