---
title: React, Vue, Svelte and Angular
section: how-to
order: 23
description: Put a playable puzzle in a React, Vue, Svelte or Angular component.
---

Each component makes the puzzle when it is on the page and takes it away when it goes. Importing the package where there is no page, as on a server, is safe.

## React

```tsx
import { useEffect, useRef } from "react";
import { mountKarakuri } from "@johnmorrisdotca/karakuri/play";

export function Board() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (box.current === null) return;
    const board = mountKarakuri(box.current, { game: "tube-sort", level: 1 });
    return () => board.destroy();
  }, []);
  return <div ref={box} style={{ maxWidth: 480 }} />;
}
```

```tsx
import { createRoot } from "react-dom/client";
import { Board } from "./board";

createRoot(document.getElementById("app")!).render(<Board />);
```

## Vue

```vue
<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { mountKarakuri } from "@johnmorrisdotca/karakuri/play";

const box = ref<HTMLElement>();
let board: ReturnType<typeof mountKarakuri> | undefined;
onMounted(() => {
  board = mountKarakuri(box.value!, { game: "tube-sort", level: 1 });
});
onBeforeUnmount(() => board?.destroy());
</script>

<template>
  <div ref="box" style="max-width: 480px"></div>
</template>
```

```ts no-check
import { createApp } from "vue";
import Board from "./Board.vue";

createApp(Board).mount("#app");
```

```js no-check
import vue from "@vitejs/plugin-vue";

export default { plugins: [vue()] };
```

## Svelte

```svelte
<script lang="ts">
  import { onMount } from "svelte";
  import { mountKarakuri } from "@johnmorrisdotca/karakuri/play";

  let box: HTMLElement;
  onMount(() => {
    const board = mountKarakuri(box, { game: "tube-sort", level: 1 });
    return () => board.destroy();
  });
</script>

<div bind:this={box} style="max-width: 480px"></div>
```

```ts no-check
import { mount } from "svelte";
import Board from "./Board.svelte";

mount(Board, { target: document.getElementById("app")! });
```

## Angular

```ts no-check
import { afterNextRender, Component, type ElementRef, type OnDestroy, ViewChild } from "@angular/core";
import { mountKarakuri } from "@johnmorrisdotca/karakuri/play";

@Component({
  selector: "app-board",
  template: `<div #box style="max-width: 480px"></div>`,
})
export class BoardComponent implements OnDestroy {
  @ViewChild("box", { static: true }) private box!: ElementRef<HTMLElement>;
  private board?: ReturnType<typeof mountKarakuri>;
  constructor() {
    afterNextRender(() => {
      this.board = mountKarakuri(this.box.nativeElement, { game: "tube-sort", level: 1 });
    });
  }
  ngOnDestroy() {
    this.board?.destroy();
  }
}
```

```ts no-check
import "@angular/compiler";
import { provideZonelessChangeDetection } from "@angular/core";
import { bootstrapApplication } from "@angular/platform-browser";
import { BoardComponent } from "./board.component";

void bootstrapApplication(BoardComponent, { providers: [provideZonelessChangeDetection()] });
```
