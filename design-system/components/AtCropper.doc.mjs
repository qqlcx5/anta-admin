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
  "summary": "零外部依赖的 Canvas 图片裁剪组件。",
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
    "直接从 @/components/AtCropper 引入单文件组件使用"
  ],
  "dont": [
    "禁止为单组件引入额外多 UI 库适配层或状态总线"
  ],
  "example": "<AtCropper />"
};
