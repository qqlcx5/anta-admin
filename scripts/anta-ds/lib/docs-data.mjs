import fs from "node:fs";
import path from "node:path";
import {
  SKILL_DIR,
  parseThemesAndTokens,
  loadTemplates
} from "./registry.mjs";

function readIfExists(filePath) {
  return fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8").trim() : "";
}

export const DOC_TOPICS = [
  {
    id: "overview",
    title: "Anta Design System 总览",
    summary: "Anta Admin 的设计系统架构、CLI/MCP 入口、单一事实源原则。"
  },
  {
    id: "tokens",
    title: "Design Tokens 规范",
    summary: "现有 --anta-*、--el-* 与 Tailwind v4 @theme Token 清单与使用约束。"
  },
  {
    id: "theming",
    title: "多主题与暗色模式",
    summary: "8 套 data-theme 主题变量与 html.dark 暗色覆盖机制。"
  },
  {
    id: "icons",
    title: "统一图标体系（AtIcon / useRenderIcon）",
    summary: "全站唯一图标心智模型、支持格式、安全过滤与禁区。"
  },
  {
    id: "templates",
    title: "页面与区块模板规范",
    summary: "新页面从模板起手的标准流程与现有模板索引。"
  },
  {
    id: "conventions",
    title: "品牌与研发规范",
    summary: "At 前缀、anta 小写前缀、零历史残留、单一心智模型。"
  },
  {
    id: "audit-rubric",
    title: "组件审计评分细则（11 维度）",
    summary: "加权评分规则（总权重 100）、N/A 重分配、A–F 等级与阻塞项。"
  },
  {
    id: "migration",
    title: "组件前缀迁移路线（Re* → At*）",
    summary: "现有组件目录暂未重命名时的对齐原则与分阶段迁移策略。"
  }
];

