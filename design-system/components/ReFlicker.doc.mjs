export default {
  name: "ReFlicker",
  targetName: "AtFlicker",
  migrationStatus: "pending",
  category: "feedback",
  globalRegistered: false,
  path: "src/components/ReFlicker",
  exports: ["useRenderFlicker"],
  summary: "函数式圆点/方形呼吸闪烁指示器，适合状态徽标与在线提示。",
  props: [
    { name: "width", type: "string", default: "\"12px\"", required: false, description: "指示点宽度" },
    { name: "height", type: "string", default: "\"12px\"", required: false, description: "指示点高度" },
    { name: "borderRadius", type: "number | string", default: "\"50%\"", required: false, description: "圆角（0 为方形，50% 为圆形）" },
    { name: "background", type: "string", default: "\"var(--el-color-primary)\"", required: false, description: "指示点颜色" },
    { name: "scale", type: "number | string", default: "\"2\"", required: false, description: "扩散动画缩放倍数" }
  ],
  events: [],
  slots: [],
  imperativeApi: [
    { name: "useRenderFlicker(attrs?)", description: "返回一个渲染闪烁指示点的 Vue 组件" }
  ],
  tokens: ["var(--el-color-primary)"],
  a11y: "纯装饰性状态点，必须配合文字状态说明使用。",
  auditHints: { nonInteractive: true, naSections: ["i18n"] },
  do: ["传入语义化 CSS 变量（如 var(--el-color-success)）表达状态"],
  dont: ["不要单独用闪烁颜色表达关键告警，需配合文字标签"],
  example: `<script setup lang="ts">
import { useRenderFlicker } from "@/components/ReFlicker";
const OnlineDot = useRenderFlicker({ background: "var(--el-color-success)" });
</script>

<template>
  <span class="inline-flex items-center gap-2">
    <OnlineDot />
    <span>运行中</span>
  </span>
</template>`
};
