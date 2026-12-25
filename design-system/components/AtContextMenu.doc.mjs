export default {
  "name": "AtContextMenu",
  "targetName": "AtContextMenu",
  "migrationStatus": "aligned",
  "category": "navigation",
  "globalRegistered": false,
  "path": "src/components/AtContextMenu",
  "exports": [
    "AtContextMenu"
  ],
  "summary": "基于 Reka UI ContextMenu 的无障碍右键菜单组件。",
  "props": [],
  "events": [],
  "slots": [],
  "tokens": [
    "var(--el-color-primary)",
    "var(--el-bg-color)",
    "var(--el-text-color-primary)",
    "var(--el-border-color-light)"
  ],
  "a11y": "底层基于 Reka UI 原语与 WAI-ARIA 语义。",
  "do": [
    "直接从 @/components/AtContextMenu 引入单组件使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走 --el-* 与 Tailwind 语义 Token"
  ],
  "example": "<AtContextMenu />"
};
