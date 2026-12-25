export default {
  "name": "AtPage",
  "targetName": "AtPage",
  "migrationStatus": "aligned",
  "category": "layout",
  "globalRegistered": false,
  "path": "src/components/AtPage",
  "exports": [
    "Page"
  ],
  "summary": "标准后台页面容器，支持标题/描述栏、固定底部工具条与自适应视口高度（autoContentHeight）。",
  "props": [
    {
      "name": "title",
      "type": "string",
      "required": false,
      "description": "页面标题"
    },
    {
      "name": "description",
      "type": "string",
      "required": false,
      "description": "页面描述"
    },
    {
      "name": "autoContentHeight",
      "type": "boolean",
      "default": "false",
      "required": false,
      "description": "内容区自动占满剩余高度"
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
    "新代码统一从 @/components/AtPage 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<Page title=\"用户管理\" auto-content-height>内容</Page>"
};
