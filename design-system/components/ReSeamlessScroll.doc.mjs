export default {
  name: "ReSeamlessScroll",
  targetName: "AtSeamlessScroll",
  migrationStatus: "pending",
  category: "data-display",
  globalRegistered: false,
  path: "src/components/ReSeamlessScroll",
  exports: ["ReSeamlessScroll"],
  summary: "无缝滚动列表容器组件，支持悬停暂停、单步停顿与多方向滚动。",
  props: [
    { name: "data", type: "unknown[]", default: "undefined", required: false, description: "滚动列表数据" },
    { name: "classOption", type: "Record<string, any>", default: "undefined", required: false, description: "滚动参数（step、direction、hoverStop、key 等）" }
  ],
  events: [
    { name: "scrollEnd", payload: "void", description: "滚动一轮结束时触发" }
  ],
  slots: [{ name: "default", description: "列表内容" }],
  tokens: [],
  a11y: "连续自动滚动需默认支持悬停/聚焦暂停，避免影响阅读与 prefers-reduced-motion。",
  do: ["同页多实例时为 classOption 显式传入唯一 key"],
  dont: ["不要在可编辑表单列表上启用自动无缝滚动"],
  example: `<script setup lang="ts">
import { ReSeamlessScroll } from "@/components/ReSeamlessScroll";
const list = ["通知 1", "通知 2", "通知 3"];
</script>

<template>
  <ReSeamlessScroll :data="list" :class-option="{ key: 1, step: 0.5 }" class="h-32 overflow-hidden">
    <div v-for="item in list" :key="item">{{ item }}</div>
  </ReSeamlessScroll>
</template>`
};
