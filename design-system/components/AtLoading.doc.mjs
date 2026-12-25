export default {
  "name": "AtLoading",
  "targetName": "AtLoading",
  "migrationStatus": "aligned",
  "category": "feedback",
  "globalRegistered": false,
  "path": "src/components/AtLoading",
  "exports": [
    "Loading",
    "Spinner",
    "registerLoadingDirective"
  ],
  "summary": "加载遮罩与 Spinner 组件集，提供 v-at-loading 与 v-spinning 指令（已避免覆盖 Element Plus 内置 v-loading）。",
  "props": [],
  "events": [],
  "slots": [],
  "tokens": [
    "hsl(var(--primary))",
    "hsl(var(--background))",
    "hsl(var(--foreground))",
    "hsl(var(--border))"
  ],
  "a11y": "遵循 Reka UI / WAI-ARIA 语义与键盘交互规范，兼顾亮色与 html.dark 对比度。",
  "do": [
    "新代码统一从 @/components/AtLoading 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<div v-at-loading=\"loading\">内容区域</div>"
};
