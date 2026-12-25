export default {
  name: "ReTypeit",
  targetName: "AtTypeit",
  migrationStatus: "pending",
  category: "data-display",
  globalRegistered: false,
  path: "src/components/ReTypeit",
  exports: ["TypeIt"],
  summary: "基于 typeit 的打字机文字动效组件，需保证内部包含唯一 .type-it 目标元素。",
  props: [
    { name: "options", type: "TypeItOptions", default: "{}", required: false, description: "TypeIt 实例配置对象" }
  ],
  events: [],
  slots: [{ name: "default", description: "需包含唯一带 class=\"type-it\" 的节点" }],
  tokens: [],
  a11y: "动态打字动效在 prefers-reduced-motion 场景下建议直接显示完整文本。",
  auditHints: { nonInteractive: true },
  do: ["确保默认插槽中存在且仅存在一个 .type-it 元素"],
  dont: ["不要在关键报错或操作按钮文案上使用打字机效果"],
  example: `<script setup lang="ts">
import { TypeIt } from "@/components/ReTypeit";
</script>

<template>
  <TypeIt :options="{ strings: ['欢迎使用 Anta Admin'], speed: 80 }">
    <span class="type-it" />
  </TypeIt>
</template>`
};
