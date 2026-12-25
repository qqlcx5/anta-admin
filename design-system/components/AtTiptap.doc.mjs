export default {
  "name": "AtTiptap",
  "targetName": "AtTiptap",
  "migrationStatus": "aligned",
  "category": "form",
  "globalRegistered": false,
  "path": "src/components/AtTiptap",
  "exports": [
    "AtTiptap"
  ],
  "summary": "基于 Tiptap v3 的单文件轻量富文本编辑器（ElMessageBox 插入链接/图片）。",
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
    "直接从 @/components/AtTiptap 引入单文件组件使用"
  ],
  "dont": [
    "禁止为单组件引入额外多 UI 库适配层或状态总线"
  ],
  "example": "<AtTiptap />"
};
