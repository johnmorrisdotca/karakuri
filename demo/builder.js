import { KARAKURI_EMBED_OPTION_KEYS, KarakuriBoard } from "./dist/element.js";
import { KARAKURI_GAME_IDS, KARAKURI_GAMES } from "./dist/games.js";
import { VERSION } from "./dist/index.js";
import { say, wordKey } from "./dist/strings.js";
import "./dist/element-define.js";
import { FAMILY_EMBED_BUILDER_WORDS, familyEmbedBuilder } from "./family-embed-builder.js";

const words = {
  en: {
    ...FAMILY_EMBED_BUILDER_WORDS.en,
    pageDocs: "Docs",
    pageApi: "API",
    pitch: "Choose a game and level, then copy its embed code.",
    name: "Karakuri means a mechanism or trick in Japanese.",
    nameLink: "About the name",
    foot: "The setup is in the link. No play or personal data is stored.",
    toGallery: "The puzzle games",
    makerBoard: "A playable puzzle",
    makerBoardSays: "Eight native puzzle games with pointer and keyboard play.",
    copyLink: "Copy a link to this level",
    onlyDifferent: "The code includes the game, level, size and any other settings you change.",
    badLevel: "Choose a level that belongs to this game.",
    badStep: "Choose a whole keyboard step from 1 to 100.",
  },
  ja: {
    ...FAMILY_EMBED_BUILDER_WORDS.ja,
    pageDocs: "ドキュメント",
    pageApi: "API",
    pitch: "ゲームとレベルを選び、埋め込みコードをコピーできます。",
    name: "「からくり」は、仕掛けや機構を表す言葉です。",
    nameLink: "名前について",
    foot: "設定はリンクに入ります。プレイや個人情報は保存しません。",
    toGallery: "ゲーム一覧",
    makerBoard: "遊べるパズル",
    makerBoardSays: "8種類のパズルゲームを、ポインターやキーボードで遊べます。",
    copyLink: "このレベルへのリンクをコピー",
    onlyDifferent: "コードには、ゲーム、レベル、表示の大きさと、初期値と異なる設定が入ります。",
    badLevel: "このゲームに収録されたレベルを選んでください。",
    badStep: "キーボードの移動量は1〜100の整数で指定してください。",
  },
};
const row = (id, kind, en, ja, extra = {}) => ({
  id,
  kind,
  group: "board",
  names: {
    board: id,
    ...({
      game: "game",
      level: "level",
      lang: "lang",
      clock: "clock",
      controls: "ui",
      keyboard: "keyboard",
      "keyboard-step": "keyboardStep",
    }[id]
      ? {
          mount: {
            game: "game",
            level: "level",
            lang: "lang",
            clock: "clock",
            controls: "ui",
            keyboard: "keyboard",
            "keyboard-step": "keyboardStep",
          }[id],
        }
      : {}),
  },
  say: { en: { label: en[0], help: en[1] }, ja: { label: ja[0], help: ja[1] } },
  ...extra,
});
const options = [
  row("game", "choice", ["Game", "Choose one of the eight native games."], ["ゲーム", "8種類のゲームから選びます。"], {
    default: "tube-sort",
    choices: KARAKURI_GAME_IDS,
    control: "select",
    choiceLabels: Object.fromEntries(
      ["en", "ja", "fr"].map((lang) => [
        lang,
        Object.fromEntries(KARAKURI_GAME_IDS.map((game) => [game, say(lang, `game_${wordKey(game)}`)])),
      ]),
    ),
  }),
  row(
    "level",
    "number",
    ["Level", "A level from the selected game's list."],
    ["レベル", "選んだゲームに収録されたレベルです。"],
    {
      default: 1,
      range: { min: 1, max: Math.max(...Object.values(KARAKURI_GAMES).map((game) => game.levels)), step: 1 },
    },
  ),
  row(
    "clock",
    "choice",
    ["Clock", "Real play, or a host-stepped manual clock."],
    ["時計", "通常のプレイ、または埋め込み先のコードで進める時計です。"],
    { default: "real", choices: ["real", "manual"], choiceLabels: { ja: { real: "通常", manual: "コードで進める" } } },
  ),
  row(
    "controls",
    "boolean",
    ["Controls", "Show level buttons, status and keyboard instructions."],
    ["操作ボタン", "レベルのボタン、状況、キーボードの操作説明を表示します。"],
    { default: true },
  ),
  row(
    "keyboard",
    "boolean",
    ["Keyboard", "Arrows move a cursor; Enter/Space taps or starts/ends a drag."],
    ["キーボード", "矢印で移動し、EnterやSpaceでタップ、またはドラッグを開始・終了します。"],
    { default: true },
  ),
  row(
    "keyboard-step",
    "number",
    ["Keyboard step", "Game units per arrow; Shift always moves one unit."],
    ["キーボードの移動量", "矢印キーで動く量です。Shiftでは常に1単位ずつ動きます。"],
    { default: 10, range: { min: 1, max: 100, step: 1 } },
  ),
  row("size", "choice", ["Display size", "Small, medium or large."], ["表示の大きさ", "小・中・大を選びます。"], {
    default: "medium",
    choices: ["small", "medium", "large"],
  }),
  row(
    "width",
    "number",
    ["Width", "Pixels, fitting a narrower parent."],
    ["幅", "ピクセルで指定します。狭い表示枠にも収まります。"],
    { range: { min: 200, max: 1000, step: 10 } },
  ),
  row(
    "theme",
    "choice",
    ["Theme", "Light, dark or the device's preference."],
    ["配色", "明るい配色・暗い配色、または端末の設定に合わせます。"],
    { default: "auto", choices: ["auto", "light", "dark"] },
  ),
  row(
    "lang",
    "choice",
    ["Language", "Controls and spoken game information."],
    ["読み上げる言語", "操作ボタンとゲーム情報の読み上げに使います。"],
    { choices: ["en", "ja", "fr"] },
  ),
  row(
    "label",
    "text",
    ["Spoken label", "An optional screen-reader label."],
    ["読み上げる名前", "スクリーンリーダー用の名前です。指定は任意です。"],
  ),
];
const leftOut = {
  "board.ui": "Compatible full/board alias for controls.",
  "mount.room": "A dynamic host-space callback belongs to options; display size sets the embed's room.",
  "mount.controller": "A matching structured native controller belongs to host options.",
  "mount.onStatus": "Host callbacks belong to options; native status events carry the same detail.",
  "mount.onChange": "Host callbacks belong to options; native change events carry the same detail.",
};
function problem(settings) {
  const game = settings.game ?? "tube-sort";
  const level = Number(settings.level ?? 1);
  const step = Number(settings["keyboard-step"] ?? 10);
  if (!Number.isInteger(level) || level < 1 || level > KARAKURI_GAMES[game].levels) return "badLevel";
  if (!Number.isInteger(step) || step < 1 || step > 100) return "badStep";
  return null;
}
const panel = globalThis.document.getElementById("bld-embed");
const copy = panel.shadowRoot.querySelector('[part="copy"]');
const docsHref = (lang) => (lang === "ja" ? "docs/ja/" : "docs/");
let mounted;
const page = globalThis.familyLanguage({
  id: "karakuri",
  words,
  onChange: (lang) => {
    panel.docsHref = docsHref(lang);
    mounted?.draw();
  },
});
const heights = {};
const key = (settings) => JSON.stringify(settings);
const builder = familyEmbedBuilder({
  id: "karakuri",
  packageName: "@johnmorrisdotca/karakuri",
  major: VERSION.split(".")[0],
  site: "https://johnmorrisdotca.github.io/karakuri/",
  docsHref: docsHref(page.lang),
  credits: ({ lang }) => (lang === "ja" ? "Karakuri パッケージ（MIT）のゲームです。" : "A game from the Karakuri package (MIT)."),
  title: "Karakuri · puzzle game",
  titleJa: "からくりの埋め込み",
  options,
  leftOut,
  groups: { board: { en: "The puzzle", ja: "パズルの設定" } },
  makers: {
    board: {
      names: "board",
      element: "board",
      tag: "karakuri-board",
      embed: "embed/",
      required: ["game", "level", "size"],
      description: "makerBoardSays",
      formats: ["element", "iframe", "module", "react", "vue", "svelte", "angular", "html", "url"],
      width: 640,
      height: (settings) =>
        Math.max(
          heights[key(settings)] ?? 0,
          (Number(settings.width) || { small: 320, medium: 480, large: 640 }[settings.size ?? "medium"]) * 2 +
            (settings.controls === false ? 100 : 440),
        ),
    },
  },
  code: ({ maker, format, settings, embedAddress }) => {
    const invalid = problem(settings) !== null;
    const embedSettings = settings.lang === undefined ? { ...settings, lang: page.lang } : settings;
    copy.disabled = invalid;
    panel.openHref = invalid ? "" : embedAddress(options, embedSettings, maker);
    if (invalid) return null;
    if ((format === "iframe" || format === "url") && settings.lang === undefined)
      return builder.codeFor(maker, format, options, embedSettings);
    return undefined;
  },
});
builder.validateCoverage({ board: KarakuriBoard.observedAttributes, mount: KARAKURI_EMBED_OPTION_KEYS });
mounted = builder.mount({
  words,
  language: () => page,
  initial: { board: { game: "tube-sort", level: 1, size: "medium", lang: page.lang } },
  renderPreview: ({ stage, attrs, settings, note, say }) => {
    const error = problem(settings);
    if (error !== null) {
      note.textContent = say(error);
      return {
        destroy() {
          // An invalid preview has no board to remove.
        },
      };
    }
    const board = globalThis.document.createElement("karakuri-board");
    for (const [name, value] of attrs) board.setAttribute(name, value);
    const measure = () => {
      heights[key(settings)] = Math.ceil(board.getBoundingClientRect().height) + 160;
      mounted?.refreshCode();
    };
    board.addEventListener("karakuri-load", measure);
    stage.append(board);
    const observer = new globalThis.ResizeObserver(measure);
    observer.observe(board);
    return {
      destroy() {
        observer.disconnect();
        board.remove();
      },
    };
  },
});
// The builder flushes pending input first. Disabling Copy mid-click leaves that click in flight.
panel.addEventListener(
  "click",
  (event) => {
    if (!panel.code && event.composedPath().includes(copy)) event.stopPropagation();
  },
  true,
);
