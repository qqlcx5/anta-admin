export default {
  "name": "AtCropper",
  "targetName": "AtCropper",
  "migrationStatus": "aligned",
  "category": "media",
  "globalRegistered": false,
  "path": "src/components/AtCropper",
  "exports": [
    "AtCropper"
  ],
  "summary": "零外部依赖的 Canvas 图片裁剪组件（已取代 ReCropper 与 ReCropperPreview），支持固定比例/自由裁剪、Retina 高清导出与 blob/base64 输出。",
  "props": [
    {
      "name": "img",
      "type": "string",
      "required": true,
      "description": "待裁剪图片地址或 DataURL"
    },
    {
      "name": "aspectRatio",
      "type": "string",
      "required": false,
      "description": "固定比例（如 1:1、16:9）"
    },
    {
      "name": "width",
      "type": "number",
      "default": "500",
      "required": false,
      "description": "容器最大宽度"
    },
    {
      "name": "height",
      "type": "number",
      "default": "400",
      "required": false,
      "description": "容器最大高度"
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
    "新代码统一从 @/components/AtCropper 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<AtCropper ref=\"cropRef\" :img=\"src\" aspect-ratio=\"1:1\" />"
};
