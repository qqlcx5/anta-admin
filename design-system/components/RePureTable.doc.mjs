export default {
  name: "RePureTable",
  targetName: "AtTable",
  migrationStatus: "pending",
  category: "data-display",
  globalRegistered: true,
  path: "src/components/RePureTable",
  exports: ["PureTable", "RePureTable"],
  summary: "基于 Element Plus ElTable 的本地化增强表格组件，内置列配置、分页、自适应视口高度（adaptive）与国际化。",
  props: [
    { name: "tableKey", type: "string | number", default: "\"0\"", required: false, description: "多表格同页实例标识" },
    { name: "columns", type: "Array<TableColumns>", default: "[]", required: false, description: "列定义数组（支持 slot、cellRenderer、hide、fixed）" },
    { name: "loading", type: "boolean", default: "false", required: false, description: "加载态开关" },
    { name: "loadingConfig", type: "LoadingConfig", default: "{}", required: false, description: "加载指示器配置" },
    { name: "alignWhole", type: "Align", default: "\"left\"", required: false, description: "全局单元格对齐方式" },
    { name: "headerAlign", type: "Align", default: "\"\"", required: false, description: "表头对齐方式" },
    { name: "showOverflowTooltip", type: "boolean | Record<string, any>", default: "false", required: false, description: "超长省略提示" },
    { name: "rowHoverBgColor", type: "string", default: "\"\"", required: false, description: "行悬停背景色（建议传 CSS 变量）" },
    { name: "pagination", type: "PaginationProps", default: "{ total: 0, pageSize: 5, align: \"right\", ... }", required: false, description: "内建分页配置" },
    { name: "adaptive", type: "boolean", default: "false", required: false, description: "是否自动撑满剩余视口高度" },
    { name: "adaptiveConfig", type: "AdaptiveConfig", default: "{ offsetBottom: 96, fixHeader: true, timeout: 60, zIndex: 3 }", required: false, description: "自适应高度配置" },
    { name: "locale", type: "DefaultLanguage | Language", default: "\"\"", required: false, description: "表格内置语言包（其余 ElTable Props 全量透传）" }
  ],
  events: [
    { name: "page-size-change", payload: "number", description: "每页条数变化" },
    { name: "page-current-change", payload: "number", description: "页码变化" },
    { name: "selection-change", payload: "any[]", description: "多选变化" }
  ],
  slots: [
    { name: "operation", description: "操作列插槽" },
    { name: "动态插槽（由 column.slot 指定）", description: "自定义列渲染" }
  ],
  tokens: ["var(--el-table-header-bg-color)", "var(--el-bg-color)", "var(--el-color-primary)"],
  a11y: "继承 ElTable 语义化 <table> 结构；操作列纯图标按钮需补齐 aria-label 或 tooltip。",
  do: ["与 PureTableBar 搭配构建标准 CRUD 列表页", "优先使用 adaptive 自适应视口高度"],
  dont: ["不要在表格外部再重复包裹一套手动 ElPagination 与 resize 监听"],
  example: `<script setup lang="ts">
const dataList = [{ id: 1, name: "示例条目" }];
const columns = [
  { label: "ID", prop: "id", width: 80 },
  { label: "名称", prop: "name" }
];
</script>

<template>
  <pure-table :data="dataList" :columns="columns" adaptive border />
</template>`
};
