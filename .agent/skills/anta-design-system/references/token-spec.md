# Anta Admin Design Token 与主题规范

本项目以 **CSS 自定义属性 + Element Plus 主题变量 + Tailwind CSS v4 `@theme`** 作为唯一样式令牌体系，由 `scripts/anta-ds/lib/registry.mjs` 实时从 `src/style/` 解析，绝不维护两份过期副本。

## 真实源文件

- `src/style/index.scss`：全局 `:root` 自定义 Token（`--anta-transition-duration`、`--anta-border-color`、`--anta-switch-off-color`、`--anta-theme-*`）
- `src/style/theme.scss`：8 套菜单/导航主题（`html[data-theme="<name>"]`）：`light`、`default`、`saucePurple`、`pink`、`dusk`、`volcano`、`mingQing`、`auroraGreen`
- `src/style/dark.scss`：`html.dark` 暗色模式变量覆盖（含 Element Plus dark css-vars 与 `--anta-border-color` / `--anta-switch-off-color`）
- `src/style/tailwind.css`：Tailwind v4 `@theme` 语义映射与 `@utility` 工具类（`flex-c`、`flex-ac`、`flex-bc`、`navbar-bg-hover`、`animate-scale-bounce`）
- `src/style/element-plus.scss`：Element Plus 与 `.anta-dialog` / `.anta-message` / `.anta-popper` / `.anta-scrollbar` 样式收敛

## 业务代码使用优先级

1. **Tailwind v4 语义类**（首选）：`bg-bg_color`、`text-primary`、`text-text_color_primary`、`text-text_color_regular`、`flex-c`、`flex-bc`。
2. **Tailwind v4 变量简写**：使用 `bg-(--el-color-primary-light-9)`、`border-(--anta-border-color)`（遵循 `eslint-plugin-better-tailwindcss` 规范，不写冗长的 `[var(...)]`）。
3. **SCSS/CSS 变量**：`var(--anta-*)`（项目自定义）与 `var(--el-*)`（Element Plus 语义变量）。
4. **禁止事项**：
   - 禁止在业务组件或模板中写死 `#fff`、`#000`、`#333`、`#409eff` 等字面色值。
   - 新增项目级 CSS 变量必须使用 `--anta-` 小写前缀。
   - 改动视觉样式必须同时验证亮色（`light` / `default`）与暗色（`html.dark`）。

## 实时查看命令

```bash
pnpm ds theme
pnpm ds theme auroraGreen
pnpm ds theme --json
```
