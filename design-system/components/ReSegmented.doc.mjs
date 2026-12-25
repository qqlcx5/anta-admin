export default {
  name: "ReSegmented",
  targetName: "AtSegmented",
  migrationStatus: "pending",
  category: "forms",
  globalRegistered: false,
  path: "src/components/ReSegmented",
  exports: ["ReSegmented"],
  summary: "分段控制器组件，支持图标、Tooltip、禁用态、块级拉伸与暗色模式（.anta-segmented）。",
  props: [
    { name: "options", type: "Array<OptionsType>", default: "[]", required: false, description: "分段选项数组（label、icon、iconAttrs、value、disabled、tip）" },
    { name: "modelValue", type: "number | string", default: "\"0\"", required: false, description: "当前选中索引（传 number 类型时为响应式受控）" },
    { name: "block", type: "boolean", default: "false", required: false, description: "是否撑满父容器宽度" },
    { name: "size", type: "\"small\" | \"default\" | \"large\"", default: "undefined", required: false, description: "控件尺寸" },
    { name: "disabled", type: "boolean", default: "false", required: false, description: "是否全局禁用" },
    { name: "resize", type: "boolean", default: "false", required: false, description: "内容变化时是否监听容器尺寸重算滑块" }
  ],
  events: [
    { name: "update:modelValue", payload: "number", description: "受控模式下更新选中索引" },
    { name: "change", payload: "{ index, option }", description: "选中项变更时触发" }
  ],
  slots: [],
  tokens: [".anta-segmented", ".anta-segmented-item-selected", "var(--el-color-primary)"],
  a11y: "建议补充 role=\"radiogroup\" / role=\"radio\" 与左右方向键切换支持。",
  do: ["使用 v-model 绑定 number 索引实现受控切换", "图标字段使用 useRenderIcon 兼容格式"],
  dont: ["不要把非 number 值当作受控 v-model 传入"],
  example: `<script setup lang="ts">
import { ref } from "vue";
import ReSegmented, { type OptionsType } from "@/components/ReSegmented";

const active = ref(0);
const options: OptionsType[] = [
  { label: "日", value: "day" },
  { label: "周", value: "week" },
  { label: "月", value: "month" }
];
</script>

<template>
  <ReSegmented v-model="active" :options="options" />
</template>`
};
