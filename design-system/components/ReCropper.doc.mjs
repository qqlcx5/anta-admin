export default {
  name: "ReCropper",
  targetName: "AtCropper",
  migrationStatus: "pending",
  category: "media",
  globalRegistered: false,
  path: "src/components/ReCropper",
  exports: ["ReCropper"],
  summary: "基于 Cropper.js 的图片裁剪组件，支持圆形/矩形裁剪与右键功能菜单。",
  props: [
    { name: "src", type: "string", default: "—", required: true, description: "待裁剪图片地址" },
    { name: "alt", type: "string", default: "undefined", required: false, description: "图片替代文本" },
    { name: "circled", type: "boolean", default: "false", required: false, description: "是否启用圆形裁剪预览" },
    { name: "isClose", type: "boolean", default: "true", required: false, description: "点击裁剪区是否关闭右键菜单" },
    { name: "realTimePreview", type: "boolean", default: "true", required: false, description: "是否实时输出裁剪结果" },
    { name: "height", type: "string | number", default: "\"360px\"", required: false, description: "裁剪区高度" },
    { name: "crossorigin", type: "\"\" | \"anonymous\" | \"use-credentials\"", default: "undefined", required: false, description: "图片跨域策略" }
  ],
  events: [
    { name: "cropper", payload: "{ base64, blob, info }", description: "裁剪变化时输出最新图像数据" },
    { name: "readied", payload: "Cropper", description: "裁剪器初始化完成时触发" }
  ],
  slots: [],
  tokens: ["var(--el-color-primary)"],
  a11y: "务必传入语义化的 alt 文案；右键操作菜单建议补充显式按钮入口。",
  do: ["传入明确 alt 与跨域策略 crossorigin=\"anonymous\"（如涉 CDN 图片）"],
  dont: ["不要忽略裁剪结果体积限制直接上传大图 base64"],
  example: `<script setup lang="ts">
import { ReCropper } from "@/components/ReCropper";

function onCropper(payload: { base64: string; blob: Blob }) {
  console.info(payload.blob.size);
}
</script>

<template>
  <ReCropper src="/avatar.png" alt="用户头像" circled @cropper="onCropper" />
</template>`
};
