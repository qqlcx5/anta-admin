---
name: sync-upstream
description: >-
  通过 Git Vendor Branch（upstream-sync）与原生三方合并（zdiff3 + rerere）将上游模板仓库（vue-pure-admin）的工程配置、依赖升级、Bug 修复与大版本 API 适配同步至当前 anta-admin 项目，同时保留 Anta 核心架构与本地化改动。当用户提到同步上游、迁移 vue-pure-admin 更新或执行本 skill 时使用。
---

# 同步上游工程更新（Vendor Branch + 三方合并）

采用纯净供应商分支 `upstream-sync` + Git 原生三方合并，不再克隆上游到项目子目录，也不再使用正则过滤脚本。先阅读策略清单：[sync-state.md](./references/sync-state.md)。

## 前置约束

- **遵守 `AGENTS.md` 与 `sync-state.md` 中的 `keepOurs` 清单**：不得重新引入 `@pureadmin/utils`、`@pureadmin/descriptions`、`@pureadmin/table`、`withInstall` 或旧图标组件（`IconifyIconOffline`、`IconifyIconOnline`、`FontIcon`、`iconfont`）；不得恢复已主动移除的文件（`.github/`、`.dockerignore`、`.nvmrc`、`Dockerfile`、`.husky/`、`commitlint.config.js`、`.lintstagedrc`、`CHANGELOG*.md`、`README.en-US.md`、`public/logo.svg` 等）。
- **不再对上游演示页与 mock 改名**：保持上游 `mock/` 及非业务示例页的原命名（减少无意义冲突），不要再做批量 `pure*` → `anta*` 替换；确实用不到的演示页直接删除并加入 `keepOurs`。
- **不擅自推送或提交**：合并与验证完成后保留结果供用户核对，除非用户明确要求，不执行 `git commit` 或 `git push`。

## 执行步骤

### 1. 预检仓库状态

```bash
git status -s && git merge-base master upstream-sync && git rev-parse --short upstream-sync
git config --local merge.conflictStyle && git config --local rerere.enabled
```

- 确保工作区无未提交业务改动；确认 `upstream` remote 指向 `https://github.com/pure-admin/vue-pure-admin.git`。
- 若 `merge.conflictStyle` 不是 `zdiff3` 或 `rerere.enabled` 不是 `true`，先设置：
  ```bash
  git config --local merge.conflictStyle zdiff3
  git config --local rerere.enabled true
  ```

### 2. 更新纯净快照分支 `upstream-sync`

无需切换分支，也不污染 `master` 工作区；用临时目录与临时索引原子推进 `upstream-sync`：

```bash
git fetch --depth=1 upstream main
OLD_UP=$(git rev-parse upstream-sync)
NEW_SHA=$(git rev-parse --short FETCH_HEAD)
NEW_DATE=$(git show -s --format=%cs FETCH_HEAD)
TMP_DIR=$(mktemp -d)
IDX_DIR=$(mktemp -d)
trap 'rm -rf "$TMP_DIR" "$IDX_DIR"' EXIT
git archive --format=tar FETCH_HEAD | tar -x -C "$TMP_DIR"
GIT_DIR="$(git rev-parse --absolute-git-dir)" GIT_WORK_TREE="$TMP_DIR" GIT_INDEX_FILE="$IDX_DIR/index" git add -f -A -- .
TREE=$(GIT_INDEX_FILE="$IDX_DIR/index" git write-tree)
if [ "$TREE" = "$(git rev-parse upstream-sync^{tree})" ]; then
  echo "NO_UPSTREAM_CHANGES"
else
  NEW_UP=$(git commit-tree "$TREE" -p "$OLD_UP" -m "chore(upstream): snapshot vue-pure-admin@$NEW_SHA ($NEW_DATE)")
  git update-ref refs/heads/upstream-sync "$NEW_UP" "$OLD_UP"
  echo "UPDATED: $(echo "$OLD_UP" | cut -c1-7) -> $(git rev-parse --short upstream-sync) ($NEW_SHA $NEW_DATE)"
fi
```

若输出 `NO_UPSTREAM_CHANGES`，直接告知用户上游无新变更并结束。

### 3. 只看“上游真正改了什么”

```bash
git diff --stat "$OLD_UP..upstream-sync"
git diff "$OLD_UP..upstream-sync"
```

重点检查两件事：
1. `package.json` 是否有 **major（大版本）** 依赖升级；若有，在 `src/`、`build/` 中 `grep` 引用点，警惕合并零冲突但运行报错的“沉默破坏”。
2. 是否有文件触及 [sync-state.md](./references/sync-state.md) 的 `keepOurs` / `keepDeleted` 清单。

### 4. 执行三方合并并处理冲突

在 `master` 上发起可审阅的三方合并（不自动提交）：

```bash
git merge --no-commit --no-ff upstream-sync
```

按以下规则处理冲突与排除项：
- **命中 `keepDeleted` 的新增/修改冲突**：直接 `git rm -f -- <path>`（保持删除，不要恢复）。
- **命中 `keepOurs` 的修改冲突**：`git checkout --ours -- <path> && git add -- <path>`。
- **`pnpm-lock.yaml`**：不手工解冲突，直接保留 ours 后重跑 `pnpm install` 重新生成。
- **`package.json`**：保留 `anta-admin` 元信息、`lodash-es` / `@types/lodash-es`，排除 `@pureadmin/*`，同步其余依赖版本、脚本与 `engines`。
- **其余真实代码冲突**：结合 `zdiff3` 的共同祖先块（`|||||||`）精准合并；不要把上游 `mock/` 或示例页批量改名为 `anta*`。
- 若 `package.json` 有变动，执行 `pnpm install` 更新依赖与锁文件。

### 5. 验证工具链并更新记录

```bash
pnpm typecheck
pnpm exec eslint --max-warnings 0 src mock build
pnpm exec stylelint "src/**/*.{css,scss,vue}" index.html
pnpm build
```

- 若新版本 `prettier` / `eslint` / `stylelint` / `vite` 引入格式或配置警告，做最小修复并重跑对应检查直至通过。
- 更新 [sync-state.md](./references/sync-state.md) 中的 `lastSyncedUpstreamCommit`、`upstreamSyncBranchCommit` 与简要变更记录。
- 向用户汇报：上游新旧提交、实际合并文件与大版本升级项、按 `keepOurs`/`keepDeleted` 跳过项、校验结果与环境警告，提醒用户确认后自行提交 `master` 并推送 `master` 与 `upstream-sync`（也可视情况执行 `git merge --abort` 回退）。
