# 上游同步状态记录

## 与上游“仅改名”的实际架构差异

`anta-admin` 相对上游 `vue-pure-admin` **并非仅做了品牌重命名**，还已完成以下架构重构（且 `AGENTS.md` 明确禁止回退或重新引入历史品牌）：

- **依赖本地化**：已移除 `@pureadmin/utils`、`@pureadmin/descriptions`、`@pureadmin/table`，改由本地 `src/utils`（含 `lodash-es`）、`src/components/ReDescriptions`、`src/components/RePureTable` 实现。
- **组件与图标体系重构**：已移除 `withInstall` 以及 `IconifyIconOffline`、`IconifyIconOnline`、`FontIcon`（含 `iconfont`），统一使用 `AtIcon` 与全局组件注册。
- **文档与静态资源替换**：已替换静态资源（`public/logo.png` 等）并重写 `README.md`，移除了 `CHANGELOG*.md` 与 `README.en-US.md`。

因此每次同步**不得**重新引入 `@pureadmin/*` 依赖、旧图标组件、`withInstall` 或上游文档，也**不得**覆盖 `anta-admin` 的仓库信息、品牌文案及本地化改动（如 `build/info.ts`、`build/optimize.ts`、`index.html`、`public/platform-config.json`、`tsconfig.json`、`src/main.ts`、`src/views/about/index.vue`、`src/utils/*`）。

## 最近一次同步

- **上游仓库**：`https://github.com/pure-admin/vue-pure-admin.git`
- **已同步上游提交**：`02d4399`（`2026-12-08`，`chore: 更新 vue-waterfall-plugin-next 至 v3 版本`）
- **当前项目提交（anta-admin）**：`b7a7537`（`2026-12-26`，`chore: 升级项目依赖并优化构建脚本警告输出`）
- **上一基线提交（anta-admin）**：`3813bfb`（`2026-09-17`）

### 本次已迁移内容

- **工程配置**：`pnpm-workspace.yaml`（`permissions.vue-virtual-scroller.skills: false`）。（注：`.github/`、`.dockerignore`、`.nvmrc`、`Dockerfile`、`.husky/` 已在 `1f0462f` / `b7a7537` 主动移除，后续同步不再恢复。）
- **依赖与脚本**：`package.json` 同步上游版本（含 `intro.js` v8、`vditor` v4、`vue-waterfall-plugin-next` v3、`wavesurfer.js` v8、`@vueuse/core` v15、`stylelint` v18、`cssnano` v10、`boxen` v9、`unplugin-icons` v24、`vite-plugin-router-warn` v3、`@types/node` v26 等），移除 `@types/intro.js`，`scripts` 增加 `--no-warnings`，`engines.node >=22.22.3`。
- **源码修复与适配**：
  - `src/layout/components/lay-content/index.vue`（`layout.value` 判断修复）
  - `src/layout/hooks/useDataThemeChange.ts`（`async onReset` 与 `resetRouter` 顺序）
  - `src/store/modules/user.ts`（`async logOut` 与 `resetRouter` 顺序）
  - `src/style/dark.scss`（`#{color.adjust(...)}` Sass 插值）
  - `src/views/able/wavesurfer/index.vue`（`wavesurfer.js` v8：`ref<WaveSurfer | null>(null)` + `getDuration()`）
  - `src/views/components/selector.vue`（`div v-for` 包裹与 `#header` 位置，保留 `anta-admin` 链接）
  - `src/views/components/waterfall/index.vue`（`vue-waterfall-plugin-next` v3：`#item` → `#default`）
  - `src/views/guide/index.vue`（`intro.js` v8：`intro()` → `intro.tour()`）
  - `src/views/markdown/components/Vditor.vue`（`vditor` v4：`rose-pine` → `github-dark`）
  - `types/global-components.d.ts`（新增 `Auth`、`Perms` 全局类型声明）
- **工具链兼容修复**：
  - `build/utils.ts`（默认导入 `package.json` 消除 Vite `configLoader: 'native'` 警告）
  - `src/utils/tools.ts`（按 Prettier 3.10 换行）

## 长期排除项（不得回退）

- **排除的上游依赖**：`@pureadmin/utils`、`@pureadmin/descriptions`、`@pureadmin/table`
- **保留的本地依赖**：`lodash-es`、`@types/lodash-es`
- **保留的本地模块与资源**：`src/utils/*`、`src/components/ReDescriptions/*`、`src/components/RePureTable/*`、`src/components/ReIcon/src/AtIcon.vue`、`public/{apple-touch-icon,favicon,logo}.png`、`README.md`、`AGENTS.md`
- **跳过恢复的上游文件**：`.github/`、`.dockerignore`、`.nvmrc`、`Dockerfile`、`.husky/`、`CHANGELOG*.md`、`README.en-US.md`、`public/logo.svg`、`src/assets/iconfont/*`、`src/components/ReIcon/src/{iconfont,iconifyIconOffline,iconifyIconOnline}.ts`

## 已知环境提示

- `pnpm@12.3.4` 暂不识别 `pnpm-workspace.yaml` 中的 `permissions` 字段并会输出警告，不影响安装。
- 本地 Node 版本（`v24.14.1`）满足 `engines.node >=22.22.3`。
