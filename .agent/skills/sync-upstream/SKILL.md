---
name: sync-upstream
description: >-
  将上游模板仓库（vue-pure-admin）的工程配置、依赖升级、Bug 修复与大版本 API 适配安全迁移至当前 anta-admin 项目，同时保留 Anta 品牌规范与本地化架构（不回退 @pureadmin/* 或旧图标组件）。当用户提到同步上游、迁移 vue-pure-admin 更新、拉取新工程配置并执行本 skill 时使用。
---

# 同步上游工程更新（Anta Admin）

按以下流程将上游新版本的工程变更、依赖升级、Bug 修复与 API 适配迁移到当前项目，并严格遵守根目录 `AGENTS.md` 规范。

## 前置约束（不可违反）

- **严禁覆盖本地架构重构**：不得重新引入 `@pureadmin/utils`、`@pureadmin/descriptions`、`@pureadmin/table`、`withInstall` 或 `IconifyIconOffline` / `IconifyIconOnline` / `FontIcon` / `iconfont`。
- **严禁恢复已主动移除的工程文件**：不得加回 `.github/`、`.dockerignore`、`.nvmrc`、`Dockerfile`、`.husky/`、`CHANGELOG*.md`、`README.en-US.md`、`public/logo.svg`（详见 [sync-state.md](./references/sync-state.md)）。
- **严禁覆盖品牌与仓库信息**：保留 `package.json` 的 `name`、`description`、`keywords`、`homepage`、`repository`、`bugs`、`author`、`lodash-es`、`@types/lodash-es`；保留 `anta-admin` 的 `README.md`、`public/*.png`、`build/info.ts`、`index.html`、`public/platform-config.json`、`src/views/about/index.vue`、`src/utils/*`、`src/components/ReDescriptions/*`、`src/components/RePureTable/*`、`src/components/ReIcon/src/AtIcon.vue`。
- **零历史兜底与先告知**：如本次迁移涉及需要破坏旧用法或存在架构冲突，先明确告知用户再行动；不要写兼容垫片或双轨代码。
- **不擅自操作 git 或删除目录**：除非用户明确要求，不执行 `git add` / `git commit` / `git reset`，也不删除用户克隆的上游目录（如 `./vue-pure-admin`）。

参考当前同步基线与排除清单：[sync-state.md](./references/sync-state.md)。

## 执行步骤

### 1. 确认上游目录与基线状态

1. 检查当前仓库状态与上游目录（默认 `./vue-pure-admin`）：
   ```bash
   git status -s && node -v && pnpm -v
   git -C vue-pure-admin log -n 5 --oneline --format="%h %ad %s" --date=short
   ```
2. 若 `./vue-pure-admin` 不存在，向用户确认上游仓库路径或本地克隆位置后再继续。
3. 读取 [sync-state.md](./references/sync-state.md)，对比当前上游 commit 与上次已同步 commit，确认是否有新更新。

### 2. 运行差异分析脚本

使用内置 Node.js 脚本（零依赖）[diff_upstream.mjs](./scripts/diff_upstream.mjs) 自动过滤已知品牌、本地替代模块与纯导入路径差异：

```bash
node .agent/skills/sync-upstream/scripts/diff_upstream.mjs --upstream vue-pure-admin
```

如果本地保留了上一次同步对应的上游快照目录，可额外传入 `--base <上次上游目录>` 做精确三方对比：

```bash
node .agent/skills/sync-upstream/scripts/diff_upstream.mjs --upstream vue-pure-admin --base <old_upstream_dir>
```

重点审查脚本输出的 5 个区块：
- **新增 / 删除文件**：只迁移真正的新功能/工程配置，跳过 `CHANGELOG*.md`、`README.en-US.md`、`public/logo.svg`、旧图标资源及已主动移除的 `.github/`、`.dockerignore`、`.nvmrc`、`Dockerfile`、`.husky/`。
- **`package.json` 差异**：逐项核对 `scripts`、`engines`、`dependencies`、`devDependencies`。遇到大版本升级（如 `major` 变更）时，务必在 `src/`、`build/` 中 `grep` 所有引用点核实破坏性变更。
- **工程配置差异**：检查 `pnpm-workspace.yaml`、`build/*`、`tsconfig.json`、`vite.config.ts`、`eslint.config.js`、`stylelint.config.js`、`postcss.config.js`、`commitlint.config.js`、`.lintstagedrc`、`.prettierrc.js`。
  - 注意：保留 `build/utils.ts` 的本地 `sum` / `formatBytes` 和默认 JSON 导入（兼容 Vite `configLoader: 'native'`），不要改回 `@pureadmin/utils` 或路径别名。
- **源码实质差异**：重点合入 Bug 修复、样式兼容（如 Sass 插值）及大版本 API 适配；保留 `anta-admin` 的仓库外链（`qqlcx5/anta-admin`）和 `AtIcon` / `anta-*` 前缀。
- **`types/global-components.d.ts`**：仅同步当前 `src/main.ts` 实际全局注册的组件（如 `Auth`、`Perms`），不要恢复已移除的旧图标组件声明。

### 3. 应用迁移变更

1. 先更新工程配置文件（如 `pnpm-workspace.yaml`、`eslint.config.js`、`stylelint.config.js`、`vite.config.ts` 等），不要恢复已主动移除的 `.github/`、`.dockerignore`、`.nvmrc`、`Dockerfile`、`.husky/`。
2. 更新 `package.json`：
   - 保留 `anta-admin` 元信息与 `lodash-es` / `@types/lodash-es`。
   - 排除 `@pureadmin/descriptions`、`@pureadmin/table`、`@pureadmin/utils`。
   - 同步上游 `scripts`、`engines` 及其他依赖版本（移除上游已废弃的 `@types/*`）。
3. 合入源码 Bug 修复与大版本 API 适配，确保不引入上游品牌链接或旧依赖导入。
4. 安装依赖以重新生成匹配当前 `package.json` 的 `pnpm-lock.yaml`（**不要**直接拷贝上游 `pnpm-lock.yaml`）：
   ```bash
   pnpm install
   ```

### 4. 验证与修复工具链兼容性

依次执行全套校验（`stylelint` 显式限定目录，避免扫描未跟踪的 `vue-pure-admin/`）：

```bash
pnpm typecheck
pnpm exec eslint --max-warnings 0 src mock build
pnpm exec stylelint "src/**/*.{css,scss,vue}" index.html
pnpm build
```

- 若新版本 `prettier` / `eslint` / `stylelint` / `vite` 产生格式报错或新配置警告，按最小改动修复后重跑对应检查直至全部退出码为 `0`。
- 对 `pnpm` 或 Node 版本不匹配产生的非阻塞警告，记录并在最终报告中告知用户。

### 5. 更新同步记录并汇报

1. 更新 [sync-state.md](./references/sync-state.md)，记录新的上游 commit SHA、提交日期、迁移文件摘要与关键依赖大版本变更。
2. 检查 `git status -s` 与 `git diff --stat`（不执行提交）。
3. 向用户简明汇报：
   - 上游新旧版本与实际迁移的文件/依赖清单；
   - 按 `AGENTS.md` 跳过的冲突项/排除项；
   - 各项校验结果与环境提示（如 `pnpm` 未知字段警告、Node 版本要求、未跟踪的 `vue-pure-admin/` 建议清理或加入 `.gitignore`、以及本次范围外发现的历史残留）。
