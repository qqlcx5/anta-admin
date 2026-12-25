export default {
  "name": "AtMotion",
  "targetName": "AtMotion",
  "migrationStatus": "aligned",
  "category": "interaction",
  "globalRegistered": false,
  "path": "src/components/AtMotion",
  "exports": [
    "Motion",
    "MotionGroup",
    "MotionDirective",
    "MotionPlugin"
  ],
  "summary": "基于 @vueuse/motion 的动效组件与类型统一导出入口。",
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
    "新代码统一从 @/components/AtMotion 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<Motion :initial=\"{ opacity: 0 }\" :enter=\"{ opacity: 1 }\" />"
};
