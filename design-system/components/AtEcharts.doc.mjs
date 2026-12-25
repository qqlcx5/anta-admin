export default {
  "name": "AtEcharts",
  "targetName": "AtEcharts",
  "migrationStatus": "aligned",
  "category": "data-display",
  "globalRegistered": false,
  "path": "src/components/AtEcharts",
  "exports": [
    "EchartsUI",
    "useEcharts",
    "echarts"
  ],
  "summary": "ECharts 6 响应式图表封装，提供 <EchartsUI /> 容器与 useEcharts() Hook，自动跟随容器尺寸与亮/暗色主题切换重绘。",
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
    "新代码统一从 @/components/AtEcharts 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "const chartRef = ref(); const { renderEcharts } = useEcharts(chartRef);"
};
