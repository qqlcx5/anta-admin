export default {
  "name": "AtAlert",
  "targetName": "AtAlert",
  "migrationStatus": "aligned",
  "category": "feedback",
  "globalRegistered": false,
  "path": "src/components/AtAlert",
  "exports": [
    "AtAlertHost",
    "atAlert",
    "atConfirm",
    "atPrompt"
  ],
  "summary": "基于 Reka UI AlertDialog + Lucide 图标的命令式提示、确认与输入对话框。",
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
    "直接从 @/components/AtAlert 引入单组件使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走 --el-* 与 Tailwind 语义 Token"
  ],
  "example": "<AtAlertHost />"
};
