export default {
  name: "ReSelector",
  targetName: "AtSelector",
  migrationStatus: "pending",
  category: "forms",
  globalRegistered: false,
  path: "src/components/ReSelector",
  exports: ["ReSelector"],
  summary: "区间滑块/刻度点选择器组件，支持回显与禁用态。",
  props: [
    { name: "HsKey", type: "number | string", default: "0", required: false, description: "实例键（源码中 `Number || String` 写法待审计修复为 `[Number, String]`）" },
    { name: "disabled", type: "boolean", default: "false", required: false, description: "是否禁用" },
    { name: "value", type: "number", default: "0", required: false, description: "当前值" },
    { name: "max", type: "number[]", default: "[1..10]", required: false, description: "刻度数组" },
    { name: "echo", type: "number[]", default: "[]", required: false, description: "回显起止索引（长度须为 2）" }
  ],
  events: [
    { name: "selectedVal", payload: "Record<string, any>", description: "选中区间变化时触发" }
  ],
  slots: [],
  tokens: ["var(--el-color-primary)"],
  a11y: "当前为纯鼠标刻度点交互，后续重构建议补充键盘操作与 aria-valuenow。",
  do: ["传入长度固定为 2 的 echo 索引数组回显"],
  dont: ["不要在迁移前向 HsKey 依赖字符串运行时校验"],
  example: `<script setup lang="ts">
import { ReSelector } from "@/components/ReSelector";
</script>

<template>
  <ReSelector :echo="[1, 4]" @selected-val="val => console.info(val)" />
</template>`
};
