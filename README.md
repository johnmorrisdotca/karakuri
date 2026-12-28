<p align="center"><a href="https://johnmorrisdotca.github.io/karakuri/"><picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/thumbnail-dark.png"><img src="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/thumbnail.png" alt="Karakuri: three of its puzzle boards, Pin Rescue with water running onto lava, Tube Sort's coloured blocks and Nuts and Bolts' screwed plates." width="1200"></picture></a></p>

<h1 align="center">Karakuri <sub>からくり</sub> — Physics and hyper-casual puzzle games</h1>

<p align="center"><strong>Eight small puzzle games for JavaScript and TypeScript.</strong><br>
Draw a shield, pull the pins, unscrew the plates, stretch an arm round pegs, slide the blocks, cut the ropes, pour the tubes and choose the tool: each game played by finger or mouse in any page, each with five levels (four for the story) that step up, a clear win and a clear loss, and a restart. The four physics games share one small deterministic physics core that gives the same frames in every browser. The rules of every game are pure functions on plain data, and every level is proved by the tests. In English, Japanese and French. No dependencies.</p>

<p align="center"><strong>JavaScript と TypeScript で使える8つの小さなパズルゲームです。</strong><br>
線で盾を描く、ピンを抜く、ネジを外して板を落とす、杭をよけてアームを伸ばす、ブロックを滑らせる、ロープを切る、チューブの中身を注ぐ、道具を選ぶ。どのゲームも、好きなページで指やマウスを使って遊べます。どのゲームもレベルが進むにつれて難しくなり、クリアと失敗がはっきりしていて、やり直せます。レベルは5つずつで、えらんでストーリーだけは4つです。物理を使う4つのゲームは、どのブラウザーでも同じフレームを再現できる小さな物理エンジンを共有しています。どのゲームもルールは素のデータを扱う純粋関数で、すべてのレベルをテストで確かめています。英語、日本語、フランス語に対応しています。依存関係はありません。</p>

<p align="center">
  <a href="https://github.com/johnmorrisdotca/karakuri/actions/workflows/ci.yml"><img alt="CI" src="https://github.com/johnmorrisdotca/karakuri/actions/workflows/ci.yml/badge.svg"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/karakuri"><img alt="npm" src="https://img.shields.io/npm/v/@johnmorrisdotca/karakuri?color=2f5d4a"></a>
  <a href="./LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-2f5d4a"></a>
  <img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-2f5d4a">
  <img alt="TypeScript" src="https://img.shields.io/badge/types-TypeScript-3178c6">
  <a href="https://johnmorrisdotca.github.io/karakuri/docs/api/main/index.html"><img alt="23.2 kB minified and gzipped" src="https://img.shields.io/badge/min%2Bgzip-23.2%20kB-2f5d4a"></a>
  <a href="https://www.npmjs.com/package/@johnmorrisdotca/karakuri#provenance"><img alt="Published with npm provenance" src="https://img.shields.io/badge/npm-provenance-2f5d4a"></a>
</p>

<p align="center"><a href="https://johnmorrisdotca.github.io/karakuri/"><strong>Play a level →</strong></a> · <a href="https://johnmorrisdotca.github.io/karakuri/docs/">Documentation</a> · <a href="https://johnmorrisdotca.github.io/karakuri/docs/guides/getting-started.html">Getting started</a> · <a href="https://johnmorrisdotca.github.io/karakuri/api.html">API reference</a></p>

<table align="center">
<tr>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/hero-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/hero-desk-light.webp" alt="The demo on a desk, in English: the page header with the language chooser, the API reference link, five cloth patches and the Help switch, the choice of the eight games (Pin Rescue chosen) and the five levels (2 chosen), the line of rules, and Pin Rescue on green felt, level 2 of 5 with 2 of 3 pins left: a stone shaft with orange lava on a shelf, blue water running down onto a second shelf, and the smiling hero on it" width="600">
</picture>
<br><em>The demo on a desk: Pin Rescue, level 2, one pin pulled.</em>
<br><em>パソコンでのデモです。「ピンを抜け」のレベル2で、ピンを1本抜いたところです。</em>
</td>
<td align="center" valign="top">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/hero-phone-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/hero-phone-light.webp" alt="The demo on a phone, in Japanese: the heading and the choice of eight games in Japanese with チューブ仕分け chosen, the levels 1 to 5 with 3 chosen, the line of rules, and the start of Tube Sort, level 3" width="190">
</picture>
<br><em>On a phone, in Japanese, in the device's light or dark.</em>
<br><em>スマートフォンでは、日本語で、端末のライトまたはダーク設定に合わせて表示されます。</em>
</td>
</tr>
</table>

Karakuri is a set of hyper-casual puzzle games made to be dropped into a page, and the small physics four of them share. Each game
is a controller that holds one level, turns the pointer into the game's moves and draws on a canvas; a player puts it in
the page with one call or one tag, and the rules underneath are plain functions you can run anywhere.

Karakuri は、ページに組み込んで遊べるハイパーカジュアルなパズルゲーム集です。4つのゲームが共有する小さな物理エンジンも含まれます。各ゲームのコントローラーは1つのレベルを持ち、ポインター操作をゲームの手に変え、キャンバスに描画します。プレイヤーを使うと、関数を1回呼ぶかタグを1つ書くだけでページに置けます。ゲームの土台となるルールは、どこでも実行できる普通の関数です。

## In 30 seconds / 30秒で試す

```sh
npm install @johnmorrisdotca/karakuri
```

```ts no-run
import { mountKarakuri } from "@johnmorrisdotca/karakuri/play";

const board = mountKarakuri(document.getElementById("game")!, { game: "tube-sort", level: 2 });
board.status;   // "playing", then "won" or "lost"
```

And in a page, with nothing else to set up:

ページに置く場合は、これだけで動きます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/karakuri@0/dist/element-define.js"></script>
<karakuri-board game="tube-sort" level="2"></karakuri-board>
```

The rules need no page at all:

ルールはページなしでも使えます。

```ts
import { tubeSort } from "@johnmorrisdotca/karakuri";
import { TUBE_SORT_LEVELS } from "@johnmorrisdotca/karakuri/levels";

