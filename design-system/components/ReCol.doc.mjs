export default {
  name: "ReCol",
  targetName: "AtCol",
  migrationStatus: "pending",
  category: "layout",
  globalRegistered: false,
  path: "src/components/ReCol",
  exports: ["default (ReCol)"],
  summary: "对 Element Plus ElCol 的等比响应式封装，将单个 value 同步映射到 xs/sm/md/lg/xl。",
  props: [
    { name: "value", type: "number", default: "24", required: false, description: "统一应用到 xs/sm/md/lg/xl 五个断点的栅格列数" }
  ],
  events: [],
  slots: [{ name: "default", description: "栅格内容区域（其余 ElCol attrs 自动透传）" }],
  tokens: [],
  a11y: "纯布局容器，依赖内部语义结构。",
  auditHints: { nonInteractive: true, naSections: ["accessibility", "theming", "i18n"] },
  do: ["在需要各断点保持相同列宽的表单栅格中使用", "不同断点需不同列宽时直接使用 <el-col>"],
  dont: ["不要嵌套无意义的空白 <ReCol>"],
  example: `<script setup lang="ts">
import ReCol from "@/components/ReCol";
</script>

<template>
  <el-row :gutter="16">
    <ReCol :value="12"><el-input placeholder="左列" /></ReCol>
    <ReCol :value="12"><el-input placeholder="右列" /></ReCol>
  </el-row>
</template>`
};
