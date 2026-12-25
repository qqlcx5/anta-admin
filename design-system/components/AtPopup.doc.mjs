export default {
  "name": "AtPopup",
  "targetName": "AtPopup",
  "migrationStatus": "aligned",
  "category": "feedback",
  "globalRegistered": false,
  "path": "src/components/AtPopup",
  "exports": [
    "AtModal",
    "AtModalHost",
    "useAtModal",
    "addModal",
    "closeModal",
    "updateModal",
    "closeAllModal",
    "AtDrawer",
    "AtDrawerHost",
    "useAtDrawer",
    "addDrawer",
    "closeDrawer",
    "updateDrawer",
    "closeAllDrawer",
    "alert",
    "confirm",
    "prompt",
    "clearAllAlerts"
  ],
  "summary": "统一弹窗、抽屉与 Alert 对话框体系（已取代 ReDialog 与 ReDrawer），支持 Hook 声明式（useAtModal/useAtDrawer）与命令式（addModal/addDrawer/alert/confirm/prompt）调用。",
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
    "新代码统一从 @/components/AtPopup 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "addModal({ title: \"编辑\", contentRenderer: () => h(MyForm) });"
};
