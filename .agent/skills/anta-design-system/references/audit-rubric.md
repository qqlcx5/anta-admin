# Anta Admin 组件审计评分细则（Component Audit Rubric）

适配 Vue 3 + Element Plus + Tailwind CSS v4 + `AGENTS.md` 规范的 11 维度加权质量评分体系。

## 权重与维度定义（总权重 100）

| 章节 | Key | 维度 | 权重 | 检查重点 |
| :--- | :--- | :--- | ---: | :--- |
| §1 | `accessibility` | 无障碍（Accessibility） | 16 | `aria-*`、`role`、`alt`、`tabindex`、键盘交互（避免仅鼠标可点的 `div`/`span`） |
| §2 | `theming` | 主题与 Token（Theming） | 14 | 使用 `--anta-*` / `--el-*` / Tailwind `@theme` 语义 Token，暗色适配，避免硬编码色值 |
| §3 | `publicApi` | 公共 API 与契约 | 14 | 统一 `index.ts` 入口、完整 TS Props 类型、无无效 Vue Prop 写法（如 `Number \|\| String`） |
| §4 | `behavior` | 行为与状态 | 12 | loading/disabled/error/empty 状态、定时器/监听器卸载清理、严禁直接修改 props |
| §5a | `designStatic` | 设计规范（静态） | 6 | `!important` 控制、Vue `<style scoped>` 隔离、圆角与层级规范 |
| §5b | `designRendered` | 设计规范（渲染/人工评审） | 4 | 截图/实机视觉审查（默认 `null`，待人工评审回填；重跑 `audit --write` 会自动保留已有分值） |
| §6 | `testing` | 测试覆盖 | 8 | 存在对应 `*.spec.*` / `*.test.*` 组件契约测试 |
| §7 | `codeHealth` | 代码健康（Vue 3 & TS） | 8 | `<script setup lang="ts">` / TSX、控制 `any`、`v-html`/`innerHTML` 安全消毒、零 `console.log`、禁 `withInstall` |
| §8 | `docs` | 文档与规范 | 8 | `design-system/components/<Name>.doc.mjs` 完整度（简介、Props、示例、Do/Don't）及组件 `README.md` |
| §9 | `i18n` | 国际化与 RTL | 4 | 接入 `$t` / `useI18n` / `transformI18n`，减少硬编码中文 UI 文案 |
| §10 | `responsive` | 响应式与触控 | 4 | 弹性布局/断点适配，避免大尺寸固定像素宽度（`>= 400px`）造成窄屏溢出 |
| §11 | `lifecycle` | 生命周期与品牌对齐 | 2 | 零历史品牌残留、零旧图标别名导出、无独立 `iconfont`、与 `At*` 命名对齐进度 |

## 计分规则

1. 每个适用维度按 **1–5 分** 打分。
2. 若某维度标记为不适用（`null`，如纯装饰/权限包装组件或尚未进行人工视觉评审的 `§5b`），该维度权重自动剔除，其余适用维度**按比例归一化至 0–100 分**：
   $$\text{Score} = \text{round}\left(\frac{\sum_{i \in \text{active}} (\text{score}_i / 5) \times w_i}{\sum_{i \in \text{active}} w_i} \times 100\right)$$
3. 等级映射：
   - **A**：90–100
   - **B**：80–89
   - **C**：70–79
   - **D**：60–69
   - **F**：< 60
4. **Blocking（阻塞项）**：缺少 `index.ts` 入口、无效 Vue Prop 类型声明、缺少 `*.doc.mjs`、出现已废除的 `withInstall` 等问题会标记为 `blocking`。存在阻塞项的组件不应视为“已通过晋升/迁移验收”。

## 台账文件

- 持久化台账：`design-system/component-scores.json`
- 更新命令：`pnpm ds audit --write`
- 单组件检查：`pnpm ds audit --component <Name>`
