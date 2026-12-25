export default {
  name: "ReIcon",
  targetName: "AtIcon",
  migrationStatus: "partial",
  category: "foundations",
  globalRegistered: true,
  path: "src/components/ReIcon",
  exports: ["AtIcon", "useRenderIcon", "IconSelect"],
  legacyAliasNote: "源码 index.ts 中仍保留旧图标别名导出（IconifyIconOffline/IconifyIconOnline/FontIcon），待组件迁移阶段清除；新代码仅允许使用 AtIcon 与 useRenderIcon。",
  summary: "全站统一图标体系：模板组件 <AtIcon>、脚本/属性渲染 Hook useRenderIcon()（内置 SVG XSS 过滤与组件缓存）以及图标选择器 <IconSelect>。",
  props: [
    { name: "icon", type: "string | Component | VNode", default: "undefined", required: false, description: "Iconify 标识（如 ep:edit、ri:search-line，兼容斜杠写法）、Vue 组件、原始 <svg> 或图片 URL" },
    { name: "size", type: "number | string", default: "undefined", required: false, description: "图标尺寸（数值按 px 处理）" },
    { name: "color", type: "string", default: "undefined", required: false, description: "图标颜色（建议传 CSS 变量）" },
    { name: "inline", type: "boolean", default: "false", required: false, description: "是否以 inline-flex 居中内联展示" },
    { name: "rotate", type: "number | string", default: "undefined", required: false, description: "旋转角度（如 90、180）" }
  ],
  events: [],
  slots: [],
  imperativeApi: [
    { name: "useRenderIcon(icon, attrs?)", description: "统一图标渲染函数，返回可传给 ElButton :icon、菜单或 JSX 的 Vue Component" }
  ],
  tokens: ["var(--el-color-primary)", "currentColor"],
  a11y: "纯装饰图标建议在外层按钮补充 aria-label；SVG 字符串经过 sanitizeSvg() XSS 消毒。",
  do: ["模板统一使用全局注册的 <AtIcon icon=\"ri:search-line\" />", "按钮/菜单 :icon 属性统一使用 useRenderIcon()", "高频图标优先使用 ~icons/* 按需导入组件"],
  dont: ["禁止使用任何旧图标别名导出或引入独立 iconfont 字体文件", "禁止直接用 v-html 渲染未过滤的 SVG 字符串"],
  example: `<script setup lang="ts">
import { useRenderIcon } from "@/components/ReIcon";
import Refresh from "~icons/ep/refresh";
</script>

<template>
  <AtIcon icon="ri:search-line" :size="18" inline />
  <el-button type="primary" :icon="useRenderIcon(Refresh)">刷新</el-button>
</template>`
};