const { solution } = tubeSort.solveTubes(TUBE_SORT_LEVELS[1].tubes);   // a way to win level 2, found by search
```

## Who it is for / こんな方に

- **Game and puzzle sites** that want small games with the rules already right: levels everybody plays alike, a win and a loss that
  mean something, a finger-sized board, and the words in English, Japanese and French. A game can be shown with its own buttons (`ui: "board"`) and listened to through one event.
  **ゲームやパズルのサイト向けです。** ルールが整った小さなゲームをすぐに使えます。誰が遊んでもレベルの動作は同じで、クリアと失敗には意味があり、盤は指で操作しやすい大きさです。表示は英語、日本語、フランス語に対応しています。ゲーム専用のボタンを表示でき（`ui: "board"`）、1種類のイベントで状態を受け取れます。
- **Anyone who wants a small, deterministic 2D physics** in the browser or on a server: rigid bodies of circles and capsules, rope chains and a
  particle liquid that give the same frames everywhere, held by tests that compare whole simulations bit for bit between Node, Chromium and WebKit.
  **ブラウザーやサーバーで、再現できる小さな2D物理エンジンを使いたい方に。** 円やカプセル形の剛体、つながったロープ、粒子で表す液体は、どこでも同じフレームを再現します。シミュレーション全体がNode、Chromium、WebKit で1ビットずつ一致することをテストで確かめています。
- **Teachers and parents**: nothing is timed against you except where the game says, the words are plain, nothing worse than a splash ever happens, and a loss always offers another try.
  **先生や保護者の方に。** ゲームに明記されている場合を除き、時間に追われることはありません。言葉はやさしく、怖いことといえば水しぶきが上がるくらいです。失敗しても必ずやり直せます。

## Features / 特長

- **Eight games** (below), each with levels that step up, a clear win and loss and a Restart. Every level of every game is proved by the tests: the winning moves are played on the rules, and so is a way to lose.
  **8つのゲーム**（下記）にはそれぞれ、だんだん難しくなるレベルがあり、クリアと失敗がはっきりしていて、やり直せます。どのゲームもすべてのレベルで、クリアする手順と失敗する手順の両方をルールに沿って実行して、テストで確かめています。
- **A deterministic physics core**: a fixed time step, arithmetic and square roots only, so the same inputs give the same frames in every browser and on every server.
  **再現できる物理エンジン**は、時間を一定の刻み幅で進め、四則演算と平方根だけを使います。同じ入力なら、どのブラウザーやサーバーでも同じフレームになります。
- **By finger or mouse**, phone and desk. A game that only needs taps leaves the page its own scrolling; one that reads a drag stops it only on the board. Nothing on a board can be selected, dragged or double-tapped.
  **指やマウス**で、スマートフォンでもパソコンでも遊べます。タップだけのゲームではページをそのままスクロールできます。ドラッグするゲームでは、盤の上だけスクロールを止めます。盤の中身を選択したり、画面の要素としてドラッグしたり、ダブルタップしたりすることはできません。
- **Fast on a phone**: the physics games run at 60 frames a second on a Chromium phone slowed four times; no blur is drawn anywhere (a blurred shadow cost forty times as much in software rendering).
  **スマートフォンでも軽快に動きます。** Chromium が動くスマートフォンの処理速度を4分の1に落としても、物理を使うゲームは毎秒60フレームで動きます。ぼかしはどこにも描画しません。ソフトウェアで描画すると、ぼかした影には40倍の負荷がかかったためです。
- **Light and dark** that follow the page, a custom property for each colour, and the family's table cloths.
  ページに合わせた**ライトとダーク**の表示、色ごとのカスタムプロパティ、関連パッケージ共通のテーブルクロスを用意しています。
- **English, Japanese and French** words for every game, board and button, listed in [docs/strings-ja.md](./docs/strings-ja.md) and [docs/strings-fr.md](./docs/strings-fr.md).
  すべてのゲーム、盤、ボタンの文言が**英語、日本語、フランス語**でそろっています。[docs/strings-ja.md](./docs/strings-ja.md) と [docs/strings-fr.md](./docs/strings-fr.md) に一覧があります。
- **Zero dependencies**, for the package and for what it draws: every picture is drawn in code.
  **依存関係はありません。** パッケージにも描画にも外部の素材は不要で、すべての絵をコードで描きます。

### What's in it / 収録ゲームの画面

Each picture is the real game, drawn by the package on a canvas and taken from [the demo](https://johnmorrisdotca.github.io/karakuri/) with `pnpm screenshots:readme`, in light and dark. Every level is the same each run: the clock is held, and only the moves the script makes move time.

どの画像も、パッケージがキャンバスに描いた実際のゲーム画面です。[デモ](https://johnmorrisdotca.github.io/karakuri/)から `pnpm screenshots:readme` でライトとダークの両方を撮っています。時計を止め、スクリプトが操作したときだけ時間を進めるので、どのレベルも毎回同じ画面になります。

<table>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/save-the-character-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/save-the-character-desk-light.webp" alt="Save the Character, level 2, on a desk: a tall cream play area with a grey platform near the bottom, a smiling character standing on it, a green line of ink left at the foot, and a swarm of bees at the very top, with the buttons for the previous level, Restart and the next level under it" width="300">
</picture>
<br><em><strong>Save the Character.</strong> Draw one line to keep him safe from the bees and rocks for three seconds.</em>
<br><em><strong>キャラを守れ。</strong> 線を1本描いて、ハチや岩からキャラを3秒間守ります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/pin-rescue-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/pin-rescue-desk-light.webp" alt="Pin Rescue, level 2, on a desk after one pin is pulled: a stone-walled shaft with orange lava on a shelf at the top, blue water pouring down onto a second shelf, a smiling hero on it, a dashed green safe place with a star near the bottom, and lava in the floor" width="300">
</picture>
<br><em><strong>Pin Rescue.</strong> Pull the pins in the right order: the water sets the lava to stone.</em>
<br><em><strong>ピンを抜け。</strong> 正しい順番でピンを抜きます。水が溶岩を冷やして石にします。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/nuts-and-bolts-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/nuts-and-bolts-desk-light.webp" alt="Nuts and Bolts, level 2, on a desk: four coloured plates (purple, blue, green and red) pinned together with grey screws, and three empty round slots under the board for the screws taken out" width="300">
</picture>
<br><em><strong>Nuts and Bolts.</strong> Tap the screws to unscrew the plates; only so many can wait in the slots.</em>
<br><em><strong>ナットとボルト。</strong> ネジをタップして板を外します。外したネジを置けるスロットには限りがあります。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/stretch-grabber-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/stretch-grabber-desk-light.webp" alt="Stretch Grabber, level 2, on a desk: a green creature at the bottom left whose arm will stretch, grey round pegs, a grey bar, two red spiked blobs to keep away from, and a gold star at the top right to touch" width="300">
</picture>
<br><em><strong>Stretch Grabber.</strong> Lead the arm's tip round the pegs to the star, without touching a red blob.</em>
<br><em><strong>のびのびアーム。</strong> 赤い玉に触れないよう、杭をよけながらアームの先を星まで動かします。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/grid-escape-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/grid-escape-desk-light.webp" alt="Grid Escape, level 2, on a desk: a six by six board of sliding blocks in red, purple, pink, grey, blue, cyan, green and orange, a gold key block on the left and a green arrow marking the exit on the right" width="300">
</picture>
<br><em><strong>Grid Escape.</strong> Slide the blocks out of the way and take the key out by the exit, in as few moves as you can.</em>
<br><em><strong>ブロック脱出。</strong> 邪魔なブロックを滑らせて、できるだけ少ない手数でカギを出口から出します。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/rope-cut-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/rope-cut-desk-light.webp" alt="Rope Cut, level 2, on a desk: a gold lantern hanging by two brown ropes from the ceiling, a green target basket at the bottom right, and a row of red spikes along the floor" width="300">
</picture>
<br><em><strong>Rope Cut.</strong> Swipe across the ropes so that the lantern falls into the basket and not onto the spikes.</em>
<br><em><strong>ロープをきれ。</strong> ロープを横切るようにスワイプして、ランタンをトゲに落とさず、かごに入れます。</em>
</td>
</tr>
<tr>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/tube-sort-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/tube-sort-desk-light.webp" alt="Tube Sort, level 3, on a desk: five tubes of coloured blocks, each colour with its own small shape, and one empty tube, with the first tube chosen and lifted" width="300">
</picture>
<br><em><strong>Tube Sort.</strong> Tap a tube, then another, to pour the top colour until every tube is one colour.</em>
<br><em><strong>チューブ仕分け。</strong> チューブを1本ずつタップして一番上の色を注ぎ、すべてのチューブを1色ずつにそろえます。</em>
</td>
<td align="center" valign="top" width="50%">
<picture>
<source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/choice-story-desk-dark.webp">
<img src="https://raw.githubusercontent.com/johnmorrisdotca/karakuri/main/docs/images/choice-story-desk-light.webp" alt="Choice Story, level 1, on a desk: a cartoon scene titled A Rainy Walk of a boy standing in the rain under a grey cloud, three progress dots, and two tools to choose from, an umbrella and sunglasses" width="300">
</picture>
<br><em><strong>Choice Story.</strong> Choose the tool the scene needs; a wrong one fails the stage, and you try again.</em>
<br><em><strong>えらんでストーリー。</strong> 場面に合った道具を選びます。道具を間違えるとその場面は失敗になり、やり直します。</em>
</td>
</tr>
</table>

## The games / ゲーム一覧

| Id / ID | Name / ゲーム名 | You / 操作 | Levels / レベル数 | Win / クリア | Lose / 失敗 |
| --- | --- | --- | --- | --- | --- |
| `save-the-character` | Save the Character (キャラを守れ) | draw one line<br>線を1本描きます | 5 | keep him safe for three seconds<br>キャラを3秒間守ります | a bee or a rock touches him, or he falls<br>ハチや岩がキャラに触れるか、キャラが落ちます |
| `pin-rescue` | Pin Rescue (ピンを抜け) | tap pins<br>ピンをタップします | 5 | the hero (or the gold) is at rest in the safe place<br>ヒーロー（または金）が安全な場所で止まります | lava or spikes touch the hero<br>溶岩やトゲがヒーローに触れます |
| `nuts-and-bolts` | Nuts and Bolts (ナットとボルト) | tap screws<br>ネジをタップします | 5 | every plate has fallen<br>すべての板が落ちます | the holding slots fill with plates left<br>板が残ったままスロットが埋まります |
| `stretch-grabber` | Stretch Grabber (のびのびアーム) | lead the arm's tip<br>アームの先を動かします | 5 | the tip touches the star<br>アームの先が星に触れます | any part of the arm touches a red blob or a laser<br>アームのどこかが赤い玉やレーザーに触れます |
| `grid-escape` | Grid Escape (ブロック脱出) | slide blocks<br>ブロックを滑らせます | 5 | the key block leaves by the exit<br>カギのブロックが出口から出ます | the moves allowed run out<br>使える手数を使い切ります |
| `rope-cut` | Rope Cut (ロープをきれ) | swipe across ropes<br>ロープを横切るようにスワイプします | 5 | the lantern reaches the target or the button<br>ランタンがターゲットかボタンに届きます | it falls into the pit<br>ランタンが穴に落ちます |
| `tube-sort` | Tube Sort (チューブ仕分け) | tap two tubes<br>チューブを2本タップします | 5 | every filled tube is one colour<br>中身のあるチューブがすべて1色ずつになります | no pour that does anything is left<br>中身を動かせる注ぎ方がなくなります |
| `choice-story` | Choice Story (えらんでストーリー) | tap a tool<br>道具をタップします | 4 | the third stage is done<br>3つ目の場面を終えます | a wrong tool fails the stage (try it again)<br>道具を間違えるとその場面は失敗になります（やり直します） |

Each game's rules, levels and tests are written up in [docs/](./docs): [Save the Character](./docs/save-the-character.md), [Pin Rescue](./docs/pin-rescue.md), [Nuts and Bolts](./docs/nuts-and-bolts.md),
[Stretch Grabber](./docs/stretch-grabber.md), [Grid Escape](./docs/grid-escape.md), [Rope Cut](./docs/rope-cut.md), [Tube Sort](./docs/tube-sort.md), [Choice Story](./docs/choice-story.md) and
[the physics](./docs/physics.md).

各ゲームのルール、レベル、テストは [docs/](./docs) にまとめています。[キャラを守れ](./docs/save-the-character.md)、[ピンを抜け](./docs/pin-rescue.md)、[ナットとボルト](./docs/nuts-and-bolts.md)、[のびのびアーム](./docs/stretch-grabber.md)、[ブロック脱出](./docs/grid-escape.md)、[ロープをきれ](./docs/rope-cut.md)、[チューブ仕分け](./docs/tube-sort.md)、[えらんでストーリー](./docs/choice-story.md)、[物理エンジン](./docs/physics.md)をご覧ください。

## Use it in your project / プロジェクトで使う

### Install under another name / 別の名前でインストールする

```sh
npm install puzzle-games@npm:@johnmorrisdotca/karakuri
```

```ts no-check
import { tubeSort } from "puzzle-games";
console.log(tubeSort.topOf([1,1]));
```

### Install / インストール

```sh
npm install @johnmorrisdotca/karakuri
pnpm add @johnmorrisdotca/karakuri
yarn add @johnmorrisdotca/karakuri
```

It is ES modules only, with its types included, and needs Node 22 or later outside a browser. A page with no bundler loads the tag from a CDN (`@0` is the major version).

ES モジュール専用で、型定義を同梱しています。ブラウザー以外では Node 22 以降が必要です。バンドラーを使わないページでは、タグを CDN から読み込みます（`@0` はメジャーバージョンです）。

### In a framework / フレームワークで使う

The tag `<karakuri-board>` is a native custom element, so every framework can carry it; it needs its module imported once, in code that runs in the browser. Its status event is `karakuri-status`, with `{ game, level, status, result, text, info }` in `detail`.

`<karakuri-board>` タグはブラウザー標準のカスタム要素なので、どのフレームワークでも使えます。ブラウザーで動くコードでモジュールを一度インポートしてください。状態を知らせるイベントは `karakuri-status` で、`detail` に `{ game, level, status, result, text, info }` が入ります。

#### React

```jsx
import { useEffect, useRef } from "react";
import "@johnmorrisdotca/karakuri/element/define";

