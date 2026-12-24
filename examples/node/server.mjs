// A server solves a level and checks the moves. No DOM, no browser globals.
import { gridEscape } from "@johnmorrisdotca/karakuri";
import { GRID_ESCAPE_LEVELS, gridPuzzleOf } from "@johnmorrisdotca/karakuri/levels";

const puzzle = gridPuzzleOf(GRID_ESCAPE_LEVELS[1]);
const best = gridEscape.solveGrid(puzzle);
let game = gridEscape.newGridGame(puzzle, gridEscape.movesAllowed(best.fewest));
for (const [block, to] of best.moves) game = gridEscape.slide(game, block, to);
console.log(game.status);
console.log(game.moves);
