<script setup lang="ts">
import { ref } from "vue";
import { RotateCw } from "@/components/ReIcon";

defineOptions({
  name: "AtPointSelectionCaptcha"
});

export interface CaptchaPoint {
  i: number;
  x: number;
  y: number;
  t: number;
}

withDefaults(
  defineProps<{
    captchaImage: string;
    title?: string;
    hintText?: string;
    width?: number;
    height?: number;
  }>(),
  {
    title: "请依次点击目标位置",
    hintText: "",
    width: 320,
    height: 180
  }
);

const emit = defineEmits<{
  confirm: [points: CaptchaPoint[]];
  refresh: [];
}>();

const points = ref<CaptchaPoint[]>([]);

function handleClick(e: MouseEvent) {
  const el = e.currentTarget as HTMLElement;
  const rect = el.getBoundingClientRect();
  points.value.push({
    i: points.value.length + 1,
    x: Math.round(e.clientX - rect.left),
    y: Math.round(e.clientY - rect.top),
    t: Date.now()
  });
}

function clear() {
  points.value = [];
}

function refresh() {
  clear();
  emit("refresh");
}

defineExpose({ clear });
</script>

<template>
  <div
    class="rounded-md border border-(--el-border-color-light) bg-bg_color p-3"
    :style="{ width: `${width + 24}px`, maxWidth: '100%' }"
  >
    <div class="mb-2 flex items-center justify-between gap-2">
      <div class="text-xs font-medium text-text_color_primary">
        {{ title }}
        <span v-if="hintText" class="ml-1 font-semibold text-primary">{{ hintText }}</span>
      </div>
      <div class="flex items-center gap-1">
        <button
          type="button"
          title="刷新"
          class="flex-c size-7 rounded-md text-text_color_regular hover:bg-(--el-fill-color)"
          @click="refresh"
        >
          <RotateCw class="size-3.5" />
        </button>
        <el-button size="small" type="primary" @click="emit('confirm', [...points])">
          确认
        </el-button>
      </div>
    </div>

    <div
      class="relative cursor-crosshair overflow-hidden rounded-md select-none"
      :style="{ width: '100%', height: `${height}px` }"
      @click="handleClick"
    >
      <img :src="captchaImage" alt="点选验证" class="h-full w-full object-cover" />
      <span
        v-for="pt in points"
        :key="pt.i"
        class="flex-c pointer-events-none absolute size-6 -translate-1/2 rounded-full border-2 border-white bg-primary text-xs font-bold text-white shadow"
        :style="{ left: `${pt.x}px`, top: `${pt.y}px` }"
      >
        {{ pt.i }}
      </span>
    </div>
  </div>
</template>