export function Level({ game, level, onResult }) {
  const board = useRef(null);
  useEffect(() => {
    const listen = (event) => event.detail.status !== "playing" && onResult(event.detail);
    board.current?.addEventListener("karakuri-status", listen);
    return () => board.current?.removeEventListener("karakuri-status", listen);
  }, [onResult]);
  return <karakuri-board ref={board} game={game} level={level} />;
}
```

#### Vue

Vue needs to be told that `karakuri-board` is a custom element, a compiler option.

Vue では、`karakuri-board` がカスタム要素だとコンパイラーの設定で指定します。

```vue
<script setup>
import "@johnmorrisdotca/karakuri/element/define";
defineProps({ game: String, level: Number });
const result = (event) => console.log(event.detail.status);
</script>

<template>
  <karakuri-board :game="game" :level="level" @karakuri-status="result"></karakuri-board>
</template>
```

```js no-check
// vite.config.js
import vue from "@vitejs/plugin-vue";

export default { plugins: [vue({ template: { compilerOptions: { isCustomElement: (tag) => tag === "karakuri-board" } } })] };
```

#### Svelte

```svelte
<script>
  import "@johnmorrisdotca/karakuri/element/define";
  export let game = "tube-sort";
  export let level = 1;
  let status = "playing";
</script>

