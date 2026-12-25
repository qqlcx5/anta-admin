export default {
  "name": "AtTiptap",
  "targetName": "AtTiptap",
  "migrationStatus": "aligned",
  "category": "form",
  "globalRegistered": false,
  "path": "src/components/AtTiptap",
  "exports": [
    "Tiptap",
    "TiptapPreview"
  ],
  "summary": "基于 Tiptap v3 的富文本编辑器与只读预览组件，内置标题、列表、引用、链接、图片上传、文字高亮/颜色、对齐与撤销重做工具栏。",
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
    "新代码统一从 @/components/AtTiptap 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<Tiptap v-model=\"html\" />"
};
