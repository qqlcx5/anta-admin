export default {
  name: "ReTreeLine",
  targetName: "AtTreeLine",
  migrationStatus: "pending",
  category: "data-display",
  globalRegistered: false,
  path: "src/components/ReTreeLine",
  exports: ["default (ReTreeLine)"],
  summary: "为 Element Plus ElTree 与 ElTreeV2 绘制层级连接线的节点渲染组件。",
  props: [
    { name: "node", type: "TreeNode", default: "—", required: true, description: "ElTree / ElTreeV2 节点对象" },
    { name: "data", type: "TreeNodeData", default: "undefined", required: false, description: "节点原始数据" },
    { name: "treeData", type: "TreeData", default: "[]", required: false, description: "使用 ElTreeV2 时必传完整树数据" },
    { name: "indent", type: "number", default: "16", required: false, description: "层级缩进（px）" },
    { name: "showLabelLine", type: "boolean", default: "true", required: false, description: "是否绘制标签右侧连接横线" }
  ],
  events: [],
  slots: [
    { name: "default", description: "完全自定义节点 label 区域" },
    { name: "node-label", description: "横线左侧标签插槽" },
    { name: "after-node-label", description: "横线右侧附加插槽" }
  ],
  tokens: ["var(--el-border-color)"],
  a11y: "连接线仅作视觉引导，节点文本语义由 ElTree 负责。",
  auditHints: { nonInteractive: true, naSections: ["i18n"] },
  do: ["配合 ElTreeV2 时务必传入 treeData"],
  dont: ["不要给纯连接线 span 添加点击交互"],
  example: `<script setup lang="ts">
import ReTreeLine from "@/components/ReTreeLine";
</script>

<template>
  <el-tree :data="[]">
    <template #default="{ node, data }">
      <ReTreeLine :node="node" :data="data" />
    </template>
  </el-tree>
</template>`
};
