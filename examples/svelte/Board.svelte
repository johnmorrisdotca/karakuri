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
