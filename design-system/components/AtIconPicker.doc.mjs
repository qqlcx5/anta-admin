export default {
  "name": "AtIconPicker",
  "targetName": "AtIconPicker",
  "migrationStatus": "aligned",
  "category": "form",
  "globalRegistered": false,
  "path": "src/components/AtIconPicker",
  "exports": [
    "IconPicker"
  ],
  "summary": "分页式 Iconify 图标选择器（已取代 ReIcon/IconSelect），内置关键词防抖搜索、图标集远程拉取缓存与 SVG 列表模式，默认 prefix 为 ep。",
  "props": [
    {
      "name": "prefix",
      "type": "string",
      "default": "\"ep\"",
      "required": false,
      "description": "Iconify 图标集前缀"
    },
    {
      "name": "pageSize",
      "type": "number",
      "default": "36",
      "required": false,
      "description": "每页展示数量"
    },
    {
      "name": "autoFetchApi",
      "type": "boolean",
      "default": "true",
      "required": false,
      "description": "是否自动拉取在线图标列表"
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
    "新代码统一从 @/components/AtIconPicker 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<IconPicker v-model=\"icon\" prefix=\"ep\" />"
};
