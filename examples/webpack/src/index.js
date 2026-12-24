import { mountKarakuri } from "@johnmorrisdotca/karakuri/play";

const box = document.createElement("div");
box.style.maxWidth = "480px";
document.body.append(box);
mountKarakuri(box, { game: "tube-sort", level: 1 });
