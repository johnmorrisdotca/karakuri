// Rewrites the Japanese and French word lists from their sources.
import { writeFileSync } from "node:fs";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { KARAKURI_STRINGS } from "../src/strings.ts";
import { TAGS } from "../src/tags.ts";

const LANGUAGES = { ja: "Japanese", fr: "French" };
const cell = (text) => text.replace(/\|/g, "\\|").replace(/\n/g, " ");

export function wordsDocument(code) {
  const name = LANGUAGES[code];
  const lines = [
    `# Karakuri's words, in English and ${name}`,
    "",
    "Made from `src/strings.ts`, `src/story-words.ts` and `src/tags.ts` by `pnpm docs:make`; a test fails if the lists differ from the source.",
    "",
    `**The ${name} has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please`,
    "open a *Fix a translation* issue with the string's name. `{name}` and the other braces are filled in when shown.",
    "",
    `| Name | English | ${name} |`,
    "| --- | --- | --- |",
  ];
  for (const [key, english] of Object.entries(KARAKURI_STRINGS.en)) {
    lines.push(`| \`${key}\` | ${cell(english)} | ${cell(KARAKURI_STRINGS[code][key] ?? "")} |`);
  }
  lines.push("", "## Game tags", "", `| Tag | English | ${name} |`, "| --- | --- | --- |");
  for (const tag of TAGS) {
    const label = code === "ja" ? `${tag.ja} (${tag.reading})` : tag.fr;
    lines.push(
      `| \`${tag.id}\` | ${cell(tag.en)} | ${cell(label)} |`,
      `| \`${tag.id}\` search words | ${cell(tag.search.en.join(", "))} | ${cell(tag.search[code].join(", "))} |`,
    );
  }
  return `${lines.join("\n")}\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  for (const code of Object.keys(LANGUAGES)) writeFileSync(`docs/strings-${code}.md`, wordsDocument(code));
}
