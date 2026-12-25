export default {
  "name": "AtEcharts",
  "targetName": "AtEcharts",
  "migrationStatus": "aligned",
  "category": "data-display",
  "globalRegistered": false,
  "path": "src/components/AtEcharts",
  "exports": [
    "AtEcharts"
  ],
  "summary": "基于主项目 echarts 实例的单文件自适应图表组件，自动监听 Resize 与 html.dark。",
  "props": [],
  "events": [],
  "slots": [],
  "tokens": [
    "var(--el-color-primary)",
    "var(--el-bg-color)",
    "var(--el-text-color-primary)",
    "var(--el-border-color-light)"
  ],
  "a11y": "直接继承 Element Plus 原生键盘与语义可访问性。",
  "do": [
    "直接从 @/components/AtEcharts 引入单文件组件使用"
  ],
  "dont": [
    "禁止为单组件引入额外多 UI 库适配层或状态总线"
  ],
  "example": "<AtEcharts />"
};
