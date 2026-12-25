export const templates = [
  {
    name: "list-crud",
    title: "标准 CRUD 列表页",
    category: "page",
    summary: "搜索表单 + PureTableBar/PureTable 工具栏与表格 + 分页 + addDialog 新增/编辑弹框 + 权限按钮。",
    components: ["RePureTableBar", "RePureTable", "ReDialog", "ReIcon", "ReAuth"],
    files: [
      "design-system/templates/list-crud/index.vue",
      "design-system/templates/list-crud/form.vue"
    ]
  },
  {
    name: "detail-drawer",
    title: "详情抽屉展示页",
    category: "block",
    summary: "搭配 addDrawer 与 AntaDescriptions 的记录详情抽屉模板，支持状态标签与快捷操作。",
    components: ["ReDrawer", "ReDescriptions", "ReIcon", "ReText"],
    files: ["design-system/templates/detail-drawer/index.vue"]
  },
  {
    name: "settings-page",
    title: "分栏设置中心页",
    category: "page",
    summary: "左侧分组导航 + 右侧 ElForm 配置表单，适配亮色/暗色与响应式窄屏。",
    components: ["ReIcon", "ReSegmented"],
    files: ["design-system/templates/settings-page/index.vue"]
  },
  {
    name: "dashboard-overview",
    title: "仪表盘概览页",
    category: "page",
    summary: "KPI 统计卡片（ReNormalCountTo）+ 图表占位区 + 最近动态列表。",
    components: ["ReCountTo", "ReIcon", "ReText"],
    files: ["design-system/templates/dashboard-overview/index.vue"]
  },
  {
    name: "login-page",
    title: "响应式登录页骨架",
    category: "page",
    summary: "居中卡片登录布局 + ElForm 校验 + ReImageVerify 图形验证码位 + 暗色适配。",
    components: ["ReIcon", "ReImageVerify"],
    files: ["design-system/templates/login-page/index.vue"]
  }
];
