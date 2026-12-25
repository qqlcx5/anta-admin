<script setup lang="ts">
import { onBeforeUnmount, ref } from "vue";

defineOptions({
  name: "AtResize"
});

const props = withDefaults(
  defineProps<{
    initialWidth?: number;
    initialHeight?: number;
    initialX?: number;
    initialY?: number;
    minWidth?: number;
    minHeight?: number;
  }>(),
  {
    initialWidth: 240,
    initialHeight: 110,
    initialX: 16,
    initialY: 16,
    minWidth: 100,
    minHeight: 60
  }
);

const x = ref(props.initialX);
const y = ref(props.initialY);
const width = ref(props.initialWidth);
const height = ref(props.initialHeight);

let mode: "drag" | "resize" | null = null;
let startX = 0;
let startY = 0;
let originX = 0;
let originY = 0;
let originW = 0;
let originH = 0;

function onStart(nextMode: "drag" | "resize", e: MouseEvent) {
  mode = nextMode;
  startX = e.clientX;
  startY = e.clientY;
  originX = x.value;
  originY = y.value;
  originW = width.value;
  originH = height.value;
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onEnd);
}

function onMove(e: MouseEvent) {
  const dx = e.clientX - startX;
  const dy = e.clientY - startY;
  if (mode === "drag") {
    x.value = Math.max(0, originX + dx);
    y.value = Math.max(0, originY + dy);
  } else if (mode === "resize") {
    width.value = Math.max(props.minWidth, originW + dx);
    height.value = Math.max(props.minHeight, originH + dy);
  }
}

function onEnd() {
  mode = null;
  window.removeEventListener("mousemove", onMove);
  window.removeEventListener("mouseup", onEnd);
}

onBeforeUnmount(onEnd);
</script>

<template>
  <div
    class="absolute cursor-move rounded-md border border-primary/60 bg-bg_color shadow-sm select-none"
    :style="{
      left: `${x}px`,
      top: `${y}px`,
      width: `${width}px`,
      height: `${height}px`
    }"
    @mousedown="onStart('drag', $event)"
  >
    <div class="h-full w-full overflow-hidden p-3 text-sm">
      <slot />
    </div>
    <div
      class="absolute right-0 bottom-0 size-3.5 cursor-nwse-resize rounded-br-md border-r-2 border-b-2 border-primary"
      @mousedown.stop="onStart('resize', $event)"
    />
  </div>
</template>
