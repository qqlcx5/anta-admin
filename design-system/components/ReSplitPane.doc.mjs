export default {
  name: "ReSplitPane",
  targetName: "AtSplitPane",
  migrationStatus: "pending",
  category: "layout",
  globalRegistered: false,
  path: "src/components/ReSplitPane",
  exports: ["default (index.tsx)"],
  legacyAliasNote: "该目录缺少统一 index.ts，且包含内置 iconfont 资产目录；待迁移阶段统一收敛到 AtSplitPane + AtIcon。",
  summary: "可拖拽调整比例的双栏分屏容器，支持水平（horizontal）与垂直（vertical）分割。",
  props: [
    { name: "splitSet", type: "{ minPercent: number; defaultPercent: number; split: \"vertical\" | \"horizontal\" }", default: "undefined", required: true, description: "分割方向与最小/默认占比配置" }
  ],
  events: [
    { name: "resize", payload: "number", description: "拖拽调整分割比例时触发" }
  ],
  slots: [
    { name: "paneL", description: "左侧或上侧面板" },
    { name: "paneR", description: "右侧或下侧面板" }
  ],
  tokens: ["var(--anta-border-color)"],
  a11y: "拖拽分隔条建议补充 role=\"separator\"、aria-orientation 与键盘微调。",
  do: ["直接从 @/components/ReSplitPane/index.tsx 导入并显式指定 splitSet"],
  dont: ["不要依赖该目录下的 iconfont 样式做业务图标"],
  example: `<script setup lang="ts">
import SplitPane from "@/components/ReSplitPane/index.tsx";
const splitSet = { minPercent: 20, defaultPercent: 30, split: "vertical" as const };
</script>

<template>
  <div class="h-[400px]">
    <SplitPane :split-set="splitSet">
      <template #paneL><div class="p-4">左栏</div></template>
      <template #paneR><div class="p-4">右栏</div></template>
    </SplitPane>
  </div>
</template>`
};