<karakuri-board {game} {level} on:karakuri-status={(event) => (status = event.detail.status)}></karakuri-board>
<p>{status}</p>
```

## Examples / 使用例

Each example is a whole recipe: copy it and it works. The ones in TypeScript are run in CI against the built package (`pnpm test:readme`), so none of them is a guess, and the output shown is what they print.

どの例もそのままコピーして動かせます。TypeScript の例は、ビルドしたパッケージを使って CI で実行しています（`pnpm test:readme`）。表示している出力は、実際にその例を実行した結果です。

### A level on a page with no script of your own / スクリプトを書かずにレベルをページに置く

Save this as a file and open it: two levels, side by side in the page, each a canvas that is played by finger or mouse. The tag registers itself when its module is imported, and `@0` is the major version.

ファイルに保存して開くと、2つのレベルがページに並びます。それぞれキャンバスに表示され、指やマウスで遊べます。モジュールをインポートするとタグが自動で登録されます。`@0` はメジャーバージョンです。

```html
<!doctype html>
<meta charset="utf-8">
<title>Karakuri</title>
<script type="module" src="https://cdn.jsdelivr.net/npm/@johnmorrisdotca/karakuri@0/dist/element-define.js"></script>
<karakuri-board game="pin-rescue" level="2"></karakuri-board>
<karakuri-board game="tube-sort" level="3" lang="ja" ui="board"></karakuri-board>
<script>
  document.addEventListener("karakuri-status", (event) => {
    if (event.detail.status !== "playing") console.log(event.detail.game, event.detail.level, event.detail.status, event.detail.text);
  });
</script>
```

### A board you steer from a script / スクリプトから盤を操作する

`mountKarakuri` puts a game in any element and hands back a handle. With `clock: "manual"` nothing moves until you `advance`, which is how the pictures in this README are taken, and how a test plays a level.

`mountKarakuri` は任意の要素にゲームを置き、操作用のハンドルを返します。`clock: "manual"` にすると、`advance` を呼ぶまで何も動きません。この README の画像の撮影や、テストでレベルをプレイするときも、この方法を使っています。

```ts no-run
import { mountKarakuri } from "@johnmorrisdotca/karakuri/play";

const board = mountKarakuri(document.querySelector<HTMLElement>("#game")!, {
  game: "rope-cut",
  level: 3,
  lang: "en",
  ui: "board",                                    // the canvas alone: the page draws its own buttons
  onStatus: ({ status, text }) => console.log(status, text),   // "playing", then "won" or "lost", in words
});
document.querySelector("#again")!.addEventListener("click", () => board.restart());
document.querySelector("#next")!.addEventListener("click", () => board.setLevel(4));
```

### Solve Tube Sort by search / チューブ仕分けを探索で解く

Every rule is a pure function, so a level can be solved without a page. `solveTubes` searches for a way to win and gives its pours; `pourTubes` plays them.

ルールはすべて純粋関数なので、ページなしでもレベルを解けます。`solveTubes` はクリアまでの注ぎ方を探索して返し、`pourTubes` はその手順を実行します。

```ts
import { tubeSort } from "@johnmorrisdotca/karakuri";
import { TUBE_SORT_LEVELS } from "@johnmorrisdotca/karakuri/levels";

const start = TUBE_SORT_LEVELS[1]!.tubes;                       // level 2: colours as numbers, a tube bottom to top
const { solution } = tubeSort.solveTubes(start);
console.log(solution!.pours.length, "pours, found after looking at", solution!.nodes, "positions");

let tubes = start;
for (const [from, to] of solution!.pours) tubes = tubeSort.pourTubes(tubes, from, to);
console.log(tubeSort.isSolved(tubes), tubes);
```

```text
12 pours, found after looking at 13 positions
true [ [ 2, 2, 2 ], [ 1, 1, 1, 1 ], [ 0, 0, 0, 0 ], [ 2 ], [ 3, 3, 3, 3 ] ]
```

### The physics core on its own / 物理エンジンだけを使う

The four physics games share one small world of circles and capsules, rope chains and a particle liquid. It uses only `+ - * /` and `Math.sqrt`, on a fixed step of 1/60 s, so two runs give the same numbers exactly, in Node and in every browser.

物理を使う4つのゲームは、円やカプセル形の物体、つながったロープ、粒子で表す液体からなる小さな世界を共有します。使う計算は `+ - * /` と `Math.sqrt` だけで、時間は1/60秒ずつ進みます。Node でも、どのブラウザーでも、2回実行すればまったく同じ数値が得られます。

```ts
import { STEP, addBody, createBody, createWorld, stepWorld, worldNumbers } from "@johnmorrisdotca/karakuri/physics";

