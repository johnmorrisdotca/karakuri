// The demo's "Put it in your page": kazoku-ui's embed panel, filled with the games, the levels and the code.
// The panel starts from the game and level the page is showing and follows them, named in <html data-chosen>.
import "@johnmorrisdotca/kazoku-ui/embed-panel/define";
import { say, wordKey } from "./dist/index.js";
import { KARAKURI_GAME_IDS, KARAKURI_GAMES } from "./dist/play-entry.js";
import { embedAddress, snippet, USUAL } from "./snippets.js";

const WORDS = {
  en: {
    title: "Put it in your page",
    text: "Choose a game, then take the code for your page.",
    level: "Level",
    size: "Size",
    credit: "Karakuri is open source under the MIT licence.",
  },
  ja: {
    title: "自分のページに入れる",
    text: "ゲームを選ぶと、ページ用のコードをコピーできます。",
    level: "レベル",
    size: "サイズ",
    credit: "Karakuri は MIT ライセンスのオープンソースです。",
  },
};

const panel = document.getElementById("embed-panel");
const levels = document.getElementById("embed-level");
const sizes = document.getElementById("embed-size");
const lang = () => (document.documentElement.lang === "ja" ? "ja" : "en");
const choices = { game: USUAL.game, level: USUAL.level };
let followed = null;
let size = USUAL.size;

const now = () => ({ ...choices, size, lang: lang() });
const nameOf = (game, language) => say(language, `game_${wordKey(game)}`);

/** The picture the code makes: the board itself, ready to play. */
function preview() {
  const at = now();
  const board = document.createElement("karakuri-board");
  for (const name of ["game", "level", "lang"]) board.setAttribute(name, String(at[name]));
  board.style.cssText = `display: block; width: 100%; max-width: ${at.size}px`;
  return board;
}

function refresh() {
  const at = now();
  const words = WORDS[at.lang];
  document.getElementById("put-title").textContent = words.title;
  document.getElementById("put-text").textContent = words.text;
  document.getElementById("embed-level-label").textContent = words.level;
  levels.replaceChildren(
    ...Array.from({ length: KARAKURI_GAMES[at.game].levels }, (_, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.dataset.value = String(index + 1);
      button.textContent = String(index + 1);
      button.setAttribute("aria-pressed", String(index + 1 === at.level));
      button.addEventListener("click", () => {
        choices.level = index + 1;
        refresh();
      });
      return button;
    }),
  );
  document.getElementById("embed-size-label").textContent = words.size;
  for (const button of sizes.querySelectorAll("button"))
    button.setAttribute("aria-pressed", String(Number(button.dataset.value) === size));
  panel.setAttribute("lang", at.lang);
  panel.setAttribute("size", String(size));
  panel.items = KARAKURI_GAME_IDS.map((id) => ({
    id,
    label: nameOf(id, at.lang),
    words: `${nameOf(id, "en")} ${nameOf(id, "ja")}`,
  }));
  panel.value = at.game;
  panel.openHref = embedAddress(at, "");
  panel.update();
}

/** The page's game and level, taken up when they change. */
function follow() {
  const said = document.documentElement.dataset.chosen;
  if (said === undefined || said === followed) return;
  followed = said;
  const [game, level] = said.split(":");
  choices.game = game;
  choices.level = Number(level);
}

panel.addEventListener("kazoku-embedchange", ({ detail }) => {
  if (detail.reason !== "pick") return;
  choices.game = detail.value;
  choices.level = 1;
  refresh();
});
for (const button of sizes.querySelectorAll("button"))
  button.addEventListener("click", () => {
    size = Number(button.dataset.value);
    refresh();
  });
panel.generate = ({ kind, size, preview: picture }) => snippet(kind, { ...now(), size }, picture ? "" : undefined);
panel.preview = ({ kind }) => (kind === "iframe" ? undefined : preview());
panel.credits = () => WORDS[lang()].credit;
new MutationObserver(() => {
  follow();
  refresh();
}).observe(document.documentElement, { attributeFilter: ["lang", "data-chosen"] });
follow();
refresh();
