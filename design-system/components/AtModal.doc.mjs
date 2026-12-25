export default {
  "name": "AtModal",
  "targetName": "AtModal",
  "migrationStatus": "aligned",
  "category": "feedback",
  "globalRegistered": false,
  "path": "src/components/AtModal",
  "exports": [
    "AtModal",
    "AtModalHost",
    "addModal",
    "closeModal",
    "updateModal",
    "closeAllModal"
  ],
  "summary": "基于 Reka UI Dialog 的弹窗组件，含毛玻璃遮罩、拖拽标题栏、全屏切换与异步确认。",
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
    "直接从 @/components/AtModal 引入单组件使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走 --el-* 与 Tailwind 语义 Token"
  ],
  "example": "<AtModal />"
};
