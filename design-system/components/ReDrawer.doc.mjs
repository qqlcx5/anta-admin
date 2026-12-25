export default {
  name: "ReDrawer",
  targetName: "AtDrawer",
  migrationStatus: "pending",
  category: "feedback",
  globalRegistered: true,
  path: "src/components/ReDrawer",
  exports: ["ReDrawer", "drawerStore", "addDrawer", "closeDrawer", "updateDrawer", "closeAllDrawer"],
  summary: "命令式全局抽屉系统，支持嵌套抽屉、自定义渲染器、方向控制与关闭拦截。",
  props: [
    { name: "visible", type: "boolean", default: "false", required: false, description: "抽屉显示状态（DrawerOptions）" },
    { name: "appendToBody", type: "boolean", default: "false", required: false, description: "嵌套抽屉必须为 true" },
    { name: "appendTo", type: "string", default: "\"body\"", required: false, description: "挂载目标节点选择器" },
    { name: "lockScroll", type: "boolean", default: "true", required: false, description: "是否锁定背景滚动" },
    { name: "closeOnClickModal", type: "boolean", default: "true", required: false, description: "点击遮罩是否关闭" },
    { name: "closeOnPressEscape", type: "boolean", default: "true", required: false, description: "按 ESC 是否关闭" },
    { name: "beforeClose", type: "(done) => void", default: "undefined", required: false, description: "关闭前拦截钩子" }
  ],
  events: [],
  slots: [],
  imperativeApi: [
    { name: "addDrawer(options)", description: "打开一个抽屉" },
    { name: "closeDrawer(options, index, args?)", description: "关闭指定索引的抽屉" },
    { name: "updateDrawer(value, key = \"title\", index = 0)", description: "动态更新抽屉属性" },
    { name: "closeAllDrawer()", description: "清空并关闭全部抽屉" }
  ],
  tokens: ["var(--el-bg-color)", "var(--anta-border-color)"],
  a11y: "支持 ESC 与点击遮罩关闭；详情抽屉建议包含明确标题与底部关闭/确认操作。",
  do: ["详情预览、复杂筛选面板优先使用 addDrawer"],
  dont: ["嵌套抽屉时不要遗漏 appendToBody: true"],
  example: `<script setup lang="ts">
import { h } from "vue";
import { addDrawer } from "@/components/ReDrawer";

function openDetail() {
  addDrawer({
    title: "记录详情",
    size: "42%",
    contentRenderer: () => h("p", "在此渲染 AntaDescriptions 或详情表单")
  });
}
</script>

<template>
  <el-button @click="openDetail">查看详情</el-button>
</template>`
};
