export default {
  "name": "AtLoading",
  "targetName": "AtLoading",
  "migrationStatus": "aligned",
  "category": "feedback",
  "globalRegistered": false,
  "path": "src/components/AtLoading",
  "exports": [
    "AtLoading"
  ],
  "summary": "双形态加载遮罩组件（dots 四点旋转 / cube 方块弹跳）。",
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
    "直接从 @/components/AtLoading 引入单组件使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走 --el-* 与 Tailwind 语义 Token"
  ],
  "example": "<AtLoading />"
};