function drop() {
  const world = createWorld();
  addBody(world, createBody({ id: "ball", type: "dynamic", shapes: [{ kind: "circle", x: 0, y: 0, r: 10 }] }));
  for (let step = 0; step < 120; step += 1) stepWorld(world);       // two seconds
  return worldNumbers(world);
}
const a = drop();
const b = drop();
console.log(a.length, "numbers; the same both times:", JSON.stringify(a) === JSON.stringify(b), "; step", STEP);
```

```text
7 numbers; the same both times: true ; step 0.016666666666666666
```

### A look of your own / 見た目を変える

```css
.karakuri {
  --kk-board: #eef3f8;
  --kk-accent: #6a4fb3;
  --kk-water: #2a74c9;
}
```

## API

The [documentation](https://johnmorrisdotca.github.io/karakuri/docs/) provides paired guides, local search and checked examples. The [API index](https://johnmorrisdotca.github.io/karakuri/api.html) retains export anchors.

[ドキュメント](https://johnmorrisdotca.github.io/karakuri/docs/)には、英語と日本語のガイド、サイト内検索、動作確認済みの例がそろっています。[API 一覧](https://johnmorrisdotca.github.io/karakuri/api.html)では、各エクスポートのアンカーが引き続き使えます。

Every export of every entry point is in the [API reference](https://johnmorrisdotca.github.io/karakuri/api.html), made from the source when the demo is built.

すべてのエントリーポイントのエクスポートは、[API リファレンス](https://johnmorrisdotca.github.io/karakuri/api.html)に載っています。デモをビルドするときにソースから作られます。

### Entry points / エントリーポイント

| Import / インポート | What it holds / 内容 |
| --- | --- |
| `@johnmorrisdotca/karakuri` | The rules of every game, in a namespace each (`gridEscape`, `tubeSort`, `nutsAndBolts`, `pinRescue`, `ropeCut`, `stretchGrabber`, `saveTheCharacter`, `choiceStory`), and the words<br>ゲームごとに名前空間にまとめたルール（`gridEscape`、`tubeSort`、`nutsAndBolts`、`pinRescue`、`ropeCut`、`stretchGrabber`、`saveTheCharacter`、`choiceStory`）と文言です。 |
| `@johnmorrisdotca/karakuri/levels` | The level lists of every game<br>各ゲームのレベル一覧です。 |
| `@johnmorrisdotca/karakuri/physics` | The deterministic physics core on its own: bodies, ropes, liquid<br>再現できる物理エンジンだけを使えます。物体、ロープ、液体を扱います。 |
| `@johnmorrisdotca/karakuri/play` | `mountKarakuri`, `createController`, the games' list, the theme and the style<br>`mountKarakuri`、`createController`、ゲーム一覧、テーマ、スタイルです。 |
| `@johnmorrisdotca/karakuri/element` | The `<karakuri-board>` class alone<br>`<karakuri-board>` のクラスだけを提供します。 |
| `@johnmorrisdotca/karakuri/element/define` | Defines `<karakuri-board>` by being imported<br>インポートすると `<karakuri-board>` を定義します。 |

## Guides / ガイド

| Guide / ガイド | Covers / 内容 |
| --- | --- |
| [Getting started](docs/guides/getting-started.md) · [日本語](docs/guides/ja/getting-started.md) | Try the rule functions and play without a page.<br>ルールの関数を試し、ページなしで遊びます。 |
| [Logic puzzles](docs/guides/logic-puzzles.md) · [日本語](docs/guides/ja/logic-puzzles.md) | Play blocks, tubes and screws.<br>ブロック、チューブ、ネジのパズルを扱います。 |
| [Pins and ropes](docs/guides/pins-and-ropes.md) · [日本語](docs/guides/ja/pins-and-ropes.md) | Run pin and rope puzzles one step at a time.<br>ピンとロープのパズルを1ステップずつ進めます。 |
| [Draw and grab](docs/guides/draw-and-grab.md) · [日本語](docs/guides/ja/draw-and-grab.md) | Draw a shield or stretch an arm.<br>盾を描くか、アームを伸ばします。 |
| [Choice Story](docs/guides/choice-story.md) · [日本語](docs/guides/ja/choice-story.md) | Choose tools and retry stages.<br>道具を選び、場面をやり直します。 |
| [Bounded search](docs/guides/bounded-search.md) · [日本語](docs/guides/ja/bounded-search.md) | Read solver limits and results.<br>探索の上限と結果を読み解きます。 |
| [Physics core](docs/guides/physics-core.md) · [日本語](docs/guides/ja/physics-core.md) | Step a world with repeatable results.<br>結果を再現できる物理の世界を進めます。 |
| [Mount and embed](docs/guides/mount-and-embed.md) · [日本語](docs/guides/ja/mount-and-embed.md) | Mount a board and clean it up.<br>盤を表示し、使い終わったら片づけます。 |
| [Puzzle recipes / パズルの実践例](docs/guides/puzzle-recipes.md) | Find games, solve levels and replay moves.<br>ゲームを探し、レベルを解いて、手順を再現します。 |
| [Embedding and accessibility / 埋め込みとアクセシビリティ](docs/guides/embed-and-accessibility.md) | Configure the player, tag and controls.<br>プレイヤー、タグ、操作方法を設定します。 |
| [Troubleshooting](docs/guides/troubleshooting.md) · [日本語](docs/guides/ja/troubleshooting.md) | Check indexing, search limits and controller setup.<br>番号の数え方、探索の上限、コントローラーの設定を確認します。 |
| [Upgrading](docs/guides/upgrading.md) · [日本語](docs/guides/ja/upgrading.md) | Upgrade within 0.x.<br>0.x の範囲で更新します。 |
| [Architecture](docs/guides/architecture.md) · [日本語](docs/guides/ja/architecture.md) | Read about rules, physics and the source tree.<br>ルール、物理エンジン、ソースツリーを確認できます。 |

## Theming / テーマ

The colours are custom properties on `.karakuri`, so a page changes any of them with one line of CSS. They follow `prefers-color-scheme`, and `data-theme` on the root forces either.

色は `.karakuri` のカスタムプロパティなので、ページ側で CSS を1行書けば、どの色も変えられます。通常は `prefers-color-scheme` に従い、ルート要素の `data-theme` でライトかダークに固定できます。

| Property / プロパティ | Means / 用途 | Light / ライト | Dark / ダーク |
| --- | --- | --- | --- |
| `--kk-board` | the floor of the play area<br>プレイエリアの床 | `#f6f1e6` | `#263029` |
| `--kk-deep` | grooves, shadows and the frame<br>溝、影、枠 | `#e4dcc9` | `#1a211c` |
| `--kk-ink` | outlines and text<br>輪郭と文字 | `#2b2a28` | `#f1ecdf` |
| `--kk-muted` | quiet marks<br>目立たせない目印 | `#6f695a` | `#9aa393` |
| `--kk-accent` | the line you draw, the arm, and buttons<br>描いた線、アーム、ボタン | `#2f6f55` | `#6fcf97` |
| `--kk-good` | what is safe<br>安全なもの | `#2f8f5b` | `#6fcf97` |
| `--kk-bad` | what is dangerous<br>危険なもの | `#c2453a` | `#ef7a6e` |
| `--kk-gold` | gold, keys and targets<br>金、カギ、ターゲット | `#e0a82e` | `#f0be4a` |
| `--kk-water` | water<br>水 | `#3b8fd9` | `#5aa9ee` |
| `--kk-lava` | lava<br>溶岩 | `#e8561f` | `#f27a45` |
| `--kk-stone` | stone<br>石 | `#8d8a82` | `#a7a399` |
| `--kk-paper` | light colour on top of the others<br>ほかの色に重ねる明るい色 | `#fffdf7` | `#fffdf7` |

## Limits / 上限と制約

| What / 項目 | Limit / 上限と制約 |
| --- | --- |
| Time step<br>時間の刻み幅 | 1/60 s, in two sub-steps in the rigid-body world<br>1/60秒です。剛体を扱う世界では、1回の刻みをさらに2回に分けます。 |
| Numbers used by the simulation<br>シミュレーションの計算 | only `+ - * /` and `Math.sqrt`: no `sin`, `cos`, `atan2`, `hypot` or `pow`<br>`+ - * /` と `Math.sqrt` だけを使います。`sin`、`cos`、`atan2`、`hypot`、`pow` は使いません。 |
| Levels<br>レベル数 | 5 for each game but Choice Story, which has 4 stories of 3 stages: 39 in all<br>各ゲームに5レベルあり、えらんでストーリーは3つの場面からなる物語が4つです。全部で39レベルです。 |
| Pin Rescue | liquid up to a few hundred particles of 4 units; pins pull in 12 steps<br>液体は大きさ4単位の粒子を数百個まで扱えます。ピンは12ステップで抜けます。 |
| Nuts and Bolts | the search takes up to 24 screws<br>探索で扱えるネジは24本までです。 |
| Grid Escape | a 6 by 6 board; a position is a base-6 number, so up to 14 blocks<br>盤は6×6です。配置を6進数で表すため、ブロックは14個までです。 |
| Save the Character | one line, of up to the level's ink; a line shorter than 28 units is thrown away<br>描ける線は1本で、レベルごとに決まったインクの量までです。28単位より短い線は捨てられます。 |
| Stretch Grabber | the tip moves 2.5 units at a time, so a thin wall cannot be jumped<br>アームの先は一度に2.5単位ずつ動くので、薄い壁を飛び越えることはできません。 |

