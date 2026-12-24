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
