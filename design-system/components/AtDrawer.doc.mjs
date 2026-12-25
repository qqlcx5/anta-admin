export default {
  "name": "AtDrawer",
  "targetName": "AtDrawer",
  "migrationStatus": "aligned",
  "category": "feedback",
  "globalRegistered": false,
  "path": "src/components/AtDrawer",
  "exports": [
    "AtDrawer",
    "AtDrawerHost",
    "addDrawer",
    "closeDrawer",
    "updateDrawer",
    "closeAllDrawer"
  ],
  "summary": "基于 Reka UI Dialog 的四方向抽屉组件，支持声明式 v-model 与命令式 addDrawer。",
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
    "直接从 @/components/AtDrawer 引入单组件使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走 --el-* 与 Tailwind 语义 Token"
  ],
  "example": "<AtDrawer />"
};
