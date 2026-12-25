export default {
  "name": "AtEllipsisText",
  "targetName": "AtEllipsisText",
  "migrationStatus": "aligned",
  "category": "data-display",
  "globalRegistered": false,
  "path": "src/components/AtEllipsisText",
  "exports": [
    "AtEllipsisText"
  ],
  "summary": "智能文本省略与展开组件（已取代 ReText），基于 ResizeObserver 仅在真实溢出时展示 Tooltip，支持单行/多行截断与点击展开。",
  "props": [
    {
      "name": "line",
      "type": "number",
      "default": "1",
      "required": false,
      "description": "最大显示行数"
    },
    {
      "name": "expand",
      "type": "boolean",
      "default": "false",
      "required": false,
      "description": "是否支持点击展开"
    },
    {
      "name": "tooltip",
      "type": "boolean",
      "default": "true",
      "required": false,
      "description": "是否启用 Tooltip"
    },
    {
      "name": "tooltipWhenEllipsis",
      "type": "boolean",
      "default": "false",
      "required": false,
      "description": "仅在截断时显示 Tooltip"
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
    "新代码统一从 @/components/AtEllipsisText 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<AtEllipsisText :line=\"2\" tooltip-when-ellipsis>超长文本内容...</AtEllipsisText>"
};
