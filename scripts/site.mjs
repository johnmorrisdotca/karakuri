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
  familyHead,
  familyHeader,
  familyUnreviewed,
  withFamilyTabs,
} from "@johnmorrisdotca/kazoku-ui/family-template";
import { pageCreditsHtml, pageHeaderHtml } from "@johnmorrisdotca/kazoku-ui/page-frame";
import { build } from "esbuild";
import { API_CSS, apiPage } from "./api.mjs";
import { publishThumbnails, thumbnailHead } from "./family-thumbnail.mjs";
import { cards, footer, id } from "./page.mjs";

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
const scripts = `<script>${FAMILY_SCRIPT}</script>\n    <script type="module" src="kazoku-parts.js"></script>`;
const links = [
  { href: "docs/index.html", say: "pageDocs" },
  { href: "api.html", say: "pageApi" },
];
const parts = {
  header: familyHeader({ id, links }),
  unreviewed: familyUnreviewed({ id }),
  footer,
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
const page = withFamilyTabs(
  readFileSync("demo/index.html", "utf8")
    .replace("<!--family:head-->", () => head)
    .replace(/<!-- family:([A-Za-z]+) -->/g, (_match, key) => parts[key]),
  { id, cards, api: "api.html" },
);

rmSync("site", { recursive: true, force: true });
mkdirSync("site", { recursive: true });
cpSync("demo", "site", { recursive: true });
cpSync("dist", "site/dist", { recursive: true });
// The docs builder also uses this sheet. Keep the light muted ink legible on the family page.
appendFileSync(copyFamilyCss("site"), "\n:root { --muted: #62665f; }\n");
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
    footer,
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
  footer,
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
    .replace("<!--frame:credits-->", "")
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
  stdin: {
    contents: 'import "@johnmorrisdotca/kazoku-ui/page-frame/define";\nimport "@johnmorrisdotca/kazoku-ui/embed-panel/define";\n',
    resolveDir: process.cwd(),
  },
  outfile: "site/page-frame.js",
});
// The demo's "Put it in your page": kazoku-ui's embed panel, filled with this package's choices and code.
await bundle({ entryPoints: ["demo/embed-panel.js"], outfile: "site/embed-panel.js", external: ["./dist/*"] });
