---
title: パズルの実践例
section: how-to
order: 12
description: ゲームを探し、レベルを解いて、手順を再現します。
---

## 種類でゲームを探す

`/play` の `findGames` で、ゲーム名、ルール、タグを英語、日本語、フランス語で検索できます。デモのリンクに `?q=sliding%20blocks` を付けると、ブロック脱出が開き、選択欄に検索条件に合うゲームだけが表示されます。

```ts
import { facets, findGames } from "@johnmorrisdotca/karakuri/play";

console.log(findGames({ text: "sliding blocks" }).map((game) => game.id));
console.log(facets({ tag: "rope-cutting" }).tags.physics);
```

```text
[ 'grid-escape' ]
1
```

`KARAKURI_GAMES` の各項目と `/levels` の各固定レコードには、より広い分類を含む `tags` が並べ替えられて入っています。どちらのエントリーポイントでも `TAGS` からタグの名前、日本語の読み、検索語が分かります。タグ ID を1つ渡すか、ID の配列を渡すと、そのうちどれかに一致するゲームが見つかります。`facets(query).tags` は一致したゲームをタグごとに1回ずつ数えます。「ピンを抜け」の金を運ぶレベルにも、ピン抜きと物理のタグは付きます。救出のタグが付くのは、ヒーローを運ぶレベルだけです。

## ブロック脱出の最短手数を証明する

ブロック脱出では、ブロックがたどり着けるすべての配置を調べるので、求めた手数が最短であると証明できます。各レベルで使える手数は、最短手数の2倍に6手を足した数です。

```ts
import { gridEscape } from "@johnmorrisdotca/karakuri";
import { GRID_ESCAPE_LEVELS, gridPuzzleOf } from "@johnmorrisdotca/karakuri/levels";

const puzzle = gridPuzzleOf(GRID_ESCAPE_LEVELS[1]!);            // level 2
console.log(gridEscape.gridRows(puzzle));                       // letters are blocks, K is the key, a dot is empty
const best = gridEscape.solveGrid(puzzle)!;
let game = gridEscape.newGridGame(puzzle, gridEscape.movesAllowed(best.fewest));
for (const [block, to] of best.moves) game = gridEscape.slide(game, block, to);
console.log(`fewest ${best.fewest}, allowed ${game.limit}:`, game.status, "in", game.moves, "moves");
```

```text
[ '..iicf', '..a.cf', 'KKagcf', '.j.gkk', '.jeehh', '.jddbb' ]
fewest 13, allowed 32: won in 13 moves
```

## 「ピンを抜け」：最初に抜くピンを調べる

物理を使うレベルも関数で実行できます。`playPulls` は指定した順にピンを抜き、動きが止まるまで進めます。この例では、レベル2の3本のピンを抜く順番をすべて試します。ヒーローを救える順番は1つだけです。

```ts
import { pinRescue } from "@johnmorrisdotca/karakuri";
import { PIN_RESCUE_LEVELS } from "@johnmorrisdotca/karakuri/levels";

const level = PIN_RESCUE_LEVELS[1]!;
const orders = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
for (const order of orders) {
  const game = pinRescue.playPulls(level, order);
  console.log(order.join(" "), "->", game.status, game.loss ?? "");
}
```

```text
0 1 2 -> lost lava
0 2 1 -> lost lava
1 0 2 -> won 
1 2 0 -> lost lava
2 0 1 -> lost lava
2 1 0 -> lost lava
```

## えらんでストーリーの3つの場面

えらんでストーリーには、3つの場面からなる短い物語が4つあります。各場面で2つの道具から1つを選びます。道具を間違えるとその場面は失敗になり、`retryStage` でやり直せます。

```ts
import { choiceStory } from "@johnmorrisdotca/karakuri";

let story = choiceStory.newStory(0);
const right = ([0, 1] as const).find((tool) => choiceStory.isRight(story, tool))!;
story = choiceStory.choose(story, right === 0 ? 1 : 0);          // the wrong tool
console.log("failed:", story.failed, "slips:", story.slips);
story = choiceStory.retryStage(story);
for (let stage = 0; stage < 3; stage += 1) story = choiceStory.choose(story, ([0, 1] as const).find((tool) => choiceStory.isRight(story, tool))!);
console.log(story.status, "after stage", story.stage + 1, "with", story.slips, "slip");
```

```text
failed: true slips: 1
won after stage 3 with 1 slip
```

## ページなしでポインター操作を試す

`createController` を使うと、ページなしでゲームを操作できます。ポインター操作、一定の時間刻み、素のデータのスナップショットが使えます。この例では、人が遊ぶのと同じように、チューブを1本ずつタップしてチューブ仕分けのレベル2を進めます。最後に状態が `won` になります。

```ts
import { tubeSort } from "@johnmorrisdotca/karakuri";
import { TUBE_SORT_LEVELS } from "@johnmorrisdotca/karakuri/levels";
import { createController } from "@johnmorrisdotca/karakuri/play";

const board = createController("tube-sort", 2);
const tap = (tube: number) => {
  const centre = (board.snapshot() as { centres: { x: number; y: number }[] }).centres[tube]!;
  board.pointerDown(centre, 1);
  board.pointerUp(centre, 1);
  for (let step = 0; step < 200 && board.animating; step += 1) board.tick();   // let the pour finish
};
for (const [from, to] of tubeSort.solveTubes(TUBE_SORT_LEVELS[1]!.tubes).solution!.pours) {
  tap(from);
  tap(to);
}
console.log(board.status, board.result);
board.restart();
console.log(board.status);
```

```text
won { key: 'tubeWon', values: { n: 12 } }
playing
```

## 最初に覚える関数

| 呼び出し | できること |
| --- | --- |
| `mountKarakuri(host, options)` | ページにゲームを置き、`restart`、`setLevel`、`advance`、`destroy` が使えるハンドルを返します。 |
| `createController(game, level)` | ページなしで使えるゲームです。ポインター操作と `tick`、`draw`、`snapshot` が使えます。 |
| `tubeSort.solveTubes(tubes)` と `gridEscape.solveGrid(puzzle)` | 探索でクリアする手順を見つけ、最短手数を証明します。 |
| `pinRescue.playPulls(level, order)` | 指定した順にピンを抜き、動きが止まるまでシミュレーションを進めます。 |
| `choiceStory.newStory(n)` と `choose(state, tool)` | 物語を作り、道具を選びます。 |
| `createWorld`, `addBody`, `stepWorld` (`/physics`) | 物理エンジンを操作します。 |
