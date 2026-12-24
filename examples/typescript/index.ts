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
