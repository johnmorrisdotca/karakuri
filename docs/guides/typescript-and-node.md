---
title: TypeScript and Node
section: how-to
order: 24
description: Use the rules on a server, with types and no page.
---

The rules need no page. A server can solve a level and check the moves a player sends.

## TypeScript

```ts no-check
import { gridEscape } from "@johnmorrisdotca/karakuri";
import { GRID_ESCAPE_LEVELS, gridPuzzleOf } from "@johnmorrisdotca/karakuri/levels";

const puzzle = gridPuzzleOf(GRID_ESCAPE_LEVELS[1]!);
const best = gridEscape.solveGrid(puzzle)!;
let game = gridEscape.newGridGame(puzzle, gridEscape.movesAllowed(best.fewest));
for (const [block, to] of best.moves) game = gridEscape.slide(game, block, to);
console.log(game.status);
console.log(game.moves);

// @ts-expect-error a level is a number, not a word
const wrong: number = "two";
console.log(typeof wrong);
```

## Node

```js no-check
// A server solves a level and checks the moves. No DOM, no browser globals.
import { gridEscape } from "@johnmorrisdotca/karakuri";
import { GRID_ESCAPE_LEVELS, gridPuzzleOf } from "@johnmorrisdotca/karakuri/levels";

const puzzle = gridPuzzleOf(GRID_ESCAPE_LEVELS[1]);
const best = gridEscape.solveGrid(puzzle);
let game = gridEscape.newGridGame(puzzle, gridEscape.movesAllowed(best.fewest));
for (const [block, to] of best.moves) game = gridEscape.slide(game, block, to);
console.log(game.status);
console.log(game.moves);
```
