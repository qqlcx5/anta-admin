export default {
  name: "ReAnimateSelector",
  targetName: "AtAnimateSelector",
  migrationStatus: "pending",
  category: "forms",
  globalRegistered: false,
  path: "src/components/ReAnimateSelector",
  exports: ["ReAnimateSelector"],
  summary: "基于 animate.css 的动画效果可视化选择器，支持关键词筛选与 v-model 双向绑定。",
  props: [
    {
      name: "placeholder",
      type: "string",
      default: "\"请选择动画\"",
      required: false,
      description: "选择器占位文案"
    },
    {
      name: "modelValue",
      type: "string",
      default: "undefined",
      required: false,
      description: "当前选中的 animate.css 类名（通过 defineModel 支持 v-model）"
    }
  ],
  events: [
    { name: "update:modelValue", payload: "string", description: "选中或清空动画时触发" }
  ],
  slots: [],
  tokens: ["var(--el-color-primary)", "hover:text-primary", "flex-c"],
  a11y: "建议为动画选项补充 keyboard focus 与 aria-label 以便键盘操作。",
  do: ["使用 v-model 绑定动画名称", "配合 Element Plus 表单项校验使用"],
  dont: ["不要在组件外重复维护全量 animate.css 名称数组"],
  example: `<script setup lang="ts">
import { ref } from "vue";
import { ReAnimateSelector } from "@/components/ReAnimateSelector";

const animate = ref("fadeIn");
</script>

<template>
  <ReAnimateSelector v-model="animate" placeholder="请选择入场动画" />
</template>`
};
