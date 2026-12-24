---
title: Puzzle recipes
section: how-to
order: 12
description: Search for games, solve levels and replay moves.
---

## Find games by kind

Use `findGames` from `/play` to search game names, rules and tags in English, Japanese or French. A demo link with `?q=sliding%20blocks` opens Grid Escape and shows only matching games in the chooser.

```ts
import { facets, findGames } from "@johnmorrisdotca/karakuri/play";

console.log(findGames({ text: "sliding blocks" }).map((game) => game.id));
console.log(facets({ tag: "rope-cutting" }).tags.physics);
```

```text
[ 'grid-escape' ]
1
```

Each `KARAKURI_GAMES` entry and each fixed record in `/levels` carries sorted `tags`, including broader tags. `TAGS` in either entry gives their names, Japanese readings and search words. Pass one tag id or an array of ids to match any of them. `facets(query).tags` counts the matching games once per tag. Pin Rescue's gold level keeps the pin-pulling and physics tags, with rescue reserved for the hero levels.

## Grid Escape: the fewest moves, proved

Grid Escape's search is exhaustive over every position the blocks can reach, so the number it gives is a proof, and a level allows twice the fewest and six more.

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

## Pin Rescue: which pin first?

A physics level is a function too: `playPulls` pulls the pins in an order and runs until things are still. Here, every order of the three pins of level 2; only one saves the hero.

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

## Choice Story: a story in three stages

Choice Story is four short stories of three stages, each asking for one of two tools. A wrong tool fails the stage, and `retryStage` tries it again.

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

## Play a level by pointer, without a page

`createController` gives a game with no page: the pointer, a fixed step and a snapshot of plain data. This plays Tube Sort level 2 the way a person does, by tapping a tube and then another, and the status ends `won`.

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

## The calls to learn first

| Call | What it does |
| --- | --- |
| `mountKarakuri(host, options)` | A game on a page, with a handle: `restart`, `setLevel`, `advance`, `destroy` |
| `createController(game, level)` | A game without a page: pointer, `tick`, `draw`, `snapshot` |
| `tubeSort.solveTubes(tubes)` and `gridEscape.solveGrid(puzzle)` | A way to win by search, and the fewest moves proved |
| `pinRescue.playPulls(level, order)` | Pull pins in an order and run until things are still |
| `choiceStory.newStory(n)` and `choose(state, tool)` | A story, and a tool chosen |
| `createWorld`, `addBody`, `stepWorld` (`/physics`) | The physics core |
