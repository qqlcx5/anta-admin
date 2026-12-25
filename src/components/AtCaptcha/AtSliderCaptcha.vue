<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { Check, ChevronsRight } from "@/components/ReIcon";

defineOptions({
  name: "AtSliderCaptcha"
});

const props = withDefaults(
  defineProps<{
    text?: string;
    successText?: string;
    isSlot?: boolean;
  }>(),
  {
    text: "请按住滑块拖动至最右侧",
    successText: "验证通过",
    isSlot: false
  }
);

const emit = defineEmits<{
  success: [elapsedSec: string];
  move: [payload: { moveDistance: number; maxDistance: number }];
  end: [payload: { moveDistance: number; maxDistance: number }];
}>();

const passed = defineModel<boolean>({ default: false });
const trackRef = ref<HTMLElement>();
const dragging = ref(false);
const offsetX = ref(0);
const maxOffset = ref(0);
const startX = ref(0);
const startTime = ref(0);

function updateMax() {
  if (!trackRef.value) return;
  maxOffset.value = Math.max(0, trackRef.value.clientWidth - 40);
}

function onDown(e: MouseEvent | TouchEvent) {
  if (passed.value) return;
  updateMax();
  dragging.value = true;
  startTime.value = Date.now();
  startX.value = "touches" in e ? e.touches[0].clientX : e.clientX;
}

function onMove(e: MouseEvent | TouchEvent) {
  if (!dragging.value || passed.value) return;
  const x = "touches" in e ? e.touches[0].clientX : e.clientX;
  offsetX.value = Math.min(maxOffset.value, Math.max(0, x - startX.value));
  emit("move", { moveDistance: offsetX.value, maxDistance: maxOffset.value });
}

function onUp() {
  if (!dragging.value || passed.value) return;
  dragging.value = false;
  if (props.isSlot) {
    emit("end", { moveDistance: offsetX.value, maxDistance: maxOffset.value });
    return;
  }
  if (offsetX.value >= maxOffset.value - 4 && maxOffset.value > 0) {
    offsetX.value = maxOffset.value;
    passed.value = true;
    emit("success", ((Date.now() - startTime.value) / 1000).toFixed(1));
  } else {
    offsetX.value = 0;
  }
}

function setPassed(val: boolean) {
  passed.value = val;
  if (val) offsetX.value = maxOffset.value;
  else offsetX.value = 0;
}

function reset() {
  passed.value = false;
  offsetX.value = 0;
}

onMounted(() => {
  updateMax();
  window.addEventListener("mousemove", onMove);
  window.addEventListener("mouseup", onUp);
  window.addEventListener("touchmove", onMove);
  window.addEventListener("touchend", onUp);
});

onBeforeUnmount(() => {
  window.removeEventListener("mousemove", onMove);
  window.removeEventListener("mouseup", onUp);
  window.removeEventListener("touchmove", onMove);
  window.removeEventListener("touchend", onUp);
});

const progressWidth = computed(() => `${offsetX.value + (passed.value ? 40 : 0)}px`);

defineExpose({ reset, setPassed });
</script>

<template>
  <div
    ref="trackRef"
    class="relative flex h-10 w-full items-center justify-center overflow-hidden rounded-md border border-(--el-border-color) bg-(--el-fill-color-light) select-none"
  >
    <div
      class="absolute inset-y-0 left-0 bg-(--el-color-success-light-7)"
      :style="{ width: progressWidth }"
    />
    <span
      :class="[
        'relative z-10 text-xs',
        passed ? 'font-medium text-(--el-color-success)' : 'text-text_color_regular'
      ]"
    >
      {{ passed ? successText : text }}
    </span>
    <div
      class="flex-c absolute top-0 left-0 z-20 size-10 cursor-grab rounded-sm border-r border-(--el-border-color) bg-bg_color shadow-xs active:cursor-grabbing"
      :style="{ transform: `translateX(${offsetX}px)` }"
      @mousedown="onDown"
      @touchstart.passive="onDown"
    >
      <Check v-if="passed" class="size-4 text-(--el-color-success)" />
      <ChevronsRight v-else class="size-4 text-text_color_regular" />
    </div>
  </div>
</template>
