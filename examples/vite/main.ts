import { mountKarakuri } from "@johnmorrisdotca/karakuri/play";

// <div id="board" style="max-width: 480px"></div>
mountKarakuri(document.getElementById("board")!, { game: "tube-sort", level: 1 });
