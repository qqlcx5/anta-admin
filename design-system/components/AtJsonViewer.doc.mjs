export default {
  "name": "AtJsonViewer",
  "targetName": "AtJsonViewer",
  "migrationStatus": "aligned",
  "category": "data-display",
  "globalRegistered": false,
  "path": "src/components/AtJsonViewer",
  "exports": [
    "JsonViewer"
  ],
  "summary": "基于 vue-json-pretty 的 JSON 格式化查看器，支持节点展开/折叠、一键复制与亮/暗色主题同步。",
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
    "新代码统一从 @/components/AtJsonViewer 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<JsonViewer :value=\"data\" copyable boxed />"
};
