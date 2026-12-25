<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import VueJsonPretty from "vue-json-pretty";
import "vue-json-pretty/lib/styles.css";
import { message } from "@/utils/message";

defineOptions({
  name: "AtJsonViewer"
});

const props = withDefaults(
  defineProps<{
    value: any;
    deep?: number;
    copyable?: boolean;
    boxed?: boolean;
    showLineNumber?: boolean;
  }>(),
  {
    deep: 3,
    copyable: true,
    boxed: true,
    showLineNumber: false
  }
);

const isDark = ref(
  typeof document !== "undefined"
    ? document.documentElement.classList.contains("dark")
    : false
);

let observer: MutationObserver | null = null;
onMounted(() => {
  observer = new MutationObserver(() => {
    isDark.value = document.documentElement.classList.contains("dark");
  });
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"]
  });
});
onBeforeUnmount(() => observer?.disconnect());

async function handleCopy() {
  try {
    await navigator.clipboard.writeText(JSON.stringify(props.value, null, 2));
    message("已复制 JSON", { type: "success" });
  } catch {
    message("复制失败", { type: "error" });
  }
}
</script>

<template>
  <div
    :class="[
      'relative overflow-auto rounded-md p-3 text-sm',
      boxed ? 'border border-(--el-border-color-light) bg-bg_color' : ''
    ]"
  >
    <el-button
      v-if="copyable"
      size="small"
      text
      class="absolute top-2 right-2 z-10"
      @click="handleCopy"
    >
      复制
    </el-button>
    <VueJsonPretty
      :data="value"
      :deep="deep"
      :show-line-number="showLineNumber"
      :theme="isDark ? 'dark' : 'light'"
    />
  </div>
</template>
