export default {
  name: "ReBarcode",
  targetName: "AtBarcode",
  migrationStatus: "pending",
  category: "data-display",
  globalRegistered: false,
  path: "src/components/ReBarcode",
  exports: ["ReBarcode"],
  summary: "基于 JsBarcode 的条形码渲染组件，支持 canvas/svg/img 等输出标签。",
  props: [
    { name: "tag", type: "string", default: "\"canvas\"", required: false, description: "渲染标签名（如 canvas、svg、img）" },
    { name: "text", type: "string", default: "null", required: false, description: "条形码编码文本" },
    { name: "options", type: "Record<string, any>", default: "{}", required: false, description: "JsBarcode 配置对象" },
    { name: "type", type: "string", default: "\"CODE128\"", required: false, description: "条码格式（优先级高于 options.format）" }
  ],
  events: [],
  slots: [],
  tokens: [],
  a11y: "若用于关键信息展示，建议在旁边提供可读文本或为 img 标签补充 alt。",
  auditHints: { nonInteractive: true, naSections: ["i18n"] },
  do: ["在展示条码时同步显示可读的编号文本"],
  dont: ["当前实现仅在 onMounted 绘制，动态变更 text 时需通过 :key 重建"],
  example: `<script setup lang="ts">
import { ReBarcode } from "@/components/ReBarcode";
</script>

<template>
  <ReBarcode text="ANTA-2026-0001" type="CODE128" />
</template>`
};
