export default {
  "name": "AtEllipsisText",
  "targetName": "AtEllipsisText",
  "migrationStatus": "aligned",
  "category": "data-display",
  "globalRegistered": false,
  "path": "src/components/AtEllipsisText",
  "exports": [
    "AtEllipsisText"
  ],
  "summary": "基于 ElTooltip + ResizeObserver 的单文件溢出省略文本组件。",
  "props": [],
  "events": [],
  "slots": [],
  "tokens": [
    "var(--el-color-primary)",
    "var(--el-bg-color)",
    "var(--el-text-color-primary)",
    "var(--el-border-color-light)"
  ],
  "a11y": "直接继承 Element Plus 原生键盘与语义可访问性。",
  "do": [
    "直接从 @/components/AtEllipsisText 引入单文件组件使用"
  ],
  "dont": [
    "禁止为单组件引入额外多 UI 库适配层或状态总线"
  ],
  "example": "<AtEllipsisText />"
};
