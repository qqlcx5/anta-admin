export default {
  "name": "AtColPage",
  "targetName": "AtColPage",
  "migrationStatus": "aligned",
  "category": "layout",
  "globalRegistered": false,
  "path": "src/components/AtColPage",
  "exports": [
    "ColPage"
  ],
  "summary": "可拖拽调整比例的左右双栏页面容器，内置左侧折叠、最小/最大宽度限制与分隔线控制。",
  "props": [
    {
      "name": "leftWidth",
      "type": "number",
      "default": "30",
      "required": false,
      "description": "左侧宽度百分比"
    },
    {
      "name": "rightWidth",
      "type": "number",
      "default": "70",
      "required": false,
      "description": "右侧宽度百分比"
    },
    {
      "name": "resizable",
      "type": "boolean",
      "default": "true",
      "required": false,
      "description": "是否允许拖拽调宽"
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
    "新代码统一从 @/components/AtColPage 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<ColPage :left-width=\"25\" :right-width=\"75\"><template #left>左侧</template>右侧</ColPage>"
};
