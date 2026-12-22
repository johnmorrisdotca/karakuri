import type { KarakuriGame } from "./games.ts";
import { expandTags, type KarakuriTagId } from "./tags.ts";

// The core action and goal of each game, as described in its rules.
export const GAME_TAGS = {
  "save-the-character": expandTags(["line-drawing", "physics", "rescue"]),
  "pin-rescue": expandTags(["pin-pulling", "rescue"]),
  "nuts-and-bolts": expandTags(["screw-removal"]),
  "stretch-grabber": expandTags(["arm-control"]),
  "grid-escape": expandTags(["sliding-block"]),
  "rope-cut": expandTags(["rope-cutting"]),
  "tube-sort": expandTags(["colour-sorting"]),
  "choice-story": expandTags(["tool-choice"]),
} satisfies Record<KarakuriGame, readonly KarakuriTagId[]>;

export function tagLevels<T extends object>(
  game: KarakuriGame,
  levels: readonly T[],
  override?: (level: T) => readonly KarakuriTagId[] | undefined,
): readonly (T & { readonly tags: readonly KarakuriTagId[] })[] {
  return levels.map((level) => ({ ...level, tags: override?.(level) ?? GAME_TAGS[game] }));
}
