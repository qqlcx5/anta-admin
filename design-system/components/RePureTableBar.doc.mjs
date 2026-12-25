export default {
  name: "RePureTableBar",
  targetName: "AtTableBar",
  migrationStatus: "pending",
  category: "data-display",
  globalRegistered: false,
  path: "src/components/RePureTableBar",
  exports: ["PureTableBar"],
  summary: "搭配 PureTable 的工具栏组件，内置刷新、密度切换、列显隐/固定/拖拽排序、全屏与树表展开折叠。",
  props: [
    { name: "title", type: "string", default: "$t(\"tableBar.antaList\")", required: false, description: "工具栏左侧标题" },
    { name: "tableRef", type: "any", default: "undefined", required: false, description: "树形表格展开/折叠所需的表格 ref" },
    { name: "columns", type: "TableColumnList", default: "[]", required: false, description: "与 PureTable 同步的列配置数组" },
    { name: "isExpandAll", type: "boolean", default: "true", required: false, description: "树表默认是否全展开" },
    { name: "tableKey", type: "string | number", default: "\"0\"", required: false, description: "同页多表格实例唯一标识" }
  ],
  events: [
    { name: "refresh", payload: "void", description: "点击刷新按钮时触发" },
    { name: "fullscreen", payload: "boolean", description: "切换全屏状态时触发" }
  ],
  slots: [
    { name: "default", description: "作用域插槽 { size, dynamicColumns }，内嵌 <pure-table>" },
    { name: "title", description: "自定义标题区" },
    { name: "buttons", description: "右上角业务操作按钮区（如新增、导出）" }
  ],
  tokens: ["bg-bg_color", "var(--el-color-primary)"],
  a11y: "工具栏图标按钮附带 tooltip 提示；建议补充 keyboard focus 可见轮廓。",
  do: ["通过默认作用域插槽接收 { size, dynamicColumns } 透传给 <pure-table>"],
  dont: ["不要在 PureTableBar 外另写重复的列显示/密度工具条"],
  example: `<script setup lang="ts">
import { PureTableBar } from "@/components/RePureTableBar";
const columns = [{ label: "名称", prop: "name" }];
</script>

<template>
  <PureTableBar title="数据列表" :columns="columns" @refresh="() => {}">
    <template #default="{ size, dynamicColumns }">
      <pure-table :size="size" :columns="dynamicColumns" :data="[]" />
    </template>
  </PureTableBar>
</template>`
};
