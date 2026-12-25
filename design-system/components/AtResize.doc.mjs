export default {
  "name": "AtResize",
  "targetName": "AtResize",
  "migrationStatus": "aligned",
  "category": "layout",
  "globalRegistered": false,
  "path": "src/components/AtResize",
  "exports": [
    "AtResize"
  ],
  "summary": "轻量级拖拽调整尺寸容器组件。",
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
    "新代码统一从 @/components/AtResize 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<AtResize>可调尺寸内容</AtResize>"
};
