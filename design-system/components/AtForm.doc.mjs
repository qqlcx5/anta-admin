export default {
  "name": "AtForm",
  "targetName": "AtForm",
  "migrationStatus": "aligned",
  "category": "form",
  "globalRegistered": false,
  "path": "src/components/AtForm",
  "exports": [
    "useAtForm",
    "setupAtForm",
    "AtForm",
    "AtUseForm",
    "z"
  ],
  "summary": "基于 @tanstack/vue-form + Zod 的声明式表单引擎，支持动态联动（dependencies）、分组表单、数组字段、校验规则注册与 Element Plus 适配器（@/adapter/form）。",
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
    "新代码统一从 @/components/AtForm 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "const [Form, formApi] = useAtForm({ schema: [{ component: \"Input\", fieldName: \"name\", label: \"名称\" }] });"
};
