export default {
  name: "ReVxeTableBar",
  targetName: "AtVxeTableBar",
  migrationStatus: "pending",
  category: "data-display",
  globalRegistered: false,
  path: "src/components/ReVxeTableBar",
  exports: ["VxeTableBar"],
  summary: "配合 vxe-table 的表格工具栏组件，提供刷新、密度切换、列显隐/固定/拖拽排序与全屏。",
  props: [
    { name: "title", type: "string", default: "$t(\"tableBar.antaList\")", required: false, description: "工具栏左侧标题" },
    { name: "vxeTableRef", type: "any", default: "undefined", required: false, description: "vxe-table 实例 ref" },
    { name: "columns", type: "any[]", default: "[]", required: false, description: "列配置数组" },
    { name: "tree", type: "boolean", default: "false", required: false, description: "是否为树形列表" },
    { name: "isExpandAll", type: "boolean", default: "true", required: false, description: "树列表默认展开状态" },
    { name: "tableKey", type: "string | number", default: "\"0\"", required: false, description: "多实例唯一键" }
  ],
  events: [
    { name: "refresh", payload: "void", description: "点击刷新按钮" },
    { name: "fullscreen", payload: "boolean", description: "全屏切换" }
  ],
  slots: [
    { name: "default", description: "作用域插槽 { size, dynamicColumns }" },
    { name: "title", description: "自定义标题" },
    { name: "buttons", description: "右侧操作按钮" }
  ],
  tokens: ["bg-bg_color", "var(--el-color-primary)"],
  a11y: "工具栏图标按钮包含提示文案；建议确保键盘可聚焦与暗色对比度。",
  do: ["仅在使用 vxe-table 的高性能/大数据页搭配使用"],
  dont: ["常规管理列表优先使用 PureTable + PureTableBar，避免混用两套表格心智模型"],
  example: `<script setup lang="ts">
import { VxeTableBar } from "@/components/ReVxeTableBar";
</script>

<template>
  <VxeTableBar title="大数据列表" :columns="[]" @refresh="() => {}">
    <template #default="{ size }">
      <div :data-size="size">在此挂载 vxe-grid / vxe-table</div>
    </template>
  </VxeTableBar>
</template>`
};
