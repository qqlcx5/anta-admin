export default {
  name: "ReAuth",
  targetName: "AtAuth",
  migrationStatus: "pending",
  category: "permissions",
  globalRegistered: true,
  path: "src/components/ReAuth",
  exports: ["Auth"],
  summary: "基于路由级按钮权限（hasAuth）的条件渲染组件，已全局注册为 <Auth>。",
  props: [
    {
      name: "value",
      type: "string | string[]",
      default: "[]",
      required: false,
      description: "所需按钮权限标识或标识数组"
    }
  ],
  events: [],
  slots: [
    { name: "default", description: "拥有权限时渲染的子节点" }
  ],
  tokens: [],
  a11y: "无权限时直接返回 null，不产生不可操作的占位节点。",
  auditHints: { nonInteractive: true, naSections: ["theming", "responsive"] },
  do: ["直接使用全局注册的 <Auth value=\"btn_add\">", "与 v-auth 指令二选一保持页面风格统一"],
  dont: ["不要仅靠 CSS display:none 隐藏受权限保护的操作按钮"],
  example: `<template>
  <Auth value="btn_add">
    <el-button type="primary">新增</el-button>
  </Auth>
</template>`
};