## Accessibility / アクセシビリティ

The board supports pointer and keyboard play and announces results. The [accessibility guide](docs/guides/embed-and-accessibility.md#accessibility--アクセシビリティ) explains the controls, screen reader messages, colour and motion.

盤はポインターとキーボードで操作でき、結果は読み上げられます。操作方法、スクリーンリーダーの読み上げ、色と動きについては、[アクセシビリティのガイド](docs/guides/embed-and-accessibility.md#accessibility--アクセシビリティ)をご覧ください。

## Browser support / 対応ブラウザー

Any browser with pointer events and a canvas: current Chrome, Edge, Firefox and Safari, on a phone or a desk. The demo's tests run in Chromium and WebKit, on your machine and in the Linux image CI uses,
with a finger (Chromium's touch events) and with the mouse.

ポインターイベントとキャンバスに対応するブラウザーで使えます。スマートフォンでもパソコンでも、現行の Chrome、Edge、Firefox、Safari が対応します。デモはお使いのマシンと CI の Linux イメージの双方で Chromium と WebKit を使ってテストしています。指での操作（Chromium のタッチイベント）とマウス操作を確かめています。

## Languages / 言語

The words are English, Japanese and French (chosen by `lang`, or any `ja-*` or `fr-*` page): the games' names and rules, the buttons, every line a game says as it goes, the tools and stories of Choice Story, and what is drawn on the canvas. The demo page switches between English and Japanese; its builder and embed page also offer French. The Japanese and French have not yet been read by a native reader: corrections are welcome as a *Fix a translation* issue.

ゲームの名前とルール、ボタン、プレイ中のすべての文言、えらんでストーリーの道具や物語、キャンバスに描かれる内容は、英語、日本語、フランス語で表示できます。`lang` で選ぶか、ページに設定した `ja-*` や `fr-*` が使われます。デモページは英語と日本語を切り替えられ、ビルダーと埋め込みページではフランス語も選べます。日本語とフランス語はまだ、それぞれを母語とする人による確認を受けていません。気づいた点は *Fix a translation* の issue でお知らせください。

## Roadmap / 今後の予定

Sound, more levels for each game and more sharing tools are next. Nothing here is promised for a date.

今後は、音、各ゲームのレベル追加、共有機能の追加を予定しています。時期は決まっていません。

## Architecture / 仕組み

The native rule namespaces, physics, controllers and player are explained in the [architecture guide](docs/guides/architecture.md), which preserves the complete original source tree.

[設計ガイド](docs/guides/architecture.md)では、ルールの名前空間、物理エンジン、コントローラー、プレイヤーを説明しています。ソースツリー全体も載せています。

<a name="the-name"></a>

## The name / 名前の由来

Karakuri (からくり) is Japanese for a clever mechanism: the trick of a puzzle box, the hidden gears of a wind-up toy. The games are small mechanisms, and so is the physics under them.

Karakuri（からくり）は、秘密箱の仕掛けや、ぜんまい仕掛けのおもちゃの中に隠れた歯車のように、工夫を凝らした仕組みを表す日本語です。ゲームも、その下で働く物理エンジンも、小さな仕掛けです。

## Where it comes from, and where it is used / ゲームの由来と利用例

These are the kind of small games that fill phones: draw a line, pull a pin, sort some colours, slide blocks out of the way. Their rules are common property and every one here is written in our own words; every picture is drawn in code and every word is the package's own.
The names are plain on purpose, and the games are not copies of any one product: Rope Cut, for one, is a game of its own with a lantern, hooks and a pit.

線を描く、ピンを抜く、色を仕分ける、ブロックを滑らせて道をあける。どれもスマートフォンでよく見かける小さなゲームです。ルールは誰でも使えるもので、ここではどれも独自の言葉で書いています。絵はすべてコードで描き、文言もすべてこのパッケージ独自のものです。ゲーム名はあえて簡素にしています。どのゲームも特定の製品を写したものではありません。たとえば「ロープをきれ」は、ランタンとフックと穴が出てくる独自のゲームです。

### Used by / 利用例

Using Karakuri in something? Open an *Add my project* issue and we will add you.

Karakuri を使ったものがあれば、*Add my project* の issue を開いてください。この一覧に追加します。

### The family / 関連パッケージ

<!-- family:start (made by kazoku-family-readme from @johnmorrisdotca/kazoku-ui/family-template; change that, not this) -->
Karakuri is one of a family of small packages, all made for the same site. [See them all](https://johnmorrisdotca.github.io/).
Each is at [github.com/johnmorrisdotca](https://github.com/johnmorrisdotca) or [github.com/spxis](https://github.com/spxis). Each is MIT unless it says otherwise.

Karakuri は、同じサイトのために作られた小さなパッケージのファミリーの一つです。すべてのパッケージは[一覧ページ](https://johnmorrisdotca.github.io/)で見られます。どのパッケージも上の2つのアカウントのどちらかにあります。特に書かれていなければ、ライセンスは MIT です。

**Games / ゲーム**

- [Domino](https://github.com/johnmorrisdotca/domino) (ドミノ), [demo](https://johnmorrisdotca.github.io/domino/): dominoes and Mexican Train.
  ドミノとメキシカントレイン。
- [Gunjin](https://github.com/johnmorrisdotca/gunjin) (軍人), [demo](https://johnmorrisdotca.github.io/gunjin/): hidden-rank strategy games.
  駒の階級を隠して遊ぶ戦略ゲーム。
- [Hitotsu](https://github.com/johnmorrisdotca/hitotsu) (一つ), [demo](https://johnmorrisdotca.github.io/hitotsu/): a coloured-card shedding game.
  色つきのカードを出し切るゲーム。
- [Houseki](https://github.com/johnmorrisdotca/houseki) (宝石), [demo](https://johnmorrisdotca.github.io/houseki/): gem matching puzzles.
  宝石をそろえるパズル。
- [Jarajara](https://github.com/johnmorrisdotca/jarajara) (ジャラジャラ), [demo](https://johnmorrisdotca.github.io/jarajara/): mahjong tiles as SVG.
  SVG の麻雀牌。
- [Jirai](https://github.com/johnmorrisdotca/jirai) (地雷), [demo](https://johnmorrisdotca.github.io/jirai/): minesweeper with no guessing.
  当てずっぽうに頼らず解けるマインスイーパー。
- [Karakuri](https://github.com/johnmorrisdotca/karakuri) (からくり), [demo](https://johnmorrisdotca.github.io/karakuri/): eight hyper-casual puzzles.
  手軽に遊べる8種類のパズル。
- [Kazu](https://github.com/johnmorrisdotca/kazu) (数), [demo](https://johnmorrisdotca.github.io/kazu/): Sudoku and other number puzzles.
  ナンプレなどの数字パズル。
- [Korokoro](https://github.com/johnmorrisdotca/korokoro) (コロコロ), [demo](https://johnmorrisdotca.github.io/korokoro/): dice and their odds.
  ダイスと出目の確率。
- [Kumimoji](https://github.com/johnmorrisdotca/kumimoji) (組み文字), [demo](https://johnmorrisdotca.github.io/kumimoji/): a fast crossword tile game.
  文字タイルをクロスワードのように並べて速さを競うゲーム。
- [Kyuubu](https://github.com/johnmorrisdotca/kyuubu) (キューブ), [demo](https://johnmorrisdotca.github.io/kyuubu/): a cube puzzle, 2×2 to 7×7.
  回して遊ぶキューブパズル（2×2〜7×7）。
- [Meikyuu](https://github.com/johnmorrisdotca/meikyuu) (迷宮), [demo](https://johnmorrisdotca.github.io/meikyuu/): mazes on grids of many shapes.
  さまざまな形のマスで作る迷路。
- [Narabe](https://github.com/johnmorrisdotca/narabe) (並べ), [demo](https://johnmorrisdotca.github.io/narabe/): abstract board games on one engine.
  一つのエンジンで動くアブストラクトゲーム。
- [Sugoroku](https://github.com/johnmorrisdotca/sugoroku) (双六), [demo](https://johnmorrisdotca.github.io/sugoroku/): backgammon and its variants.
  バックギャモンとその派生ルール。
- [Suido](https://github.com/johnmorrisdotca/suido) (水道), [demo](https://johnmorrisdotca.github.io/suido/): a pipe puzzle.
  パイプをつなぐパズル。
- [Tenka](https://github.com/johnmorrisdotca/tenka) (天下), [demo](https://johnmorrisdotca.github.io/tenka/): a conquest game on a real map.
  実際の地図で遊ぶ征服ゲーム。
- [Tobiishi](https://github.com/johnmorrisdotca/tobiishi) (飛び石), [demo](https://johnmorrisdotca.github.io/tobiishi/): peg solitaire.
  ペグ・ソリティア。
- [Toranpu](https://github.com/johnmorrisdotca/toranpu) (トランプ), [demo](https://johnmorrisdotca.github.io/toranpu/): playing cards and solitaire.
  トランプとソリティア。
- [Tsunagi](https://github.com/johnmorrisdotca/tsunagi) (繋ぎ), [demo](https://johnmorrisdotca.github.io/tsunagi/): a connect-the-pairs puzzle.
  線をつなぐ論理パズル。

**Drawings / 図とイラスト**

- [Chizu](https://github.com/johnmorrisdotca/chizu) (地図), [demo](https://johnmorrisdotca.github.io/chizu/): maps of the world and its regions.
  世界と各地域の地図。
- [Dougu Sports](https://github.com/johnmorrisdotca/dougu-sports) (道具), [demo](https://johnmorrisdotca.github.io/dougu-sports/): sports emblems and gear as SVG.
  SVG のスポーツのエンブレムと用具。
- [Fuda Cards](https://github.com/johnmorrisdotca/fuda-cards) (札), [demo](https://johnmorrisdotca.github.io/fuda-cards/): frames for collectible cards.
  コレクション用のカード枠。
- [Hako Devices](https://github.com/johnmorrisdotca/hako-devices) (箱), [demo](https://johnmorrisdotca.github.io/hako-devices/): computer, phone and console drawings.
  コンピューター、携帯電話、ゲーム機の図。
- [Hata](https://github.com/johnmorrisdotca/hata) (旗), [demo](https://johnmorrisdotca.github.io/hata/): flags as SVG.
  SVG の旗。
- [Kamon Crests](https://github.com/johnmorrisdotca/kamon-crests) (家紋), [demo](https://johnmorrisdotca.github.io/kamon-crests/): Japanese family crests as SVG.
  日本の家紋を SVG で。
- [Koyomi Calendars](https://github.com/johnmorrisdotca/koyomi-calendars) (暦), [demo](https://johnmorrisdotca.github.io/koyomi-calendars/): calendar icons and calendars as SVG.
  SVG のカレンダーアイコンと月間カレンダー。
- [Kyogijo Stadiums](https://github.com/johnmorrisdotca/kyogijo-stadiums) (競技場), [demo](https://johnmorrisdotca.github.io/kyogijo-stadiums/): sports venues drawn to scale.
  縮尺どおりに描いた競技場。
- [Senshu Jerseys](https://github.com/johnmorrisdotca/senshu-jerseys) (選手), [demo](https://johnmorrisdotca.github.io/senshu-jerseys/): sports jerseys and kits as SVG.
  SVG のスポーツ用ジャージとユニフォーム。
- [Taisen Brackets](https://github.com/johnmorrisdotca/taisen-brackets) (対戦), [demo](https://johnmorrisdotca.github.io/taisen-brackets/): tournament brackets as SVG.
  SVG のトーナメント表。

**Look-ups / 辞典・データ**

- [Bushu](https://github.com/johnmorrisdotca/bushu) (部首), [demo](https://johnmorrisdotca.github.io/bushu/): find a kanji by its parts.
  漢字を部品から探す。
- [Darekana](https://github.com/johnmorrisdotca/darekana) (誰かな), [demo](https://johnmorrisdotca.github.io/darekana/): Japanese family names looked up.
  日本の名字を調べる。
- [Jisho](https://github.com/johnmorrisdotca/jisho) (辞書), [demo](https://johnmorrisdotca.github.io/jisho/): Japanese words and kanji.
  日本語の単語と漢字。
- [Kinshu](https://github.com/johnmorrisdotca/kinshu) (金種), [demo](https://johnmorrisdotca.github.io/kinshu/): currencies, cash and exchange rates.
  通貨、現金、為替レート。
- [Kotoba](https://github.com/johnmorrisdotca/kotoba) (言葉), [demo](https://johnmorrisdotca.github.io/kotoba/): word lists and word-game rules.
  単語リストとことば遊びのルール。
- [Kuni](https://github.com/johnmorrisdotca/kuni) (国), [demo](https://johnmorrisdotca.github.io/kuni/): countries and their regions.
  世界の国と行政区画。
- [Meigen Sports](https://github.com/johnmorrisdotca/meigen-sports) (名言), [demo](https://johnmorrisdotca.github.io/meigen-sports/): sports quotations and history.
  スポーツの名言と歴史。
- [Nanori](https://github.com/johnmorrisdotca/nanori) (名乗り), [demo](https://johnmorrisdotca.github.io/nanori/): Japanese names for test data.
  テストデータ用の日本人の名前。

**Text tools / テキストツール**

- [Address Plus](https://github.com/johnmorrisdotca/address-plus) (アドレスプラス), [demo](https://johnmorrisdotca.github.io/address-plus/): address parsing and formatting.
  住所の解析と整形。
- [Dokokana](https://github.com/johnmorrisdotca/dokokana) (どこかな), [demo](https://johnmorrisdotca.github.io/dokokana/): Japanese name search.
  日本人の名前の検索。
- [Hikidashi](https://github.com/johnmorrisdotca/hikidashi) (引き出し), [demo](https://johnmorrisdotca.github.io/hikidashi/): tools for Japanese text.
  日本語の文章に使える小さなツール。
- [Kirimoji](https://github.com/johnmorrisdotca/kirimoji) (切り文字), [demo](https://johnmorrisdotca.github.io/kirimoji/): a Japanese word splitter, with readings.
  日本語の文章の分かち書きと読み。
- [Korasiku](https://github.com/johnmorrisdotca/korasiku) (コラシック), [demo](https://johnmorrisdotca.github.io/korasiku/): many terms found in a text at once.
  文章の中の多くの語をまとめて検索。
- [Ludishtein](https://github.com/johnmorrisdotca/ludishtein) (ルーディシュタイン), [demo](https://johnmorrisdotca.github.io/ludishtein/): the closest word in a list.
  いちばん近い単語の検索。

**Developer tools / 開発ツール**

- [REST in Pieces](https://github.com/spxis/rest-in-pieces) (レスト・イン・ピーシーズ), [demo](https://spxis.github.io/rest-in-pieces/): seeded test data and REST APIs.
  シード値で再現できるテストデータと REST API。
- [SumiLabu Client](https://github.com/johnmorrisdotca/sumilabu-client) (スミラブ・クライアント), [demo](https://johnmorrisdotca.github.io/sumilabu-client/): a ticket and telemetry client.
  チケットとテレメトリーのクライアント。
- [Tane](https://github.com/johnmorrisdotca/tane) (種), [demo](https://johnmorrisdotca.github.io/tane/): seeded random numbers.
  シード値で再現できる乱数。

**Fonts / フォント**

- [Asanova](https://github.com/johnmorrisdotca/asanova) (アサノヴァ), [demo](https://johnmorrisdotca.github.io/asanova/): a single-case Latin and kana display font.
  欧文大文字とかなの見出し用書体。
- [Dotastra](https://github.com/johnmorrisdotca/dotastra) (ドタストラ), [demo](https://johnmorrisdotca.github.io/dotastra/): an alphabet of bars and dots.
  棒と点だけのアルファベットのフォント。
- [Kamon Font](https://github.com/johnmorrisdotca/kamon-font) (家紋フォント), [demo](https://johnmorrisdotca.github.io/kamon-font/): Japanese family crests as a font. Not on npm yet.
  日本の家紋を収録したフォント。npm ではまだ公開していません。
- [Microma JP](https://github.com/johnmorrisdotca/michroma-jp) (ミクロマ), [demo](https://johnmorrisdotca.github.io/michroma-jp/): a wide Latin and kana display font.
  横長の欧文・かなの見出し用書体。
- [Moji Editor](https://github.com/johnmorrisdotca/moji-editor) (文字エディター), [demo](https://johnmorrisdotca.github.io/moji-editor/): an open-source glyph editor.
  フォントの字形を描くオープンソースのエディター。

**Space Program X**

- [Chikyu Earth](https://github.com/johnmorrisdotca/chikyu-earth) (地球), [demo](https://johnmorrisdotca.github.io/chikyu-earth/): a line-drawn globe.
  線画の地球儀。
- [Hoshi Stars](https://github.com/johnmorrisdotca/hoshi-stars) (星), [demo](https://johnmorrisdotca.github.io/hoshi-stars/): stars, constellations and sky maps.
  恒星、星座、星図。
- [Uchusen Rockets](https://github.com/johnmorrisdotca/uchusen-rockets) (宇宙船), [demo](https://johnmorrisdotca.github.io/uchusen-rockets/): rocket drawings and 3D views.
  ロケットの図と3D表示。
- [Wakusei Planets](https://github.com/johnmorrisdotca/wakusei-planets) (惑星), [demo](https://johnmorrisdotca.github.io/wakusei-planets/): the Sun, planets and moons.
  太陽、惑星、衛星。


**This package is Karakuri.** All the demos share one header and footer and link to each other.

**このパッケージは Karakuri です。** デモはすべて同じヘッダーとフッターを使っていて、どのデモからもほかのデモに移れます。
<!-- family:end -->

## Development / 開発

Run `pnpm check` for Biome lint, strict TypeScript, the build, Vitest with a V8 coverage floor, and the package and source size checks. Coverage floors can only rise. The coverage report is in `coverage/index.html`.

`pnpm check` で Biome、TypeScript の厳密な型検査、ビルド、V8 のカバレッジ下限を適用した Vitest のテスト、配布パッケージ、ソースのサイズを確認します。カバレッジの下限は引き上げる場合だけ変更できます。レポートは `coverage/index.html` に出力されます。

Playwright runs the browser tests in Chromium and WebKit. It checks the main pages with axe and compares screenshots in the Linux Chromium image used by CI.

Playwright は Chromium と WebKit でブラウザーテストを実行します。主なページは axe で検査し、スクリーンショットは CI と同じ Linux の Chromium で比較します。

```sh
pnpm install
pnpm check
pnpm test:coverage  # run Vitest with the coverage floor
pnpm test:package   # pack it as npm does, install it in an empty project, import every entry
pnpm docs:check       # typecheck and run API and guide examples
pnpm docs:site        # build the docs and local search index
pnpm test:demo      # play the browser tests, run axe and compare screenshots
pnpm test:readme    # run every example in this README against the built package
pnpm screenshots:readme  # take the README's pictures from the built demo, in light and dark
pnpm docs:make      # rewrite docs/strings-ja.md after changing a word
```

To refresh screenshots after an intentional change, run `pnpm test:demo e2e/main-views.demo.mjs --update-snapshots=changed` in the Playwright image named in the CI workflow. Worktrees can set `KARAKURI_BROWSER_PORT` to their assigned port. Playwright serves the demo through routes.

意図した変更の後でスクリーンショットを更新するには、CI のワークフローで指定している Playwright イメージで、`pnpm test:demo e2e/main-views.demo.mjs --update-snapshots=changed` を実行します。ワークツリーでは割り当てられたポートを `KARAKURI_BROWSER_PORT` に指定できます。Playwright はルート機能を使ってデモを配信します。

## Contributing / コントリビューション

Ideas, bug reports and pull requests are welcome in the [issues](https://github.com/johnmorrisdotca/karakuri/issues). See [CONTRIBUTING.md](./CONTRIBUTING.md).

[issues](https://github.com/johnmorrisdotca/karakuri/issues) では、提案や不具合の報告、プルリクエストを歓迎します。[CONTRIBUTING.md](./CONTRIBUTING.md) をご覧ください。

## Changes / 変更履歴

Every release is written up in [CHANGELOG.md](./CHANGELOG.md). The latest release, 0.4.0, adds tags to every game and level, and a search by name or kind.

すべてのリリースの変更点は [CHANGELOG.md](./CHANGELOG.md) にまとめています。最新の 0.4.0 では、すべてのゲームとレベルにタグを付け、名前や種類で検索できるようにしました。

## Licence / ライセンス

[MIT](./LICENSE) © John Morris. The code, the pictures drawn in it and the words are all the package's own; nothing is copied from another game.

ライセンスは [MIT](./LICENSE) です（© John Morris）。コード、コードで描いた絵、文言はすべてこのパッケージ独自のもので、ほかのゲームから写したものはありません。
