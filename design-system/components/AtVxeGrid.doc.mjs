export default {
  "name": "AtVxeGrid",
  "targetName": "AtVxeGrid",
  "migrationStatus": "aligned",
  "category": "data-display",
  "globalRegistered": false,
  "path": "src/components/AtVxeGrid",
  "exports": [
    "AtVxeGrid"
  ],
  "summary": "基于 vxe-table 4.24+ 的单文件表格封装，可选内置 AtForm 搜索栏与 proxyQuery 异步分页。",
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
    "直接从 @/components/AtVxeGrid 引入单文件组件使用"
  ],
  "dont": [
    "禁止为单组件引入额外多 UI 库适配层或状态总线"
  ],
  "example": "<AtVxeGrid />"
};
