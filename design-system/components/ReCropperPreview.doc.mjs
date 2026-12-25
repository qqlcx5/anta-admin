export default {
  name: "ReCropperPreview",
  targetName: "AtCropperPreview",
  migrationStatus: "pending",
  category: "media",
  globalRegistered: false,
  path: "src/components/ReCropperPreview",
  exports: ["ReCropperPreview"],
  summary: "基于 ReCropper 与 ElPopover 的头像裁剪与实时预览组合组件。",
  props: [
    { name: "imgSrc", type: "string", default: "undefined", required: false, description: "待裁剪图片源地址" }
  ],
  events: [
    { name: "cropper", payload: "{ base64, blob, info }", description: "转发裁剪结果" }
  ],
  slots: [],
  tokens: ["flex-c"],
  a11y: "弹层预览图片应补充 alt 属性；注意弹窗关闭前调用 expose 的 hidePopover()。",
  do: ["在关闭外层弹框前调用 ref.hidePopover()"],
  dont: ["不要在无容器宽度的隐藏节点内直接挂载裁剪预览"],
  example: `<script setup lang="ts">
import { ref } from "vue";
import { ReCropperPreview } from "@/components/ReCropperPreview";

const previewRef = ref();
</script>

<template>
  <ReCropperPreview ref="previewRef" img-src="/avatar.png" />
</template>`
};
