import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  LLMS_FULL_TXT_FILE,
  LLMS_TXT_FILE,
  loadComponentDocs,
  loadScoreLedger,
  loadTemplates,
  parseThemesAndTokens,
  toPosixRel
} from "./lib/registry.mjs";
import { DOC_TOPICS, getDocTopic } from "./lib/docs-data.mjs";
import { okEnvelope, parseArgs, printJson } from "./lib/json-envelope.mjs";

export async function buildLlmsTxt() {
  const docs = await loadComponentDocs();
  const templates = await loadTemplates();
  const { themes } = parseThemesAndTokens();
  const ledger = loadScoreLedger();

  const lines = [
    "# Anta Admin Design System",
    "",
    "> Vue 3 + Element Plus + Tailwind CSS v4 + TypeScript 后台设计系统与 Agent 工具链索引。",
    "",
    "## 快速命令",
    "- `pnpm ds manifest --json` — 输出 CLI 机器可读契约",
    "- `pnpm ds search <query>` — 跨组件、文档、模板、主题搜索",
    "- `pnpm ds component <Name> [--props]` — 查看组件真实 API 与用法",
    "- `pnpm ds template <name> [--scaffold <dir>]` — 查看或生成页面模板",
    "- `pnpm ds docs <topic>` — 查看设计规范与迁移指南",
    "- `pnpm ds theme [name]` — 实时读取 `src/style/` 主题与 Token（支持 `check` 校验与 `create <name>` 脚手架）",
    "- `pnpm ds check-props [--component <Name>]` — TypeScript AST 对比源码 Props 与文档漂移",
    "- `pnpm ds init [--targets agents,mcp,claude,cursor,gemini]` — 幂等初始化 Agent 入口与 `.mcp.json`",
    "- `pnpm ds doctor` — 工程健康度与品牌规范检查",
    "- `pnpm ds audit [--write]` — 11 维度组件审计与台账更新",
    "- `pnpm ds mcp` — 启动 stdio MCP Server",
    "",
    "## 文档主题",
    ...DOC_TOPICS.map(t => `- \`${t.id}\`: ${t.title} — ${t.summary}`),
    "",
    `## 组件清单（${docs.length} 个）`,
    ...docs.map(
      d =>
        `- \`${d.name}\`（目标 \`${d.targetName}\`，状态 \`${d.migrationStatus}\`）: ${d.summary}`
    ),
    "",
    `## 页面模板（${templates.length} 个）`,
    ...templates.map(t => `- \`${t.name}\`（${t.category}）: ${t.title} — ${t.summary}`),
    "",
    `## 主题（${themes.length} 套）`,
    ...themes.map(t => `- \`${t.name}\`（${t.label}）`),
    ""
  ];

  if (ledger?.summary) {
    lines.push(
      "## 审计概览",
      `- 已审计 ${ledger.summary.auditedCount} 个组件，平均分 ${ledger.summary.averageScore}/100（等级 ${ledger.summary.averageGrade}），阻塞项 ${ledger.summary.totalBlocking}，警告项 ${ledger.summary.totalWarnings}。`,
      ""
    );
  }

  return `${lines.join("\n")}\n`;
}