export async function getDocTopic(topicId) {
  const meta = DOC_TOPICS.find(t => t.id === topicId);
  if (!meta) return null;

  let content = "";
  switch (topicId) {
    case "overview":
      content = [
        "# Anta Design System 总览",
        "",
        "基于 Vue 3 + Element Plus + Tailwind CSS v4 + TypeScript 构建的 Agent-Ready 设计系统周边体系。",
        "",
        "## 核心原则",
        "- 单一事实源：组件规范位于 `design-system/components/*.doc.mjs`，主题与 Token 直接从 `src/style/` 实时解析。",
        "- 模板优先：新页面从 `pnpm ds template <name> --scaffold <target>` 起手，而非空白文件拼装。",
        "- 先查后写：写任何组件代码前先执行 `pnpm ds component <Name>` 或调用 MCP 工具 `anta_component`。",
        "- 持续治理：`pnpm ds doctor` 检查一致性与品牌规范，`pnpm ds audit --write` 更新组件质量台账。"
      ].join("\n");
      break;
    case "tokens": {
      const ref = readIfExists(path.join(SKILL_DIR, "references/token-spec.md"));
      const parsed = parseThemesAndTokens();
      content = [
        ref,
        "",
        "## 实时解析结果（`src/style/`）",
        `- 主题数量：${parsed.themes.length}（${parsed.themes.map(t => t.name).join(", ")}）`,
        `- \`:root\` 自定义 Token：${parsed.rootTokens.length} 项`,
        `- \`html.dark\` \`--anta-*\` Token：${parsed.darkTokens.length} 项`,
        `- Tailwind \`@theme\` 映射：${parsed.tailwindTokens.map(t => t.name).join(", ")}`,
        `- Tailwind \`@utility\` 工具类：${parsed.tailwindUtilities.join(", ")}`
      ].join("\n");
      break;
    }
    case "theming": {
      const parsed = parseThemesAndTokens();
      const lines = [
        "# 多主题与暗色模式",
        "",
        "主题通过 `html[data-theme=\"<name>\"]` 驱动，暗色模式通过 `html.dark` 叠加 Element Plus dark CSS variables。",
        "",
        "## 可用主题"
      ];
      for (const theme of parsed.themes) {
        lines.push(`- \`${theme.name}\`（${theme.label}）：${theme.tokens.length} 个 \`--anta-theme-*\` 变量`);
      }
      lines.push(
        "",
        "## 规则",
        "- 业务样式禁止写死黑白灰或品牌色 hex，优先使用 `bg-bg_color`、`text-primary`、`text-text_color_primary`、`text-text_color_regular` 或 `var(--el-*)` / `var(--anta-*)`。",
        "- 自定义覆盖必须同时检查亮色与 `html.dark` 两种模式。"
      );
      content = lines.join("\n");
      break;
    }
    case "icons":
      content = [
        "# 统一图标体系（AtIcon / useRenderIcon）",
        "",
        "全站仅允许一种图标心智模型：`AtIcon`（模板中使用）与 `useRenderIcon`（脚本/属性/render 函数中使用）。",
        "",
        "## 推荐导入",
        "- 模板内：`<AtIcon icon=\"ri:search-line\" :size=\"16\" />`（已全局注册，无需手动导入）。",
        "- 按钮/菜单/JSX 属性：`import { useRenderIcon } from \"@/components/ReIcon\";` + `:icon=\"useRenderIcon('ep:refresh')\"` 或传入 `~icons/*` 组件。",
        "",
        "## 支持格式",
        "- Iconify 标识符（如 `ep:edit`、`ri:search-line`，自动兼容 `/` 写法）。",
        "- `unplugin-icons` 本地按需组件（如 `import Refresh from \"~icons/ep/refresh\"`）。",
        "- Vue 组件、VNode、原始 `<svg>` 字符串（内置 XSS 过滤）、图片 URL。",
        "",
        "## 禁区",
        "- 禁止重新引入已废除的旧图标方案、独立 `iconfont` 字体文件或手动拼接未过滤的 `v-html` SVG。"
      ].join("\n");
      break;
    case "templates": {
      const templates = await loadTemplates();
      const lines = [
        "# 页面与区块模板规范",
        "",
        "新建后台页面时，优先从以下模板脚手架起手：",
        ""
      ];
      for (const tpl of templates) {
        lines.push(`- \`${tpl.name}\`（${tpl.category}）：${tpl.title} — ${tpl.summary}`);
      }
      lines.push(
        "",
        "## 使用方式",
        "- 列表：`pnpm ds template --list`",
        "- 查看：`pnpm ds template <name>`",
        "- 生成：`pnpm ds template <name> --scaffold src/views/your-module`"
      );
      content = lines.join("\n");
      break;
    }
    case "conventions":
      content = [
        "# 品牌与研发规范",
        "",
        "1. 品牌名：`Anta`，产品名：`Anta Admin`。",
        "2. 前缀规范：新建/迁移组件统一 `At` 前缀；locales key、CSS 变量、Storage key 统一 `anta` 小写前缀。",
        "3. 零历史残留：代码、注释、文案、文档链接中禁止出现历史品牌名或旧别名。",
        "4. 单一心智模型：同一功能只保留一种标准实现（如统一使用 `AtIcon` / `useRenderIcon`、`AtDescriptions`、`AtTable`）。",
        "5. 不为历史兜底，但必须先告知：不留兼容垫片与双轨制，结构变更前先与用户确认。"
      ].join("\n");
      break;
    case "audit-rubric":
      content = readIfExists(path.join(SKILL_DIR, "references/audit-rubric.md"));
      break;
    case "migration":
      content = [
        "# 组件前缀迁移路线（Re* → At*）",
        "",
        "当前阶段原则：**暂不动 `src/components/` 代码**，设计系统清单如实反映真实目录与导出，避免虚构不存在的 API。",
        "",
        "## 建议分阶段迁移",
        "1. 阶段一（高频基础组件）：`ReIcon` → `AtIcon`、`RePureTable` → `AtTable`、`RePureTableBar` → `AtTableBar`、`ReDescriptions` → `AtDescriptions`、`ReDialog` → `AtDialog`、`ReDrawer` → `AtDrawer`。",
        "2. 阶段二（交互与权限）：`ReAuth` → `AtAuth`、`RePerms` → `AtPerms`、`ReSegmented` → `AtSegmented`、`ReText` → `AtText`、`ReCol` → `AtCol`。",
        "3. 阶段三（业务/媒体组件）：按使用频次迁移其余组件，同步清除旧别名导出并更新 `*.doc.mjs` 与 `llms*.txt`。",
        "",
        "每完成一个组件迁移，立即执行 `pnpm ds audit --write && pnpm ds generate && pnpm ds doctor`。"
      ].join("\n");
      break;
  }

  return {
    ...meta,
    content
  };
}
