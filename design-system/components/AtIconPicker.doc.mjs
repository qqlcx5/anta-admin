export default {
  "name": "AtIconPicker",
  "targetName": "AtIconPicker",
  "migrationStatus": "aligned",
  "category": "form",
  "globalRegistered": false,
  "path": "src/components/AtIconPicker",
  "exports": [
    "AtIconPicker"
  ],
  "summary": "增强版 Iconify 图标选择器，支持 Lucide / EP / RI / 本地 svg: 前缀切换、防抖搜索与分页。",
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
    "直接从 @/components/AtIconPicker 引入单组件使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走 --el-* 与 Tailwind 语义 Token"
  ],
  "example": "<AtIconPicker />"
};
