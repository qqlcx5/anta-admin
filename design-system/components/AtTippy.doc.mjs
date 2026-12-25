export default {
  "name": "AtTippy",
  "targetName": "AtTippy",
  "migrationStatus": "aligned",
  "category": "feedback",
  "globalRegistered": false,
  "path": "src/components/AtTippy",
  "exports": [
    "Tippy",
    "initTippy"
  ],
  "summary": "vue-tippy 主题自适应包装组件与初始化工具，自动跟随 html.dark 切换亮/暗色主题。",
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
    "新代码统一从 @/components/AtTippy 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<Tippy content=\"提示文案\"><button>悬停</button></Tippy>"
};