export async function buildLlmsFullTxt() {
  const docs = await loadComponentDocs();
  const templates = await loadTemplates();
  const parsedTokens = parseThemesAndTokens();
  const ledger = loadScoreLedger();
  const scoreMap = new Map(
    (ledger?.components ?? []).map(c => [c.name, c])
  );

  const sections = [
    "# Anta Admin Design System — Full Specification",
    "",
    "> 由 `pnpm ds generate` 自动从 `design-system/`、`src/style/` 与 `.agent/skills/anta-design-system/` 生成，请勿手工编辑。",
    ""
  ];

  for (const topic of DOC_TOPICS) {
    const data = await getDocTopic(topic.id);
    if (data?.content) {
      sections.push("---", "", data.content, "");
    }
  }

  sections.push("---", "", "# 主题与 CSS 变量 Token（实时解析）", "");
  sections.push("## `:root` Tokens");
  for (const v of parsedTokens.rootTokens) {
    sections.push(`- \`${v.name}: ${v.value}\``);
  }
  sections.push("", "## Tailwind v4 `@theme` 映射");
  for (const v of parsedTokens.tailwindTokens) {
    sections.push(`- \`${v.name}: ${v.value}\``);
  }
  sections.push("", `## Tailwind v4 \`@utility\`: ${parsedTokens.tailwindUtilities.join(", ")}`, "");

  sections.push("---", "", `# 组件 API 规范（${docs.length} 个）`, "");
  for (const d of docs) {
    const score = scoreMap.get(d.name);
    sections.push(
      `## ${d.name}（目标名：${d.targetName}）`,
      `- 路径：\`${d.path}\``,
      `- 分类：\`${d.category}\` | 全局注册：${d.globalRegistered ? "是" : "否"} | 迁移状态：\`${d.migrationStatus}\``,
      `- 导出：${(d.exports ?? []).map(e => `\`${e}\``).join(", ")}`,
      score ? `- 审计得分：${score.score}/100 [${score.grade}]` : "- 审计得分：未生成",
      `- 简介：${d.summary}`,
      ""
    );
    if (d.props?.length) {
      sections.push("### Props", "| 名称 | 类型 | 默认值 | 说明 |", "| :--- | :--- | :--- | :--- |");
      for (const p of d.props) {
        sections.push(
          `| \`${p.name}\`${p.required ? " *" : ""} | \`${p.type}\` | \`${p.default ?? "—"}\` | ${p.description} |`
        );
      }
      sections.push("");
    }
    if (d.events?.length) {
      sections.push("### Events");
      for (const ev of d.events) {
        sections.push(`- \`${ev.name}\`（\`${ev.payload ?? "void"}\`）：${ev.description}`);
      }
      sections.push("");
    }
    if (d.slots?.length) {
      sections.push("### Slots");
      for (const sl of d.slots) {
        sections.push(`- \`${sl.name}\`：${sl.description}`);
      }
      sections.push("");
    }
    if (d.imperativeApi?.length) {
      sections.push("### 函数式 / Hook API");
      for (const fn of d.imperativeApi) {
        sections.push(`- \`${fn.name}\`：${fn.description}`);
      }
      sections.push("");
    }
    if (d.do?.length) {
      sections.push("### Do", ...d.do.map(item => `- ${item}`), "");
    }
    if (d.dont?.length) {
      sections.push("### Don't", ...d.dont.map(item => `- ${item}`), "");
    }
    if (d.example) {
      sections.push("### 示例", "```vue", d.example.trim(), "```", "");
    }
  }

  sections.push("---", "", `# 页面与区块模板（${templates.length} 个）`, "");
  for (const tpl of templates) {
    sections.push(
      `## ${tpl.name} — ${tpl.title}`,
      `- 分类：\`${tpl.category}\``,
      `- 简介：${tpl.summary}`,
      `- 文件：${tpl.files.map(f => `\`${f}\``).join(", ")}`,
      `- 依赖组件：${tpl.components.map(c => `\`${c}\``).join(", ")}`,
      ""
    );
  }

  return `${sections.join("\n")}\n`;
}

export async function runGenerate({ check = false } = {}) {
  const llms = await buildLlmsTxt();
  const llmsFull = await buildLlmsFullTxt();

  if (check) {
    const curLlms = fs.existsSync(LLMS_TXT_FILE)
      ? fs.readFileSync(LLMS_TXT_FILE, "utf8")
      : null;
    const curLlmsFull = fs.existsSync(LLMS_FULL_TXT_FILE)
      ? fs.readFileSync(LLMS_FULL_TXT_FILE, "utf8")
      : null;
    const inSync = curLlms === llms && curLlmsFull === llmsFull;
    return {
      mode: "check",
      inSync,
      files: [
        { path: toPosixRel(LLMS_TXT_FILE), inSync: curLlms === llms, bytes: llms.length },
        { path: toPosixRel(LLMS_FULL_TXT_FILE), inSync: curLlmsFull === llmsFull, bytes: llmsFull.length }
      ]
    };
  }

  fs.writeFileSync(LLMS_TXT_FILE, llms, "utf8");
  fs.writeFileSync(LLMS_FULL_TXT_FILE, llmsFull, "utf8");

  return {
    mode: "write",
    inSync: true,
    files: [
      { path: toPosixRel(LLMS_TXT_FILE), bytes: llms.length },
      { path: toPosixRel(LLMS_FULL_TXT_FILE), bytes: llmsFull.length }
    ]
  };
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const { flags } = parseArgs(process.argv.slice(2));
  const result = await runGenerate({ check: Boolean(flags.check) });
  if (flags.json) {
    printJson(okEnvelope("generate", result));
  } else {
    const lines = result.files.map(
      f => `- ${f.path} (${f.bytes} bytes)${result.mode === "check" ? ` [${f.inSync ? "OK" : "STALE"}]` : " [WRITTEN]"}`
    );
    console.log(lines.join("\n"));
  }
  if (flags.check && !result.inSync) process.exitCode = 1;
}
