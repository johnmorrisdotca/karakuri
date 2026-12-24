// The code of "Put it in your page", one text for each way a page is made. The files in examples/ hold the same
// text at the usual choices.
const PACKAGE = "@johnmorrisdotca/karakuri";
const CDN = "https://cdn.jsdelivr.net/npm/@johnmorrisdotca/karakuri@0/dist/";
const SITE = "https://johnmorrisdotca.github.io/karakuri/";

/** The choices a reader starts from. */
export const USUAL = { game: "tube-sort", level: 1, size: 480, lang: "en" };

/** The height a frame of this width needs for the game's title, board and buttons, and the credit under them. */
export const frameHeight = (size) => Math.round(size * 1.5) + 200;

/** The embed page's address for the choice; `base` is empty for the page's own copy. */
export function embedAddress({ game, level, size, lang }, base = SITE) {
  return `${base}embed/?game=${game}&level=${level}&width=${size}&lang=${lang}`;
}

const boxStyle = (size) => `max-width: ${size}px`;

/**
 * The code for one way a page is made: `html`, `module`, `react`, `vue`, `svelte`, `angular` or `iframe`.
 * `base` is where the embed page is, for the iframe.
 */
export function snippet(kind, choice, base = SITE) {
  const { game, level, size } = choice;
  const options = `{ game: "${game}", level: ${level} }`;
  const imported = `import { mountKarakuri } from "${PACKAGE}/play";`;
  const div = `<div id="board" style="${boxStyle(size)}"></div>`;

  if (kind === "html")
    return `<script type="module" src="${CDN}element-define.js"></script>\n<karakuri-board game="${game}" level="${level}" width="${size}"></karakuri-board>`;
  if (kind === "module")
    return `${imported}\n\n// ${div}\nmountKarakuri(document.getElementById("board")!, ${options});`;
  if (kind === "react")
    return `import { useEffect, useRef } from "react";\n${imported}\n\nexport function Board() {\n  const box = useRef<HTMLDivElement>(null);\n  useEffect(() => {\n    if (box.current === null) return;\n    const board = mountKarakuri(box.current, ${options});\n    return () => board.destroy();\n  }, []);\n  return <div ref={box} style={{ maxWidth: ${size} }} />;\n}`;
  if (kind === "vue")
    return `<script setup lang="ts">\nimport { onBeforeUnmount, onMounted, ref } from "vue";\n${imported}\n\nconst box = ref<HTMLElement>();\nlet board: ReturnType<typeof mountKarakuri> | undefined;\nonMounted(() => {\n  board = mountKarakuri(box.value!, ${options});\n});\nonBeforeUnmount(() => board?.destroy());\n</script>\n\n<template>\n  <div ref="box" style="${boxStyle(size)}"></div>\n</template>`;
  if (kind === "svelte")
    return `<script lang="ts">\n  import { onMount } from "svelte";\n  ${imported}\n\n  let box: HTMLElement;\n  onMount(() => {\n    const board = mountKarakuri(box, ${options});\n    return () => board.destroy();\n  });\n</script>\n\n<div bind:this={box} style="${boxStyle(size)}"></div>`;
  if (kind === "angular")
    return `import { afterNextRender, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";\n${imported}\n\n@Component({\n  selector: "app-board",\n  template: \`<div #box style="${boxStyle(size)}"></div>\`,\n})\nexport class BoardComponent implements OnDestroy {\n  @ViewChild("box", { static: true }) private box!: ElementRef<HTMLElement>;\n  private board?: ReturnType<typeof mountKarakuri>;\n  constructor() {\n    afterNextRender(() => {\n      this.board = mountKarakuri(this.box.nativeElement, ${options});\n    });\n  }\n  ngOnDestroy() {\n    this.board?.destroy();\n  }\n}`;
  const src = embedAddress(choice, base).replaceAll("&", "&amp;");
  return `<iframe\n  src="${src}"\n  title="Karakuri: ${game}"\n  width="${size}"\n  height="${frameHeight(size)}"\n  loading="lazy"\n  style="border: 0; max-width: 100%"\n></iframe>`;
}
