---
name: anta-design-system
description: >-
  Anta Admin（Vue 3 + Element Plus + Tailwind CSS v4 + TypeScript）的 Agent-Ready 设计系统技能。在新建或修改页面、封装/审计组件、使用图标/弹窗/表格/描述列表/主题 Token，或排查设计规范与历史残留时使用。
---

# Anta Design System（Agent-Ready 工作流）

本技能是 `anta-admin` 的设计系统单一入口，配套本地 CLI（`pnpm ds`）、stdio MCP Server（`pnpm ds mcp`）、结构化组件清单（`design-system/components/*.doc.mjs`）、页面模板库（`design-system/templates/`）与 11 维度组件审计台账（`design-system/component-scores.json`）。

## 强制执行流程（先查后写）

1. **新页面从模板起手**：先执行 `pnpm ds template --list`，优先基于模板脚手架生成代码（`pnpm ds template <name> --scaffold <targetDir>`），不要从空白文件自由发挥布局。
2. **用组件前先查真实契约**：执行 `pnpm ds search <query>` 或 `pnpm ds component <Name> [--props]`，严禁凭记忆编造不存在的 Props、Events、Slots 或导入路径。
3. **样式只走语义化 Token**：参考 [token-spec.md](./references/token-spec.md)，禁止硬编码黑白灰或品牌色 hex。优先使用 `bg-bg_color`、`text-primary`、`text-text_color_primary`、`text-text_color_regular`、`var(--el-*)`、`var(--anta-*)` 及 Tailwind v4 `bg-(--var)` 语法；改动必须兼顾亮色与 `html.dark`。
4. **统一图标心智模型**：模板使用全局 `<AtIcon icon="..." />`，脚本/按钮 `:icon` 使用 `useRenderIcon(...)`；禁止重新引入旧图标别名或独立 `iconfont` 资产。
5. **遵守品牌与零历史残留**：严格遵循 [AGENTS.md](../../../AGENTS.md)。当前阶段未重命名的组件目录（如 `ReIcon`、`ReDialog`）在清单中如实记录真实导出，新代码仅允许使用推荐出口（如 `AtIcon`、`useRenderIcon`、`AtDescriptions`、`AtTable`），禁止引入任何历史品牌别名。
6. **变更后跑体检与审计**：
   - 新增/修改组件规范或模板后：`pnpm ds generate`（刷新 `design-system/llms*.txt`）
   - 修改组件实现后：`pnpm ds audit --component <Name>`（全量更新台账用 `pnpm ds audit --write`）
   - 收尾检查：`pnpm ds doctor`

## 常用 CLI 命令（全部数据命令支持 `--json`）

```bash
pnpm ds manifest --json                       # 查看机器可读 CLI 契约
pnpm ds search table                          # 跨组件、模板、文档、主题检索
pnpm ds component ReIcon --props              # 仅查看真实 Props
pnpm ds component AtTable --audit             # 查看规范 + 实时 11 维度审计
pnpm ds template --list                       # 列出页面与区块模板
pnpm ds template list-crud --scaffold src/views/demo
pnpm ds docs tokens                           # 查看 Token 规范（含实时解析统计）
pnpm ds theme                                 # 实时解析 src/style/ 主题与变量
pnpm ds theme check                           # 校验全部主题键完整性与 :root/Tailwind 引用
pnpm ds theme create oceanBlue --label 海洋蓝 # 预览新主题 SCSS 块（加 --write 写入）
pnpm ds check-props                           # AST 校验源码 Props 与 *.doc.mjs 漂移
pnpm ds init --targets agents,mcp             # 幂等初始化 AGENTS.md 与 .mcp.json
pnpm ds doctor                                # 健康检查与品牌规范校验
pnpm ds audit --write                         # 全量审计并更新 component-scores.json
pnpm ds generate --check                      # 校验 llms.txt / llms-full.txt 是否过期
pnpm ds mcp                                   # 启动零依赖 stdio MCP Server
```

## MCP 接入示例（可选）

仓库根目录已提供 [`.mcp.json`](../../../.mcp.json)（也可通过 `pnpm ds init --targets mcp` 自动生成或合并）：

```json
{
  "mcpServers": {
    "anta-ds": {
      "command": "node",
      "args": ["scripts/anta-ds/mcp.mjs"]
    }
  }
}
```

暴露工具：`anta_search`、`anta_component`、`anta_template`、`anta_docs`、`anta_theme`（含 `check`/`create`）、`anta_check_props`、`anta_doctor`、`anta_audit`。

## 参考文档

- [11 维度组件审计评分细则](./references/audit-rubric.md)
- [Design Token 与主题规范](./references/token-spec.md)
- [LLM 精简索引](../../../design-system/llms.txt)
- [LLM 完整规范](../../../design-system/llms-full.txt)
