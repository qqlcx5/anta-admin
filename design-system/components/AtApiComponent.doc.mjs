export default {
  "name": "AtApiComponent",
  "targetName": "AtApiComponent",
  "migrationStatus": "aligned",
  "category": "form",
  "globalRegistered": false,
  "path": "src/components/AtApiComponent",
  "exports": [
    "ApiComponent"
  ],
  "summary": "远程 API 数据驱动包装组件，自动处理异步拉取、加载态、选项映射与缓存，配合 AtForm / Element Plus Select/TreeSelect 适配器使用。",
  "props": [
    {
      "name": "api",
      "type": "(arg?: any) => Promise<any>",
      "required": false,
      "description": "远程数据请求函数"
    },
    {
      "name": "component",
      "type": "Component",
      "required": true,
      "description": "被包装的目标基础组件"
    },
    {
      "name": "params",
      "type": "Record<string, any>",
      "required": false,
      "description": "请求参数"
    },
    {
      "name": "resultField",
      "type": "string",
      "required": false,
      "description": "响应列表字段路径"
    }
  ],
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
    "新代码统一从 @/components/AtApiComponent 导入使用"
  ],
  "dont": [
    "禁止硬编码黑白灰 hex，样式统一走语义化 CSS Token"
  ],
  "example": "<ApiComponent :component=\"ElSelectV2\" :api=\"fetchOptions\" />"
};
