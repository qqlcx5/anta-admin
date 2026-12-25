export default {
  "name": "AtBlocks",
  "targetName": "AtBlocks",
  "migrationStatus": "aligned",
  "category": "layout",
  "globalRegistered": false,
  "path": "src/components/AtBlocks",
  "exports": [
    "About",
    "AuthenticationLogin",
    "AuthenticationRegister",
    "AuthenticationCodeLogin",
    "AuthenticationForgetPassword",
    "AuthenticationQrCodeLogin",
    "AuthenticationDingdingLogin",
    "AnalysisOverview",
    "AnalysisChartCard",
    "AnalysisChartsTabs",
    "WorkbenchHeader",
    "WorkbenchProject",
    "WorkbenchQuickNav",
    "WorkbenchTodo",
    "WorkbenchTrends",
    "Fallback",
    "Profile",
    "ProfileBaseSetting",
    "ProfilePasswordSetting",
    "ProfileNotificationSetting",
    "ProfileSecuritySetting"
  ],
  "summary": "开箱即用的业务区块组件集，涵盖关于页（About）、认证页（Login/Register/QR/SMS/ForgetPassword）、仪表盘（Analysis/Workbench）、异常缺省页（Fallback）与个人中心（Profile）。",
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
    "新代码统一从 @/components/AtBlocks 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<Fallback status=\"404\" />"
};
