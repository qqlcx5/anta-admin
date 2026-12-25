export default {
  name: "ReText",
  targetName: "AtText",
  migrationStatus: "pending",
  category: "data-display",
  globalRegistered: false,
  path: "src/components/ReText",
  exports: ["ReText"],
  summary: "智能文本省略组件，仅在文本真实溢出时按需启用 vue-tippy Tooltip 提示，支持单行与多行截断。",
  props: [
    { name: "lineClamp", type: "string | number", default: "undefined", required: false, description: "最大显示行数（不传为单行省略）" },
    { name: "tippyProps", type: "TippyOptions", default: "{}", required: false, description: "透传给 vue-tippy 的配置对象" }
  ],
  events: [],
  slots: [
    { name: "default", description: "待展示文本内容" },
    { name: "content", description: "自定义 Tooltip 内容（默认复用 default 插槽）" }
  ],
  tokens: ["text-text_color_primary"],
  a11y: "溢出文本可经 Tooltip 查看全文；注意配合键盘 focus 触发场景。",
  do: ["长标题、卡片摘要与表格窄列优先使用 <ReText> 替代手写 truncate + el-tooltip"],
  dont: ["不要在外层再重复包裹一层 ElTooltip"],
  example: `<script setup lang="ts">
import { ReText } from "@/components/ReText";
</script>

<template>
  <div class="w-40">
    <ReText>这是一段可能会发生溢出的长文本内容</ReText>
  </div>
</template>`
};
