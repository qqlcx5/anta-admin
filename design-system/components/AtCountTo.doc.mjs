export default {
  "name": "AtCountTo",
  "targetName": "AtCountTo",
  "migrationStatus": "aligned",
  "category": "data-display",
  "globalRegistered": false,
  "path": "src/components/AtCountTo",
  "exports": [
    "AtCountTo",
    "TransitionPresetsKeys"
  ],
  "summary": "基于 @vueuse/core useTransition 的高性能数字滚动动画组件（已取代 ReCountTo），支持千分位分隔符、小数位、前后缀与自定义缓动曲线。",
  "props": [
    {
      "name": "startVal",
      "type": "number",
      "default": "0",
      "required": false,
      "description": "起始数值"
    },
    {
      "name": "endVal",
      "type": "number",
      "required": true,
      "description": "目标数值"
    },
    {
      "name": "duration",
      "type": "number",
      "default": "2000",
      "required": false,
      "description": "动画时长（ms）"
    },
    {
      "name": "decimals",
      "type": "number",
      "default": "0",
      "required": false,
      "description": "小数位数"
    },
    {
      "name": "separator",
      "type": "string",
      "default": "\",\"",
      "required": false,
      "description": "千分位分隔符"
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
    "新代码统一从 @/components/AtCountTo 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<AtCountTo prefix=\"$\" :start-val=\"0\" :end-val=\"12800\" :decimals=\"2\" />"
};
