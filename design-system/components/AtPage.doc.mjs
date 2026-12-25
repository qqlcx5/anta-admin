export default {
  "name": "AtPage",
  "targetName": "AtPage",
  "migrationStatus": "aligned",
  "category": "layout",
  "globalRegistered": false,
  "path": "src/components/AtPage",
  "exports": [
    "AtPage"
  ],
  "summary": "简洁页面容器组件，含标题/描述/右侧操作/底部插槽与 autoContentHeight。",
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
    "直接从 @/components/AtPage 引入单组件使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走 --el-* 与 Tailwind 语义 Token"
  ],
  "example": "<AtPage />"
};
