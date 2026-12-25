export default {
  name: "ReCountTo",
  targetName: "AtCountTo",
  migrationStatus: "pending",
  category: "data-display",
  globalRegistered: false,
  path: "src/components/ReCountTo",
  exports: ["ReNormalCountTo", "ReboundCountTo"],
  summary: "数字滚动组件集，提供普通缓动计数（ReNormalCountTo）与回弹滚轮数字（ReboundCountTo）。",
  props: [
    { name: "startVal", type: "number", default: "0", required: false, description: "ReNormalCountTo 起始值" },
    { name: "endVal", type: "number", default: "2020", required: false, description: "ReNormalCountTo 目标值" },
    { name: "duration", type: "number", default: "1300", required: false, description: "动画持续时间（ms）" },
    { name: "autoplay", type: "boolean", default: "true", required: false, description: "是否自动开始" },
    { name: "decimals", type: "number", default: "0", required: false, description: "小数位数（需 >= 0）" },
    { name: "separator", type: "string", default: "\",\"", required: false, description: "千分位分隔符" },
    { name: "prefix", type: "string", default: "\"\"", required: false, description: "前缀文本" },
    { name: "suffix", type: "string", default: "\"\"", required: false, description: "后缀文本" },
    { name: "useEasing", type: "boolean", default: "true", required: false, description: "是否启用缓动函数" },
    { name: "i", type: "number (0-9)", default: "0", required: false, description: "ReboundCountTo 目标个位数字" },
    { name: "delay", type: "number", default: "1", required: false, description: "ReboundCountTo 延迟时间（s）" },
    { name: "blur", type: "number", default: "2", required: false, description: "ReboundCountTo 滚动模糊度" }
  ],
  events: [
    { name: "mounted", payload: "void", description: "ReNormalCountTo 挂载完成后触发" },
    { name: "callback", payload: "void", description: "计数动画结束后触发" }
  ],
  slots: [],
  tokens: ["text-text_color_primary", "text-primary"],
  a11y: "建议在 KPI 卡片中配合可读标签，避免读屏软件只读出变化中的数字。",
  auditHints: { nonInteractive: true },
  do: ["用于仪表盘 KPI 统计指标展示"],
  dont: ["不要在表格高频更新列中大量挂载动画计数器"],
  example: `<script setup lang="ts">
import { ReNormalCountTo } from "@/components/ReCountTo";
</script>

<template>
  <ReNormalCountTo :start-val="0" :end-val="12860" :duration="1200" prefix="¥" />
</template>`
};
