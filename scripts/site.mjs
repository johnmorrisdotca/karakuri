// Builds the static demo for GitHub Pages into ./site: the page, written here from the family's
// shared header and footer, with the family's stylesheet, Karakuri's own, the page's script and the
// compiled library beside it.
import process from "node:process";
import { appendFileSync, cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { copyFamilyCss } from "@johnmorrisdotca/kazoku-ui/family-style";
import {
  FAMILY_EMBED_BUILDER_WORDS,
  FAMILY_SCRIPT,
  familyEmbedBuilder,
  familyFooter,
  familyHead,
  familyHeader,
  familyUnreviewed,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { API_CSS, apiPage } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";

const id = "karakuri";
const ALT =
  "Karakuri: three of its puzzle boards, Pin Rescue with water running onto lava, Tube Sort's coloured blocks and Nuts and Bolts' screwed plates.";
const ICON =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%232f5d4a'/%3E%3Ctext x='50' y='68' font-size='50' text-anchor='middle' fill='%23f3efe4'%3E%E3%81%8B%E3%82%89%3C/text%3E%3C/svg%3E";

const names = { name: "Karakuri からくり", nameJa: "からくり Karakuri" };
/** The header line of a page: the package's name and what the page shows. */
const headerOf = (what, whatJa, description, descriptionJa) =>
  pageHeaderHtml({
    en: { name: names.name, what, description },
    ja: { name: names.nameJa, what: whatJa, description: descriptionJa },
  });
const credits = pageCreditsHtml(
  {
    en: ["The rules, the physics, the drawing and the levels are the Karakuri package's own (MIT)."],
    ja: ["ルール、物理演算、盤の描画、レベルには、Karakuri パッケージ（MIT）を使っています。"],
  },
  { href: "https://github.com/johnmorrisdotca/karakuri/blob/main/LICENSE" },
);
const scripts = `<script>${FAMILY_SCRIPT}</script>\n    <script type="module" src="kazoku-parts.js"></script>`;
const links = [
  { href: "docs/index.html", say: "pageDocs" },
  { href: "api.html", say: "pageApi" },
];
const parts = {
  header: familyHeader({ id, links }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: scripts,
};
const head = `${familyHead({
  id,
  title: "Karakuri からくり — Physics and hyper-casual puzzle games",
  description:
    "Play Karakuri, eight hyper-casual puzzle games for the browser: draw a shield, pull the pins, unscrew the plates, stretch an arm round pegs, slide the blocks, cut the ropes, pour the tubes and choose the tool. Pointer or keyboard, levels that step up, free and open source, in English and Japanese.",
  ogTitle: "Karakuri puzzle games",
  ogDescription:
    "Eight small puzzle games, some with physics, each with levels that step up. Play by pointer or keyboard.",
})}
    ${thumbnailHead(JSON.parse(readFileSync("package.json", "utf8")), { alt: ALT })}
    <link rel="icon" href="${ICON}" />`;
const page = readFileSync("demo/index.html", "utf8")
  .replace("<!--family:head-->", () => head)
  .replace("<!--frame:header-->", () =>
    headerOf(
      "Puzzle games",
      "パズルゲーム",
      "Eight puzzle games to play in your browser.",
      "8つのパズルゲームを、ブラウザーで遊べます。",
    ),
  )
  .replace("<!--frame:credits-->", () => credits)
  .replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => parts[key]);

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
cpSync("dist", "site/dist", { recursive: true });
// The docs builder also uses this sheet. Keep the light muted ink legible on the family page.
appendFileSync(
  copyFamilyCss("site"),
  `
:root { --muted: #62665f; }
kazoku-page-header { margin-bottom: 12px; }
header .intro { flex: 1 1 0; min-height: 5.25rem; }
@media (max-width: 1279px) { header .intro { min-height: 6.5rem; } }
@media (max-width: 999px) { header .intro { flex-basis: 100%; min-height: 5.75rem; } }
@media (max-width: 699px) { header .intro { min-height: 6.5rem; } }
@media (max-width: 599px) { header .intro { min-height: 8rem; } }
@media (max-width: 480px) { header nav a { padding: 0 2px; } header kazoku-menu.fam-menu::part(opener) { padding: 0 8px; } }
@media (max-width: 359px) {
  header .intro { min-height: 9.5rem; }
  header nav { gap: 2px; }
  header nav a { font-size: 0.8rem; }
  header kazoku-menu.fam-menu::part(opener) { padding: 0 6px; }
}
header .name a { white-space: nowrap; }
.card { margin-top: 24px; border: 1px solid var(--rule); border-radius: var(--radius); background: var(--surface); }
.card h2 { font-size: 1.05rem; }
.card p { color: var(--muted); font-size: 0.9rem; }
.card ~ kazoku-page-credits { display: block; margin-top: 24px; }
.embed-options { display: grid; gap: 8px; }
.embed-options fieldset, .setup fieldset { min-inline-size: 0; margin: 0; }
`,
);
writeFileSync("site/index.html", page);
// The family's card, dark card and icon, at <site>/thumbnail.png, thumbnail-dark.png and icon.png.
publishThumbnails(".", "site");
// The API reference, made from the source: every export of every entry point.
writeFileSync("site/api.css", API_CSS);
writeFileSync(
  "site/api.html",
  apiPage({
    id,
    name: "Karakuri",
    icon: ICON,
    header: headerOf(
      "API reference",
      "API リファレンス（英語）",
      "Every export of the Karakuri package, with its signature and its documentation.",
      "Karakuri パッケージのすべてのエクスポートを、シグネチャとドキュメントつきで載せています。",
    ),
    credits,
  }),
);
console.log("site/ is ready: serve it, or let the Pages workflow publish it.");

writeFileSync(
  "site/family-embed-builder.js",
  `export const FAMILY_EMBED_BUILDER_WORDS = ${JSON.stringify(FAMILY_EMBED_BUILDER_WORDS)};\nexport ${familyEmbedBuilder.toString()};\n`,
);
const builderParts = {
  head: familyHead({
    id,
    title: "Karakuri からくり — Physics and hyper-casual puzzle games",
    description: "Choose a puzzle game and level, preview it and copy the embed code.",
  }),
  builderHeader: familyHeader({ id, links: [{ href: "./", say: "toGallery" }, ...links] }),
  unreviewed: familyUnreviewed({ id }),
  footer: familyFooter({ id }),
  script: scripts,
};
writeFileSync(
  "site/builder.html",
  readFileSync("demo/builder.html", "utf8")
    .replace("<!--frame:header-->", () =>
      headerOf(
        "Embed builder",
        "埋め込みコードの作成",
        "Choose a game and a level and copy its embed code.",
        "ゲームとレベルを選んで、埋め込み用のコードをコピーできます。",
      ),
    )
    .replace("<!--frame:credits-->", () => credits)
    .replace("<!--family:head-->", () => builderParts.head)
    .replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => builderParts[key]),
);
cpSync("demo/embed", "site/embed", { recursive: true });
for (const file of ["builder.js", "builder.css"]) cpSync(`demo/${file}`, `site/${file}`);
writeFileSync(
  "site/embed/index.html",
  readFileSync("demo/embed/index.html", "utf8").replace("<!--frame:credits-->", () =>
    pageCreditsHtml(
      { en: ["A game from the Karakuri package (MIT)."], ja: ["Karakuri パッケージ（MIT）のゲームです。"] },
      { href: "https://johnmorrisdotca.github.io/karakuri/", embed: true },
    ),
  ),
);

const bundle = (options) => build({ bundle: true, format: "esm", minify: true, logLevel: "silent", ...options });
await bundle({
  stdin: { contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\n', resolveDir: process.cwd() },
  outfile: "site/page-frame.js",
});
// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this package's choices and code.
await bundle({ entryPoints: ["demo/embed-panel.js"], outfile: "site/embed-panel.js", external: ["./dist/*"] });
