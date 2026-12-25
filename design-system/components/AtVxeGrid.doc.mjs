export default {
  "name": "AtVxeGrid",
  "targetName": "AtVxeGrid",
  "migrationStatus": "aligned",
  "category": "data-display",
  "globalRegistered": false,
  "path": "src/components/AtVxeGrid",
  "exports": [
    "AtVxeGrid",
    "useAtVxeGrid",
    "setupAtVxeTable"
  ],
  "summary": "基于 vxe-table 4.24+ 与 vxe-pc-ui 4.21+ 的增强表格引擎（已取代 ReVxeTableBar），内置 AtForm 搜索栏联动、proxy 代理分页、工具栏刷新/缩放/列配置、虚拟滚动与暗色主题同步。",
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
    "新代码统一从 @/components/AtVxeGrid 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "const [Grid] = useAtVxeGrid({ gridOptions: { columns, proxyConfig } });"
};
