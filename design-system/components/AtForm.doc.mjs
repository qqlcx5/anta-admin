export default {
  "name": "AtForm",
  "targetName": "AtForm",
  "migrationStatus": "aligned",
  "category": "form",
  "globalRegistered": false,
  "path": "src/components/AtForm",
  "exports": [
    "AtForm"
  ],
  "summary": "基于 Element Plus ElForm 的单文件配置化表单，支持内置控件、异步选项 api、动态 show 联动与折叠查询栏。",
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
    "直接从 @/components/AtForm 引入单文件组件使用"
  ],
  "dont": [
    "禁止为单组件引入额外多 UI 库适配层或状态总线"
  ],
  "example": "<AtForm />"
};
