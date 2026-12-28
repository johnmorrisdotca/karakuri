// The demo page's own script: any of the package's games, any of its levels, played by the package's own `mountKarakuri`,
// with a chooser of game and level, your progress kept on this device between visits, the tag in a second place, and the page
// spoken in the language the header's chooser picks.

import { say, wordKey } from "./dist/index.js";
import { findGames, KARAKURI_GAME_IDS, KARAKURI_GAMES, mountKarakuri } from "./dist/play-entry.js";
import "./dist/element-define.js";

// The page's own words, in the two languages it speaks. Set as text, never as HTML. The names and rules of the games are the package's own.
const WORDS = {
  en: {
    pageDocs: "Docs",
    pageApi: "API",
    pitch: "Eight small puzzle games, each with levels that get harder.",
    name: "Karakuri (からくり) is Japanese for a clever mechanism: a trick, a puzzle box, a wind-up toy.",
    nameLink: "About the name",
    game: "Game",
    level: "Level",
    keepTitle: "Your progress",
    keep: "The levels you win, and the game and level you were on, stay on this device.",
    moreTitle: "Using it",
    moreText:
      "The board in Play is the package itself: the rules, the physics, the drawing and every level. Each line below is all it takes.",
    tagTitle: "As a tag",
    tagText: "The same player in one element, with no framework: Tube Sort, level 2.",
    fullPlayer: "a board to play, by touch, mouse or keyboard",
    boardOnly: "the board alone, for a page with its own buttons",
    physicsOnly: "the physics core on its own",
    foot: "Every level can be won. The tests play each one to a win by touch and by mouse.",
    won: "won",
  },
  ja: {
    pageDocs: "ドキュメント",
    pageApi: "API",
    pitch: "小さなパズルゲームが8つ。レベルは順に難しくなります。",
    name: "「からくり」は、巧みな仕掛けのこと。仕掛け箱やぜんまいじかけのおもちゃのことです。",
    nameLink: "名前について",
    game: "ゲーム",
    level: "レベル",
    keepTitle: "進み具合",
    keep: "クリアしたレベルと、最後に遊んだゲームとレベルは、この端末に残ります。",
    moreTitle: "使い方",
    moreText:
      "「遊ぶ」の盤面は、このパッケージそのもの（ルール、物理演算、描き方、すべてのレベル）で動いています。下の各行がそれぞれ必要なコードのすべてです。",
    tagTitle: "タグとして",
    tagText: "同じプレーヤーを、フレームワークなしの一つの要素で。チューブ仕分けのレベル2です。",
    fullPlayer: "タッチ、マウス、キーボードで遊べる盤面",
    boardOnly: "ページに独自のボタンを置くときは、盤面だけを表示",
    physicsOnly: "物理演算だけを使う場合",
    foot: "どのレベルもクリアできます。テストでは、指でもマウスでも全レベルをクリアできることを確かめています。",
    won: "クリア済み",
  },
};

const KEY = "karakuri.page";
const params = new URLSearchParams(location.search);
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}");
  } catch {
    return {};
  }
};
const write = (value) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(value));
  } catch {
    /* Not remembered on this device; the games still play. */
  }
};

const kept = read();
const query = params.get("q")?.trim();
const gameIds = query ? findGames({ text: query }).map(({ id }) => id) : KARAKURI_GAME_IDS;
const preferredGame = KARAKURI_GAME_IDS.includes(params.get("game"))
  ? params.get("game")
  : KARAKURI_GAME_IDS.includes(kept.game)
    ? kept.game
    : KARAKURI_GAME_IDS[0];
let game = gameIds.includes(preferredGame) ? preferredGame : (gameIds[0] ?? preferredGame);
const levels = { ...(kept.levels ?? {}) };
const won = { ...(kept.won ?? {}) };
const manual = params.get("clock") === "manual";

const gamesBox = document.getElementById("games");
const levelsBox = document.getElementById("levels");
const rulesLine = document.getElementById("rules");
const boardBox = document.getElementById("board");
const tagBox = document.getElementById("tag");

const language = familyLanguage({
  id: "karakuri",
  words: WORDS,
  onChange: () => {
    draw();
    showRules();
  },
});
const lang = () => language.lang;
const levelOf = (id) => Math.min(Math.max(1, Number(levels[id] ?? 1) || 1), KARAKURI_GAMES[id].levels);
if (params.get("level") !== null)
  levels[game] = levelOf(game) && Math.min(Math.max(1, Number(params.get("level")) || 1), KARAKURI_GAMES[game].levels);

let mount = null;
const save = () => write({ game, levels, won });

function button(label, pressed, onClick, testid, title) {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = label;
  b.setAttribute("aria-pressed", String(pressed));
  b.dataset.testid = testid;
  if (title) b.title = title;
  b.addEventListener("click", onClick);
  return b;
}

function showRules() {
  document.getElementById("keyboard-help").textContent = say(lang(), "keyboardHelp");
  const list = document.getElementById("game-rules");
  list.replaceChildren();
  for (const id of KARAKURI_GAME_IDS) {
    const entry = document.createElement("div");
    const name = document.createElement("dt");
    const rules = document.createElement("dd");
    name.textContent = say(lang(), `game_${wordKey(id)}`);
    rules.textContent = say(lang(), `rules_${wordKey(id)}`);
    entry.append(name, rules);
    list.append(entry);
  }
}

function styleControls() {
  for (const button of boardBox.querySelectorAll(".kk-button")) {
    button.classList.replace("kk-button", "fam-button");
    if (button.dataset.main === "true") button.dataset.primary = "true";
  }
}

function draw() {
  document.documentElement.dataset.chosen = `${game}:${levelOf(game)}`;
  gamesBox.replaceChildren(
    ...gameIds.map((id) =>
      button(say(lang(), `game_${wordKey(id)}`), id === game, () => choose(id, levelOf(id)), `game-${id}`),
    ),
  );
  if (gameIds.length === 0) gamesBox.textContent = say(lang(), "noGames");
  levelsBox.replaceChildren(
    ...Array.from({ length: KARAKURI_GAMES[game].levels }, (_, i) => {
      const n = i + 1;
      const done = (won[game] ?? []).includes(n);
      return button(
        done ? `${n} ✓` : String(n),
        n === levelOf(game),
        () => choose(game, n),
        `level-${n}`,
        done ? WORDS[lang()].won : undefined,
      );
    }),
  );
  rulesLine.textContent = say(lang(), `rules_${wordKey(game)}`);
  mount?.setLang(lang());
  styleControls();
}

function choose(id, n) {
  game = id;
  levels[id] = n;
  save();
  start();
}

function start() {
  mount?.destroy();
  mount = mountKarakuri(boardBox, {
    game,
    level: levelOf(game),
    lang: lang(),
    clock: manual ? "manual" : "real",
    // On a desk the board and its controls fit under the family header; on a phone the board takes the full width.
    room: () => Math.max(200, window.innerHeight - (window.innerWidth >= 880 ? boardBox.offsetTop : 0) - 150),
    onStatus: ({ level, status }) => {
      styleControls();
      if (level !== levelOf(game)) {
        levels[game] = level;
        draw();
      }
      if (status === "won") won[game] = [...new Set([...(won[game] ?? []), level])].sort((a, b) => a - b);
      save();
      if (status === "won") draw();
    },
  });
  draw();
}

showRules();
start();
tagBox.innerHTML = '<karakuri-board game="tube-sort" level="2"></karakuri-board>';
