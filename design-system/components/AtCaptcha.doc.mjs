export default {
  "name": "AtCaptcha",
  "targetName": "AtCaptcha",
  "migrationStatus": "aligned",
  "category": "interaction",
  "globalRegistered": false,
  "path": "src/components/AtCaptcha",
  "exports": [
    "PointSelectionCaptcha",
    "PointSelectionCaptchaCard",
    "SliderCaptcha",
    "SliderRotateCaptcha",
    "SliderTranslateCaptcha"
  ],
  "summary": "人机验证组件集，内置点选验证码、滑块验证、旋转拼图验证与平移拼图验证，适配亮色/暗色主题。",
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
    "新代码统一从 @/components/AtCaptcha 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<SliderCaptcha @success=\"onVerified\" />"
};
