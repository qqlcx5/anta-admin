export default {
  "name": "AtCaptcha",
  "targetName": "AtCaptcha",
  "migrationStatus": "aligned",
  "category": "interaction",
  "globalRegistered": false,
  "path": "src/components/AtCaptcha",
  "exports": [
    "AtSliderCaptcha",
    "AtSliderRotateCaptcha",
    "AtSliderTranslateCaptcha",
    "AtPointSelectionCaptcha"
  ],
  "summary": "全套 4 种验证码组件（滑块 / 旋转 / 拼图平移 / 点选），零重抽象、原生 Canvas + Lucide。",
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
    "直接从 @/components/AtCaptcha 引入单组件使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走 --el-* 与 Tailwind 语义 Token"
  ],
  "example": "<AtSliderCaptcha />"
};
