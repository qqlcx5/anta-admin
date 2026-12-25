export default {
  name: "ReQrcode",
  targetName: "AtQrcode",
  migrationStatus: "pending",
  category: "data-display",
  globalRegistered: false,
  path: "src/components/ReQrcode",
  exports: ["ReQrcode"],
  summary: "基于 qrcode 的二维码组件，支持 canvas/img 输出、中心 Logo、失效遮罩与点击刷新。",
  props: [
    { name: "tag", type: "\"canvas\" | \"img\"", default: "\"canvas\"", required: false, description: "渲染标签（img 模式不支持 logo 嵌套）" },
    { name: "text", type: "string | Recordable[]", default: "null", required: false, description: "二维码内容" },
    { name: "options", type: "QRCodeRenderersOptions", default: "{}", required: false, description: "qrcode 库配置项" },
    { name: "width", type: "number", default: "200", required: false, description: "二维码尺寸（px）" },
    { name: "logo", type: "string | Partial<QrcodeLogo>", default: "\"\"", required: false, description: "中心 logo 地址或配置对象" },
    { name: "disabled", type: "boolean", default: "false", required: false, description: "是否标记为过期并展示遮罩" },
    { name: "disabledText", type: "string", default: "\"\"", required: false, description: "过期遮罩提示文本" }
  ],
  events: [
    { name: "done", payload: "string", description: "生成完成" },
    { name: "click", payload: "void", description: "点击二维码" },
    { name: "disabled-click", payload: "void", description: "过期状态下点击刷新" }
  ],
  slots: [],
  tokens: ["var(--el-bg-color)"],
  a11y: "为过期遮罩按钮提供键盘可聚焦能力与清晰文字提示。",
  do: ["涉及扫码登录时使用 disabled + disabledText + @disabled-click 处理过期刷新"],
  dont: ["不要在 tag=\"img\" 时传入 logo 配置"],
  example: `<script setup lang="ts">
import { ReQrcode } from "@/components/ReQrcode";
</script>

<template>
  <ReQrcode text="https://example.com" :width="180" />
</template>`
};
