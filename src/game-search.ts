import { KARAKURI_GAME_IDS, KARAKURI_GAMES, type KarakuriGame } from "./games.ts";
import { KARAKURI_STRINGS, wordKey } from "./strings.ts";
import { type KarakuriTagId, TAGS } from "./tags.ts";

/** Game catalogue filters. Several tag ids match any one of those tags.
 *
 * @example
 * ```ts
 * import type { GameQuery } from "@johnmorrisdotca/karakuri/play";
 *
 * const query: GameQuery = { tag: "physics", physics: true };
 * console.log(query);
 * ```
 */
export interface GameQuery {
  readonly text?: string;
  readonly tag?: KarakuriTagId | readonly KarakuriTagId[];
  readonly game?: KarakuriGame;
  readonly physics?: boolean;
}

const normalize = (text: string): string =>
  text.normalize("NFKD").replace(/(\p{Script=Latin})\p{M}+/gu, "$1").normalize("NFC").toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ").trim();
const wordsOf = (text: string): string[] => text.split(" ").filter(Boolean);

const TAG_SEARCH_TERMS = new Map(
  TAGS.map(({ id, en, ja, fr, reading, search }) => [
    id,
    wordsOf([id, en, ja, fr, reading, ...search.en, ...search.ja, ...search.fr].map(normalize).join(" ")),
  ]),
);

const gameSearch = KARAKURI_GAME_IDS.map((id) => {
  const game = KARAKURI_GAMES[id];
  const key = wordKey(id);
  const languages = Object.values(KARAKURI_STRINGS);
  const names = new Set([id, ...languages.map((words) => words[`game_${key}`])].map(normalize));
  const rules = languages.map((words) => normalize(words[`rules_${key}`]));
  const gameWords = new Set(wordsOf([...names, ...rules].join(" ")));
  const words = new Set([...gameWords, ...game.tags.flatMap((tag) => TAG_SEARCH_TERMS.get(tag) ?? [])]);
  return { game, names, gameWords, words };
});

function hasWords(words: ReadonlySet<string>, terms: readonly string[]): boolean {
  return terms.every((term) => {
    if (words.has(term)) return true;
    if (!/[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}]/u.test(term)) return false;
    for (const word of words) if (word.includes(term)) return true;
    return false;
  });
}

/** Finds games by id, names, rules or tag words in English, Japanese and French. Exact names and ids lead.
 *
 * @param query - Text and optional game, physics or tag filters.
 * @returns Matching game records. An empty query lists every game in catalogue order.
 * @example
 * ```ts
 * import { findGames } from "@johnmorrisdotca/karakuri/play";
 *
 * console.log(findGames({ text: "sliding blocks" }).map((game) => game.id));
 * ```
 */
export function findGames(query: GameQuery = {}) {
  const text = normalize(query.text ?? "");
  const terms = wordsOf(text);
  const tags = typeof query.tag === "string" ? [query.tag] : query.tag;
  return gameSearch
    .filter(({ game, words }) =>
      (query.game === undefined || game.id === query.game) &&
      (query.physics === undefined || game.physics === query.physics) &&
      (tags === undefined || game.tags.some((tag) => tags.includes(tag))) &&
      hasWords(words, terms),
    )
    .map(({ game, names, gameWords }) => ({ game, rank: names.has(text) ? 2 : Number(hasWords(gameWords, terms)) }))
    .sort((a, b) => b.rank - a.rank)
    .map(({ game }) => game);
}

/** Counts how many matching games have each tag, including broader tags.
 *
 * @param query - The same filters as `findGames`.
 * @returns Tag counts for the matching games. Tags without a match are omitted.
 * @example
 * ```ts
 * import { facets } from "@johnmorrisdotca/karakuri/play";
 *
 * console.log(facets().tags.physics);
 * ```
 */
export function facets(query: GameQuery = {}): { tags: Partial<Record<KarakuriTagId, number>> } {
  const tags: Partial<Record<KarakuriTagId, number>> = {};
  for (const game of findGames(query)) for (const id of game.tags) tags[id] = (tags[id] ?? 0) + 1;
  return { tags };
}
