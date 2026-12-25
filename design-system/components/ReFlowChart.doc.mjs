export default {
  name: "ReFlowChart",
  targetName: "AtFlowChart",
  migrationStatus: "pending",
  category: "visualization",
  globalRegistered: false,
  path: "src/components/ReFlowChart",
  exports: ["Control", "NodePanel", "DataDialog"],
  summary: "基于 LogicFlow 的流程图辅助组件集，含画布工具栏（Control）、节点拖拽面板（NodePanel）与 JSON 数据弹窗（DataDialog）。",
  props: [
    { name: "lf", type: "LogicFlow | null", default: "null", required: false, description: "Control / NodePanel 绑定的 LogicFlow 实例" },
    { name: "nodeList", type: "Array<any> | null", default: "null", required: false, description: "NodePanel 左侧可拖拽节点清单" },
    { name: "graphData", type: "Record<string, any>", default: "undefined", required: false, description: "DataDialog 展示的图数据对象" }
  ],
  events: [
    { name: "catData", payload: "void", description: "Control 点击查看数据时触发" }
  ],
  slots: [],
  tokens: ["dark:text-bg_color"],
  a11y: "画布工具栏按钮应提供 title / aria-label；拖拽节点需兼容非鼠标交互场景说明。",
  do: ["与 @logicflow/core 实例协同使用"],
  dont: ["不要在未初始化 lf 实例时调用 NodePanel 拖拽事件"],
  example: `<script setup lang="ts">
import { ref } from "vue";
import { Control, NodePanel } from "@/components/ReFlowChart";

const lf = ref(null);
</script>

<template>
  <div class="relative h-[500px]">
    <Control :lf="lf" />
    <NodePanel :lf="lf" :node-list="[]" />
  </div>
</template>`
};
