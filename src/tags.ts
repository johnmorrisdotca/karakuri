import type { KarakuriLanguage } from "./strings.ts";

const TAG_DEFINITIONS = [
  {
    id: "physics",
    en: "Physics",
    ja: "物理パズル",
    reading: "ぶつりぱずる",
    fr: "Casse-tête de physique",
    search: { en: ["physics puzzles"], ja: ["物理演算パズル"], fr: ["jeux de physique", "puzzles physiques"] },
  },
  {
    id: "line-drawing",
    en: "Line drawing",
    ja: "線を描く",
    reading: "せんをかく",
    fr: "Tracé de lignes",
    search: { en: ["draw a line"], ja: ["線を引く"], fr: ["dessin de lignes", "tracer un trait"] },
  },
  {
    id: "rescue",
    en: "Rescue",
    ja: "救出",
    reading: "きゅうしゅつ",
    fr: "Sauvetage",
    search: { en: ["save the hero"], ja: ["助ける"], fr: ["sauver le personnage"] },
  },
  {
    id: "pin-pulling",
    en: "Pin pulling",
    ja: "ピン抜き",
    reading: "ぴんぬき",
    fr: "Retrait de goupilles",
    parent: "physics",
    search: { en: ["pull pins"], ja: ["ピンを抜く"], fr: ["tirer les goupilles"] },
  },
  {
    id: "screw-removal",
    en: "Screw removal",
    ja: "ネジ外し",
    reading: "ねじはずし",
    fr: "Dévissage",
    search: { en: ["unscrew"], ja: ["ネジを外す"], fr: ["dévisser", "retirer les vis"] },
  },
  {
    id: "arm-control",
    en: "Arm control",
    ja: "アーム操作",
    reading: "あーむそうさ",
    fr: "Commande du bras",
    search: { en: ["stretch an arm"], ja: ["アームを伸ばす"], fr: ["diriger le bras"] },
  },
  {
    id: "sliding-block",
    en: "Sliding block",
    ja: "スライドパズル",
    reading: "すらいどぱずる",
    fr: "Blocs coulissants",
    search: { en: ["sliding blocks"], ja: ["ブロックを動かす"], fr: ["casse-tête à blocs coulissants"] },
  },
  {
    id: "rope-cutting",
    en: "Rope cutting",
    ja: "ロープ切り",
    reading: "ろーぷきり",
    fr: "Coupe de cordes",
    parent: "physics",
    search: { en: ["cut ropes"], ja: ["ロープを切る"], fr: ["couper des cordes"] },
  },
  {
    id: "colour-sorting",
    en: "Colour sorting",
    ja: "色分けパズル",
    reading: "いろわけぱずる",
    fr: "Tri des couleurs",
    search: { en: ["sort by colour", "color sorting"], ja: ["色をそろえる"], fr: ["trier par couleur"] },
  },
  {
    id: "tool-choice",
    en: "Tool choice",
    ja: "道具選び",
    reading: "どうぐえらび",
    fr: "Choix d’outils",
    parent: "story",
    search: { en: ["choose a tool"], ja: ["道具を選ぶ"], fr: ["choisir un outil"] },
  },
  {
    id: "story",
    en: "Story",
    ja: "物語",
    reading: "ものがたり",
    fr: "Histoire",
    search: { en: ["stories"], ja: ["お話"], fr: ["récit", "histoires"] },
  },
] as const;

/** The stable id of a game or level tag.
 *
 * @example
 * ```ts
 * import type { KarakuriTagId } from "@johnmorrisdotca/karakuri/play";
 *
 * const id: KarakuriTagId = "physics";
 * console.log(id);
 * ```
 */
export type KarakuriTagId = (typeof TAG_DEFINITIONS)[number]["id"];

/** A game tag's names, Japanese reading, search spellings and optional broader tag.
 *
 * @example
 * ```ts
 * import { TAGS, type KarakuriTag } from "@johnmorrisdotca/karakuri/play";
 *
 * const tag: KarakuriTag = TAGS[0];
 * console.log(tag.en);
 * ```
 */
export interface KarakuriTag {
  readonly id: KarakuriTagId;
  readonly en: string;
  readonly ja: string;
  readonly reading: string;
  readonly fr: string;
  readonly parent?: KarakuriTagId;
  readonly search: Readonly<Record<KarakuriLanguage, readonly string[]>>;
}

/** The tag vocabulary in English, Japanese and French.
 *
 * @example
 * ```ts
 * import { TAGS } from "@johnmorrisdotca/karakuri/play";
 *
 * console.log(TAGS.find((tag) => tag.id === "physics")?.ja);
 * ```
 */
export const TAGS: readonly KarakuriTag[] = TAG_DEFINITIONS;

const parents = new Map(TAGS.map(({ id, parent }) => [id, parent]));

export function expandTags(tags: readonly KarakuriTagId[]): readonly KarakuriTagId[] {
  const expanded = new Set<KarakuriTagId>();
  for (const tag of tags) {
    for (let id: KarakuriTagId | undefined = tag; id !== undefined && !expanded.has(id); id = parents.get(id)) {
      expanded.add(id);
    }
  }
  return [...expanded].sort();
}
