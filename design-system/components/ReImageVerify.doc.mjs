export default {
  name: "ReImageVerify",
  targetName: "AtImageVerify",
  migrationStatus: "pending",
  category: "forms",
  globalRegistered: false,
  path: "src/components/ReImageVerify",
  exports: ["ReImageVerify"],
  summary: "前端 Canvas 图形验证码组件，点击画布刷新并通过 v-model:code 同步当前验证码。",
  props: [
    { name: "code", type: "string", default: "\"\"", required: false, description: "双向绑定的验证码字符串（配合 v-model:code）" }
  ],
  events: [
    { name: "update:code", payload: "string", description: "生成或刷新验证码时同步输出" }
  ],
  slots: [],
  imperativeApi: [
    { name: "ref.getImgCode()", description: "手动刷新并重绘图形验证码" }
  ],
  tokens: [],
  a11y: "Canvas 验证码需补充 role=\"img\"、aria-label 与 keyboard Enter/Space 刷新支持。",
  do: ["仅用于演示或配合后端校验流程"],
  dont: ["不要在生产鉴权场景仅依赖前端 Canvas 验证码"],
  example: `<script setup lang="ts">
import { ref } from "vue";
import { ReImageVerify } from "@/components/ReImageVerify";

const imgCode = ref("");
</script>

<template>
  <ReImageVerify v-model:code="imgCode" />
</template>`
};
