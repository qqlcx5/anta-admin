export default {
  "name": "AtSegmented",
  "targetName": "AtSegmented",
  "migrationStatus": "aligned",
  "category": "navigation",
  "globalRegistered": false,
  "path": "src/components/AtSegmented",
  "exports": [
    "AtSegmented"
  ],
  "summary": "统一分段控制器（已取代 ReSegmented），兼容 tabs 与 options（含 icon、tip、disabled、block、size、change 事件）双模式。",
  "props": [
    {
      "name": "options",
      "type": "OptionsType[]",
      "default": "[]",
      "required": false,
      "description": "选项列表"
    },
    {
      "name": "tabs",
      "type": "SegmentedItem[]",
      "default": "[]",
      "required": false,
      "description": "标签列表"
    },
    {
      "name": "size",
      "type": "\"small\" | \"default\" | \"large\"",
      "default": "\"default\"",
      "required": false,
      "description": "控件尺寸"
    },
    {
      "name": "block",
      "type": "boolean",
      "default": "false",
      "required": false,
      "description": "是否占满宽度"
    }
  ],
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
    "新代码统一从 @/components/AtSegmented 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<AtSegmented v-model=\"val\" :options=\"[{ label: \"日\" }, { label: \"周\" }]\" />"
};
