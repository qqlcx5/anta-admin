# 上游同步策略与状态清单

## 同步锚点

- **上游仓库**：`upstream` → `https://github.com/pure-admin/vue-pure-admin.git`
- **供应商分支**：`upstream-sync`（当前快照提交：`d75e5f1`）
- **已同步上游提交**：`02d4399`（`2026-12-08`，`chore: 更新 vue-waterfall-plugin-next 至 v3 版本`）
- **共同祖先（merge-base）**：已通过 `git merge -s ours --allow-unrelated-histories` 锚定到 `master`
- **上游 mock / 示例页策略**：**A. 不再改名**（不再批量将 `pure*` 改为 `anta*`，用不到的直接删除并加入 `keepDeleted`）

## 与上游“仅改名”的实际架构差异

`anta-admin` 相对上游 `vue-pure-admin` **并非仅做了品牌重命名**，还已完成以下架构重构（且 `AGENTS.md` 明确禁止回退或重新引入历史品牌）：

- **依赖本地化**：已移除 `@pureadmin/utils`、`@pureadmin/descriptions`、`@pureadmin/table`，改由本地 `src/utils`（含 `lodash-es`）、`src/components/AtDescriptions`、`src/components/AtTable` 实现。
- **组件与图标体系重构**：已移除 `withInstall` 以及 `IconifyIconOffline`、`IconifyIconOnline`、`FontIcon`（含全仓 `iconfont` 字体包），统一使用 `AtIcon`、`AtDescriptions`、`AtTable` 与全局组件注册，无旧别名。
- **文档与静态资源替换**：已替换静态资源（`public/logo.png` 等）并重写 `README.md`，移除了 `CHANGELOG*.md` 与 `README.en-US.md`。

因此每次同步**不得**重新引入 `@pureadmin/*` 依赖、旧图标组件、`withInstall` 或上游文档，也**不得**覆盖 `anta-admin` 的仓库信息、品牌文案及本地化改动。

## `keepOurs` 清单（冲突时保留本地版本）

| 路径 | 长期分叉理由（Patch Note） |
| :--- | :--- |
| `package.json`（部分字段） | 保留 `anta-admin` 元信息与 `lodash-es`/`@types/lodash-es`，排除 `@pureadmin/*` |
| `build/info.ts` | Anta Admin 构建横幅文案，去除上游文档外链 |
| `build/optimize.ts` | 不预构建已移除的 `@pureadmin/utils` |
| `build/utils.ts` | 本地 `sum` / `formatBytes` 与默认 JSON 导入（消除 Vite native 警告） |
| `build/compress.ts` | 使用原生 `Array.isArray`，不引入 `@pureadmin/utils` |
| `build/plugins.ts` | 已移除 `iconfont`，无需 `removeConsole` 排除项 |
| `tsconfig.json` | 不声明已移除的 `@pureadmin/*/volar` 类型 |
| `types/global-components.d.ts` | 仅声明实际全局注册的组件（`AtIcon`、`AtDescriptions`、`AtTable`、`Auth`、`Perms`） |
| `index.html`、`public/platform-config.json`、`README.md`、`src/views/about/index.vue` | Anta 品牌文案、标题、`anta-responsive-` 命名空间与平台配置 |
| `src/main.ts` | 全局注册本地组件 `AtTable`、`AtDescriptions`、`AtIcon`，不引入 `@pureadmin/*` |
| `src/utils/*`、`src/components/AtDescriptions/*`、`src/components/AtTable/*`、`src/components/ReIcon/src/AtIcon.vue` | 本地替代实现与统一 `At*` / `anta-*` 命名心智模型 |
| `src/components/ReSplitPane/resizer.css`、`src/components/ReFlowChart/src/Control.vue` | 已剥离本地 `iconfont`，改用纯 CSS 与 `AtIcon` |
| `eslint.config.js` | 已移除 `src/**/iconfont/**` 忽略项 |
| `public/{apple-touch-icon,favicon,logo}.png` | Anta 品牌静态资源 |
| `AGENTS.md`、`.agent/` | 本仓库研发规范与 Skill |

## `keepDeleted` 清单（上游更新时保持删除，不恢复）

| 路径 | 长期分叉理由（Patch Note） |
| :--- | :--- |
| `.github/` | 已在 `1f0462f` 主动移除上游 issue 模板与 CI workflow |
| `.dockerignore`、`.nvmrc`、`Dockerfile` | 已在 `b7a7537` 主动移除 |
| `.husky/`、`commitlint.config.js`、`.lintstagedrc` | 已彻底移除 husky、lint-staged 与 commitlint 工具链 |
| `CHANGELOG*.md`、`README.en-US.md` | 不保留上游变更日志与英文文档 |
| `public/logo.svg` | 已替换为 Anta PNG 图标 |
| `src/assets/iconfont/*`、`src/components/ReSplitPane/iconfont/*`、`src/components/ReFlowChart/src/assets/iconfont/*`、`src/components/ReIcon/src/{iconfont,iconifyIconOffline,iconifyIconOnline}.ts` | 统一收口为 `AtIcon` / 纯 CSS，彻底移除旧图标方案与字体包 |

## 最近同步摘要

- **`02d4399`（`2026-12-08`，提交 `b7a7537`）**：
  - 工程：`pnpm-workspace.yaml` 新增 `permissions.vue-virtual-scroller.skills: false`；`package.json` 依赖升级（含 `intro.js` v8、`vditor` v4、`vue-waterfall-plugin-next` v3、`wavesurfer.js` v8、`@vueuse/core` v15、`stylelint` v18、`cssnano` v10、`boxen` v9、`unplugin-icons` v24、`vite-plugin-router-warn` v3、`@types/node` v26），移除 `@types/intro.js`，`scripts` 增加 `--no-warnings`，`engines.node >=22.22.3`。
  - 修复/适配：`lay-content/index.vue`、`useDataThemeChange.ts`、`user.ts`、`dark.scss`、`wavesurfer/index.vue`、`selector.vue`、`waterfall/index.vue`、`guide/index.vue`、`Vditor.vue`、`types/global-components.d.ts`、`build/utils.ts`、`src/utils/tools.ts`。

## 已知环境提示

- 本地 Node（`v24.14.1`）满足 `engines.node >=22.22.3`。
- `pnpm-workspace.yaml` 已移除当前 `pnpm@12.3.4` 不识别的 `permissions` 字段。
- `stylelint` 已锁定在 `^17.14.1`（与 `stylelint-order`、`stylelint-scss`、`stylelint-config-recommended-scss` 的 peer 依赖保持兼容）。
- `public/platform-config.json` 中 `MapConfigure.amapKey` 仍为上游公开示例 Key，正式上线前请替换为自有高德 Key。
