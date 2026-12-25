export default {
  "name": "AtCollapsible",
  "targetName": "AtCollapsible",
  "migrationStatus": "aligned",
  "category": "data-display",
  "globalRegistered": false,
  "path": "src/components/AtCollapsible",
  "exports": [
    "AtCollapsible"
  ],
  "summary": "基于 Reka UI Collapsible 的平滑折叠面板组件。",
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
    "直接从 @/components/AtCollapsible 引入单组件使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走 --el-* 与 Tailwind 语义 Token"
  ],
  "example": "<AtCollapsible />"
};
