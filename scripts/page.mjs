import { readFileSync } from "node:fs";
import { familyFooter } from "@johnmorrisdotca/kazoku-ui/family-template";

export const id = "karakuri";
export const cards = "family/";
const { credits } = JSON.parse(readFileSync("docs/site.json", "utf8"));
export const footer = familyFooter({ id, cards, credits: credits.en, creditsJa: credits.ja, creditsHref: credits.href });
