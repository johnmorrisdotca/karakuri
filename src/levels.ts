// levels.ts: the `@johnmorrisdotca/karakuri/levels` entry point: every game's level list, as plain data (no page, no drawing).

import { GAME_TAGS, tagLevels } from "./game-tags.ts";
import { GRID_ESCAPE_LEVELS as gridLevels } from "./grid-escape.levels.ts";
import { NUTS_AND_BOLTS_LEVELS as nutLevels } from "./nuts-and-bolts.levels.ts";
import { PIN_RESCUE_LEVELS as pinLevels } from "./pin-rescue.levels.ts";
import { ROPE_CUT_LEVELS as ropeLevels } from "./rope-cut.levels.ts";
import { SAVE_THE_CHARACTER_LEVELS as saveLevels } from "./save-the-character.levels.ts";
import { STRETCH_GRABBER_LEVELS as grabLevels } from "./stretch-grabber.levels.ts";
import { TUBE_SORT_LEVELS as tubeLevels } from "./tube-sort.levels.ts";

export { STORIES } from "./choice-story.ts";
export { type GridEscapeLevel, gridPuzzleOf } from "./grid-escape.levels.ts";
export type { PinRescueEntry } from "./pin-rescue.levels.ts";
export type { RopeCutEntry } from "./rope-cut.levels.ts";
export type { SaveEntry } from "./save-the-character.levels.ts";
export type { StretchGrabberEntry } from "./stretch-grabber.levels.ts";
export { type KarakuriTag, type KarakuriTagId, TAGS } from "./tags.ts";

/** The fixed Grid Escape levels with their game tags.
 *
 * @example
 * ```ts
 * import { GRID_ESCAPE_LEVELS } from "@johnmorrisdotca/karakuri/levels";
 * console.log(GRID_ESCAPE_LEVELS[0].tags);
 * ```
 */
export const GRID_ESCAPE_LEVELS = tagLevels("grid-escape", gridLevels);

/** The fixed Nuts and Bolts levels with their game tags.
 *
 * @example
 * ```ts
 * import { NUTS_AND_BOLTS_LEVELS } from "@johnmorrisdotca/karakuri/levels";
 * console.log(NUTS_AND_BOLTS_LEVELS[0].tags);
 * ```
 */
export const NUTS_AND_BOLTS_LEVELS = tagLevels("nuts-and-bolts", nutLevels);

const goldGoalTags = GAME_TAGS["pin-rescue"].filter((id) => id !== "rescue");

/** The fixed Pin Rescue levels with their game tags. The gold goal skips the rescue tag.
 *
 * @example
 * ```ts
 * import { PIN_RESCUE_LEVELS } from "@johnmorrisdotca/karakuri/levels";
 * console.log(PIN_RESCUE_LEVELS[2].tags);
 * ```
 */
export const PIN_RESCUE_LEVELS = tagLevels("pin-rescue", pinLevels, (level) =>
  level.goal === "gold" ? goldGoalTags : undefined,
);

/** The fixed Rope Cut levels with their game tags.
 *
 * @example
 * ```ts
 * import { ROPE_CUT_LEVELS } from "@johnmorrisdotca/karakuri/levels";
 * console.log(ROPE_CUT_LEVELS[0].tags);
 * ```
 */
export const ROPE_CUT_LEVELS = tagLevels("rope-cut", ropeLevels);

/** The fixed Save the Character levels with their game tags.
 *
 * @example
 * ```ts
 * import { SAVE_THE_CHARACTER_LEVELS } from "@johnmorrisdotca/karakuri/levels";
 * console.log(SAVE_THE_CHARACTER_LEVELS[0].tags);
 * ```
 */
export const SAVE_THE_CHARACTER_LEVELS = tagLevels("save-the-character", saveLevels);

/** The fixed Stretch Grabber levels with their game tags.
 *
 * @example
 * ```ts
 * import { STRETCH_GRABBER_LEVELS } from "@johnmorrisdotca/karakuri/levels";
 * console.log(STRETCH_GRABBER_LEVELS[0].tags);
 * ```
 */
export const STRETCH_GRABBER_LEVELS = tagLevels("stretch-grabber", grabLevels);

/** The fixed Tube Sort levels with their game tags.
 *
 * @example
 * ```ts
 * import { TUBE_SORT_LEVELS } from "@johnmorrisdotca/karakuri/levels";
 * console.log(TUBE_SORT_LEVELS[0].tags);
 * ```
 */
export const TUBE_SORT_LEVELS = tagLevels("tube-sort", tubeLevels);
