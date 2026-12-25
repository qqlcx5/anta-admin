export default {
  name: "ReFlop",
  targetName: "AtFlop",
  migrationStatus: "pending",
  category: "data-display",
  globalRegistered: false,
  path: "src/components/ReFlop",
  exports: ["ReFlop"],
  summary: "机械翻牌式实时时钟展示组件（时/分/秒 6 位翻牌器），卸载时自动清理定时器。",
  props: [],
  events: [],
  slots: [],
  tokens: [],
  a11y: "装饰性时钟组件，若用于无障碍场景需提供静态 aria-label 或可读时间文本。",
  auditHints: { nonInteractive: true, naSections: ["i18n"] },
  do: ["用于监控大屏或欢迎页时间装饰"],
  dont: ["不要在同一页面密集重复挂载多个实时定时器实例"],
  example: `<script setup lang="ts">
import { ReFlop } from "@/components/ReFlop";
</script>

<template>
  <ReFlop />
</template>`
};
