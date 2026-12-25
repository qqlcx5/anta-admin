export default {
  name: "ReDescriptions",
  targetName: "AtDescriptions",
  migrationStatus: "partial",
  category: "data-display",
  globalRegistered: true,
  path: "src/components/ReDescriptions",
  exports: ["AntaDescriptions"],
  legacyAliasNote: "源码 index.ts 与 src/main.ts 中仍保留一个历史别名导出（待组件迁移阶段统一清除），新代码仅允许使用 AntaDescriptions。",
  summary: "基于 Element Plus ElDescriptions 的配置化描述列表组件，支持列定义、复制按钮、自定义渲染器与 loading。",
  props: [
    { name: "data", type: "Array<Record<string, any>>", default: "[]", required: false, description: "描述列表数据源" },
    { name: "columns", type: "Array<DescriptionsColumns>", default: "[]", required: false, description: "列配置（支持 slot、cellRenderer、labelRenderer、copy、hide）" },
    { name: "loading", type: "Loading", default: "undefined", required: false, description: "加载态配置（load/text/svg/background）" },
    { name: "align", type: "\"left\" | \"center\" | \"right\"", default: "undefined", required: false, description: "内容对齐方式" },
    { name: "labelAlign", type: "\"left\" | \"center\" | \"right\"", default: "undefined", required: false, description: "标签对齐方式" }
  ],
  events: [],
  slots: [{ name: "动态插槽（由 column.slot 指定）", description: "自定义单元格内容渲染" }],
  tokens: ["var(--el-text-color-primary)", "var(--el-border-color)"],
  a11y: "底层使用 ElDescriptions 语义结构，复制图标建议提供明确的 tooltip 与 aria-label。",
  do: ["新代码统一使用全局注册的 <AntaDescriptions>", "字段渲染复杂时使用 column.slot 或 cellRenderer"],
  dont: ["禁止在新代码中使用任何已废弃的历史组件名别名"],
  example: `<script setup lang="ts">
const data = [{ name: "Anta Admin", version: "7.0.0" }];
const columns = [
  { label: "产品名称", prop: "name" },
  { label: "版本", prop: "version", copy: true }
];
</script>

<template>
  <AntaDescriptions :data="data" :columns="columns" border :column="2" />
</template>`
};
