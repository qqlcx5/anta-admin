export default {
  name: "RePerms",
  targetName: "AtPerms",
  migrationStatus: "pending",
  category: "permissions",
  globalRegistered: true,
  path: "src/components/RePerms",
  exports: ["Perms"],
  summary: "基于角色权限字符串（hasPerms）的条件渲染组件，已全局注册为 <Perms>。",
  props: [
    { name: "value", type: "string | string[]", default: "[]", required: false, description: "所需权限码或权限码数组" }
  ],
  events: [],
  slots: [{ name: "default", description: "拥有权限时渲染的子节点" }],
  tokens: [],
  a11y: "无权限时直接返回 null，不产生空壳交互节点。",
  auditHints: { nonInteractive: true, naSections: ["theming", "responsive"] },
  do: ["直接使用全局注册的 <Perms value=\"user:edit\">"],
  dont: ["不要同时混用前端隐藏与无后端校验的敏感接口调用"],
  example: `<template>
  <Perms value="user:edit">
    <el-button link type="primary">编辑</el-button>
  </Perms>
</template>`
};
