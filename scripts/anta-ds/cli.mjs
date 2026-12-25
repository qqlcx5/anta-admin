import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  REPO_ROOT,
  loadComponentDocs,
  loadScoreLedger,
  loadTemplates,
  parseThemesAndTokens
} from "./lib/registry.mjs";
import { DOC_TOPICS, getDocTopic } from "./lib/docs-data.mjs";
import { runAudit } from "./audit.mjs";
import { runDoctor } from "./doctor.mjs";
import { runGenerate } from "./generate.mjs";
import { VALID_INIT_TARGETS, runInit } from "./init.mjs";
import { checkPropsDrift } from "./lib/props-drift.mjs";
import { buildThemeScaffold, checkThemes } from "./lib/theme-tools.mjs";
import { startMcpServer } from "./mcp.mjs";
import {
  errorEnvelope,
  okEnvelope,
  parseArgs,
  printJson
} from "./lib/json-envelope.mjs";

export const CLI_MANIFEST = [
  {
    name: "manifest",
    description: "输出所有 CLI 命令、参数、选项的机器可读契约（Agent 优先）。",
    arguments: [],
    options: [{ name: "--json", type: "boolean", default: false, description: "以 JSON envelope 输出" }],
    jsonSupported: true
  },
  {
    name: "search",
    description: "跨组件、文档、模板、主题进行统一排序检索。",
    arguments: [{ name: "query", required: true, description: "搜索关键词" }],
    options: [{ name: "--json", type: "boolean", default: false, description: "以 JSON envelope 输出" }],
    jsonSupported: true
  },
  {
    name: "component",
    description: "列出全部组件或查看指定组件的真实导出、Props、Events、Slots 与审计分数。",
    arguments: [{ name: "name", required: false, description: "组件名或目标 At* 名" }],
    options: [
      { name: "--list", type: "boolean", default: false, description: "列出全部组件清单" },
      { name: "--props", type: "boolean", default: false, description: "仅输出 Props 契约表" },
      { name: "--audit", type: "boolean", default: false, description: "附带实时 11 维度静态审计详情" },
      { name: "--json", type: "boolean", default: false, description: "以 JSON envelope 输出" }
    ],
    jsonSupported: true
  },
  {
    name: "template",
    description: "列出、查看或脚手架生成页面/区块模板。",
    arguments: [{ name: "name", required: false, description: "模板名称" }],
    options: [
      { name: "--list", type: "boolean", default: false, description: "列出全部模板" },
      { name: "--scaffold", type: "string", default: null, description: "将模板复制到指定相对目录（禁止覆盖已存在文件）" },
      { name: "--force", type: "boolean", default: false, description: "配合 --scaffold 覆盖已存在文件" },
      { name: "--json", type: "boolean", default: false, description: "以 JSON envelope 输出" }
    ],
    jsonSupported: true
  },
  {
    name: "docs",
    description: "读取设计系统文档主题（overview/tokens/theming/icons/templates/conventions/audit-rubric/migration）。",
    arguments: [{ name: "topic", required: false, description: "文档主题 ID" }],
    options: [
      { name: "--list", type: "boolean", default: false, description: "列出全部文档主题" },
      { name: "--json", type: "boolean", default: false, description: "以 JSON envelope 输出" }
    ],
    jsonSupported: true
  },
  {
    name: "theme",
    description: "实时解析 src/style/ 主题与 Token，校验键完整性（check）或生成新主题骨架（create）。",
    arguments: [
      { name: "nameOrAction", required: false, description: "主题名、check 或 create" },
      { name: "newThemeName", required: false, description: "配合 create 指定新主题名（lowerCamelCase）" }
    ],
    options: [
      { name: "--list", type: "boolean", default: false, description: "列出全部主题" },
      { name: "--label", type: "string", default: null, description: "配合 create 指定中文备注名" },
      { name: "--accent", type: "string", default: "#4091f7", description: "配合 create 指定主强调色 hex" },
      { name: "--menu-bg", type: "string", default: "#141a24", description: "配合 create 指定菜单背景色" },
      { name: "--write", type: "boolean", default: false, description: "配合 create 追加写入 src/style/theme.scss（默认仅预览）" },
      { name: "--json", type: "boolean", default: false, description: "以 JSON envelope 输出" }
    ],
    jsonSupported: true
  },
  {
    name: "init",
    description: "幂等初始化 Agent 入口与 MCP 配置（支持 agents、mcp、claude、cursor、gemini）。",
    arguments: [],
    options: [
      { name: "--targets", type: "string", default: "agents,mcp", description: "逗号分隔的目标列表" },
      { name: "--dry-run", type: "boolean", default: false, description: "仅预览将要执行的变更" },
      { name: "--json", type: "boolean", default: false, description: "以 JSON envelope 输出" }
    ],
    jsonSupported: true
  },
  {
    name: "check-props",
    description: "使用 TypeScript AST 对比源码真实 Props/Options 与 design-system/components/*.doc.mjs。",
    arguments: [],
    options: [
      { name: "--component", type: "string", default: null, description: "仅校验指定组件" },
      { name: "--json", type: "boolean", default: false, description: "以 JSON envelope 输出" }
    ],
    jsonSupported: true
  },
  {
    name: "doctor",
    description: "执行设计系统健康检查（环境、Agent 入口、文档同步率、Token 源、审计台账、品牌零残留、源码对齐进度）。",
    arguments: [],
    options: [{ name: "--json", type: "boolean", default: false, description: "以 JSON envelope 输出" }],
    jsonSupported: true
  },
  {
    name: "audit",
    description: "运行 11 维度加权静态审计，输出分数与 A–F 等级。",
    arguments: [],
    options: [
      { name: "--component", type: "string", default: null, description: "仅审计指定组件" },
      { name: "--write", type: "boolean", default: false, description: "全量写入 design-system/component-scores.json（保留人工 §5b 评分）" },
      { name: "--summary", type: "boolean", default: false, description: "仅输出汇总统计" },
      { name: "--json", type: "boolean", default: false, description: "以 JSON envelope 输出" }
    ],
    jsonSupported: true
  },
  {
    name: "generate",
    description: "从单一事实源重新生成 design-system/llms.txt 与 design-system/llms-full.txt。",
    arguments: [],
    options: [
      { name: "--check", type: "boolean", default: false, description: "仅校验是否与源一致（过期则退出码为 1）" },
      { name: "--json", type: "boolean", default: false, description: "以 JSON envelope 输出" }
    ],
    jsonSupported: true
  },
  {
    name: "mcp",
    description: "启动零依赖 stdio MCP Server（JSON-RPC 2.0）。",
    arguments: [],
    options: [],
    jsonSupported: false
  }
];

function scoreMatch(query, fields) {
  const q = query.toLowerCase();
  let score = 0;
  for (const { text, weight } of fields) {
    if (!text) continue;
    const t = String(text).toLowerCase();
    if (t === q) score += weight * 5;
    else if (t.startsWith(q)) score += weight * 3;
    else if (t.includes(q)) score += weight;
  }
  return score;
}

export async function searchAll(query) {
  const [docs, templates] = await Promise.all([loadComponentDocs(), loadTemplates()]);
  const { themes } = parseThemesAndTokens();
  const hits = [];

  for (const d of docs) {
    const score = scoreMatch(query, [
      { text: d.name, weight: 10 },
      { text: d.targetName, weight: 9 },
      { text: (d.exports ?? []).join(" "), weight: 8 },
      { text: d.category, weight: 4 },
      { text: d.summary, weight: 5 },
      { text: (d.props ?? []).map(p => p.name).join(" "), weight: 2 }
    ]);
    if (score > 0) {
      hits.push({
        kind: "component",
        id: d.name,
        title: `${d.name}（目标 ${d.targetName}）`,
        summary: d.summary,
        score,
        nextCommand: `pnpm ds component ${d.name}`
      });
    }
  }

  for (const tpl of templates) {
    const score = scoreMatch(query, [
      { text: tpl.name, weight: 10 },
      { text: tpl.title, weight: 8 },
      { text: tpl.category, weight: 4 },
      { text: tpl.summary, weight: 5 },
      { text: (tpl.components ?? []).join(" "), weight: 3 }
    ]);
    if (score > 0) {
      hits.push({
        kind: "template",
        id: tpl.name,
        title: tpl.title,
        summary: tpl.summary,
        score,
        nextCommand: `pnpm ds template ${tpl.name}`
      });
    }
  }

  for (const t of DOC_TOPICS) {
    const score = scoreMatch(query, [
      { text: t.id, weight: 10 },
      { text: t.title, weight: 8 },
      { text: t.summary, weight: 5 }
    ]);
    if (score > 0) {
      hits.push({
        kind: "doc",
        id: t.id,
        title: t.title,
        summary: t.summary,
        score,
        nextCommand: `pnpm ds docs ${t.id}`
      });
    }
  }

  for (const th of themes) {
    const score = scoreMatch(query, [
      { text: th.name, weight: 9 },
      { text: th.label, weight: 7 }
    ]);
    if (score > 0) {
      hits.push({
        kind: "theme",
        id: th.name,
        title: `${th.name}（${th.label}）`,
        summary: `主题选择器 ${th.selector}（${th.tokens.length} 个 Token）`,
        score,
        nextCommand: `pnpm ds theme ${th.name}`
      });
    }
  }

  hits.sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  return { query, count: hits.length, results: hits };
}

export async function findComponent(name) {
  const docs = await loadComponentDocs();
  const q = name.toLowerCase();
  const match =
    docs.find(d => d.name.toLowerCase() === q) ??
    docs.find(d => d.targetName?.toLowerCase() === q) ??
    docs.find(d => (d.exports ?? []).some(e => e.toLowerCase() === q));
  return { match, all: docs };
}

export function scaffoldTemplate(tpl, targetRelDir, force = false) {
  const targetDir = path.resolve(REPO_ROOT, targetRelDir);
  const relCheck = path.relative(REPO_ROOT, targetDir);
  if (relCheck.startsWith("..") || path.isAbsolute(relCheck)) {
    throw new Error(`目标目录必须位于仓库内：${targetRelDir}`);
  }
  const written = [];
  const skipped = [];

  for (const srcRel of tpl.files) {
    const srcAbs = path.join(REPO_ROOT, srcRel);
    const tplRootRel = path.posix.join("design-system/templates", tpl.name);
    const innerRel = path.posix.relative(tplRootRel, srcRel);
    const destAbs = path.join(targetDir, innerRel);
    if (fs.existsSync(destAbs) && !force) {
      skipped.push(path.relative(REPO_ROOT, destAbs).split(path.sep).join("/"));
      continue;
    }
    fs.mkdirSync(path.dirname(destAbs), { recursive: true });
    fs.copyFileSync(srcAbs, destAbs);
    written.push(path.relative(REPO_ROOT, destAbs).split(path.sep).join("/"));
  }

  return {
    template: tpl.name,
    targetDir: relCheck.split(path.sep).join("/") || ".",
    written,
    skipped
  };
}

function formatComponentText(doc, { propsOnly = false, scoreEntry = null, auditResult = null } = {}) {
  const lines = [];
  if (propsOnly) {
    lines.push(`${doc.name} — Props`);
    if (!doc.props?.length) {
      lines.push("  （无显式 Props）");
      return lines.join("\n");
    }
    for (const p of doc.props) {
      lines.push(`- ${p.name}${p.required ? " *" : ""}: ${p.type} (default: ${p.default ?? "—"}) — ${p.description}`);
    }
    return lines.join("\n");
  }

  lines.push(
    `# ${doc.name}（目标名：${doc.targetName} | 迁移状态：${doc.migrationStatus}）`,
    `路径：${doc.path} | 分类：${doc.category} | 全局注册：${doc.globalRegistered ? "是" : "否"}`,
    `导出：${(doc.exports ?? []).join(", ")}`,
    scoreEntry ? `台账评分：${scoreEntry.score}/100 [${scoreEntry.grade}]` : "台账评分：未记录",
    "",
    doc.summary,
    ""
  );
  if (doc.legacyAliasNote) {
    lines.push(`注意：${doc.legacyAliasNote}`, "");
  }
  if (doc.props?.length) {
    lines.push("Props:");
    for (const p of doc.props) {
      lines.push(`  - ${p.name}${p.required ? " *" : ""} (${p.type}, default=${p.default ?? "—"}): ${p.description}`);
    }
    lines.push("");
  }
  if (doc.events?.length) {
    lines.push("Events:");
    for (const ev of doc.events) {
      lines.push(`  - ${ev.name} (${ev.payload ?? "void"}): ${ev.description}`);
    }
    lines.push("");
  }
  if (doc.slots?.length) {
    lines.push("Slots:");
    for (const sl of doc.slots) {
      lines.push(`  - ${sl.name}: ${sl.description}`);
    }
    lines.push("");
  }
  if (doc.imperativeApi?.length) {
    lines.push("Imperative / Hook API:");
    for (const fn of doc.imperativeApi) {
      lines.push(`  - ${fn.name}: ${fn.description}`);
    }
    lines.push("");
  }
  if (doc.do?.length) {
    lines.push("Do:");
    for (const item of doc.do) lines.push(`  - ${item}`);
    lines.push("");
  }
  if (doc.dont?.length) {
    lines.push("Don't:");
    for (const item of doc.dont) lines.push(`  - ${item}`);
    lines.push("");
  }
  if (doc.example) {
    lines.push("Example:", doc.example.trim(), "");
  }
  if (auditResult) {
    lines.push(`Audit: ${auditResult.score}/100 [${auditResult.grade}] (blocking=${auditResult.blockingCount}, warnings=${auditResult.warningCount})`);
    for (const f of auditResult.findings) {
      lines.push(`  [${f.severity}] ${f.section} ${f.message}`);
    }
  }
  return lines.join("\n").trimEnd();
}

function fail(code, message, asJson, suggestions = []) {
  const err = errorEnvelope(code, message, suggestions);
  if (asJson) printJson(err);
  else {
    console.error(`Error [${code}]: ${message}`);
    if (suggestions.length) console.error(`Suggestions: ${suggestions.join(", ")}`);
  }
  process.exitCode = 1;
}

function printHelp() {
  const lines = [
    "Anta DS CLI — Agent-Ready Design System Tooling (Vue 3 + Element Plus)",
    "",
    "Usage: pnpm ds <command> [args] [options]",
    "",
    "Commands:"
  ];
  for (const cmd of CLI_MANIFEST) {
    lines.push(`  ${cmd.name.padEnd(12)} ${cmd.description}`);
  }
  lines.push("", "Tip: 所有数据命令均支持 --json 输出结构化信封。");
  console.log(lines.join("\n"));
}

async function main() {
  const { command, args, flags } = parseArgs(process.argv.slice(2));
  const asJson = Boolean(flags.json);

  if (!command || command === "help" || flags.help) {
    printHelp();
    return;
  }

  switch (command) {
    case "manifest": {
      if (asJson) {
        printJson(okEnvelope("manifest", { commands: CLI_MANIFEST }));
      } else {
        printHelp();
      }
      return;
    }

    case "search": {
      const query = args.join(" ").trim();
      if (!query) return fail("MISSING_QUERY", "请提供搜索关键词，例如：pnpm ds search table", asJson);
      const result = await searchAll(query);
      if (asJson) {
        printJson(okEnvelope("search", result));
      } else if (result.count === 0) {
        console.log(`未找到与 "${query}" 匹配的组件、模板、文档或主题。`);
      } else {
        console.log(`Search "${query}" — ${result.count} hits:`);
        for (const h of result.results) {
          console.log(`  [${h.kind}] ${h.title} — ${h.summary}\n         -> ${h.nextCommand}`);
        }
      }
      return;
    }

    case "component": {
      const name = args[0];
      if (!name || flags.list) {
        const docs = await loadComponentDocs();
        const ledger = loadScoreLedger();
        const scoreMap = new Map((ledger?.components ?? []).map(c => [c.name, c]));
        const items = docs.map(d => ({
          name: d.name,
          targetName: d.targetName,
          category: d.category,
          globalRegistered: d.globalRegistered,
          migrationStatus: d.migrationStatus,
          exports: d.exports,
          score: scoreMap.get(d.name)?.score ?? null,
          grade: scoreMap.get(d.name)?.grade ?? null,
          summary: d.summary
        }));
        if (asJson) {
          printJson(okEnvelope("component-list", { count: items.length, components: items }));
        } else {
          console.log(`Components (${items.length}):`);
          for (const it of items) {
            const scoreLabel = it.score !== null ? `${it.score}/${it.grade}` : "—";
            console.log(`  - ${it.name.padEnd(20)} -> ${(it.targetName ?? "").padEnd(18)} [${it.migrationStatus.padEnd(7)}] score=${scoreLabel.padEnd(5)} ${it.summary}`);
          }
        }
        return;
      }

      const { match, all } = await findComponent(name);
      if (!match) {
        const suggestions = all
          .filter(d => d.name.toLowerCase().includes(name.toLowerCase()) || d.targetName?.toLowerCase().includes(name.toLowerCase()))
          .map(d => d.name);
        return fail("COMPONENT_NOT_FOUND", `未找到组件 "${name}"`, asJson, suggestions.length ? suggestions : all.slice(0, 8).map(d => d.name));
      }

      const ledger = loadScoreLedger();
      const scoreEntry = (ledger?.components ?? []).find(c => c.name === match.name) ?? null;
      const auditResult = flags.audit
        ? (await runAudit({ component: match.name })).components?.[0] ?? null
        : null;

      if (asJson) {
        printJson(
          okEnvelope("component", {
            component: flags.props ? { name: match.name, props: match.props } : match,
            ledger: scoreEntry,
            ...(auditResult ? { audit: auditResult } : {})
          })
        );
      } else {
        console.log(formatComponentText(match, { propsOnly: Boolean(flags.props), scoreEntry, auditResult }));
      }
      return;
    }

    case "template": {
      const templates = await loadTemplates();
      const name = args[0];
      if (!name || flags.list) {
        if (asJson) {
          printJson(okEnvelope("template-list", { count: templates.length, templates }));
        } else {
          console.log(`Templates (${templates.length}):`);
          for (const t of templates) {
            console.log(`  - ${t.name.padEnd(20)} [${t.category}] ${t.title} — ${t.summary}`);
          }
        }
        return;
      }
      const tpl = templates.find(t => t.name.toLowerCase() === name.toLowerCase());
      if (!tpl) {
        return fail("TEMPLATE_NOT_FOUND", `未找到模板 "${name}"`, asJson, templates.map(t => t.name));
      }

      if (typeof flags.scaffold === "string") {
        try {
          const scaffoldResult = scaffoldTemplate(tpl, flags.scaffold, Boolean(flags.force));
          if (asJson) printJson(okEnvelope("template-scaffold", scaffoldResult));
          else {
            console.log(`Scaffolded "${tpl.name}" -> ${scaffoldResult.targetDir}`);
            for (const w of scaffoldResult.written) console.log(`  + ${w}`);
            for (const s of scaffoldResult.skipped) console.log(`  = skipped (exists): ${s}`);
          }
        } catch (err) {
          return fail("SCAFFOLD_FAILED", err.message, asJson);
        }
        return;
      }

      const filesWithContent = tpl.files.map(rel => ({
        path: rel,
        content: fs.readFileSync(path.join(REPO_ROOT, rel), "utf8")
      }));
      if (asJson) {
        printJson(okEnvelope("template", { ...tpl, sources: filesWithContent }));
      } else {
        console.log(`# ${tpl.name} — ${tpl.title}\n${tpl.summary}\n依赖组件：${tpl.components.join(", ")}\n`);
        for (const f of filesWithContent) {
          console.log(`--- ${f.path} ---\n${f.content.trimEnd()}\n`);
        }
      }
      return;
    }

    case "docs": {
      const topic = args[0];
      if (!topic || flags.list) {
        if (asJson) {
          printJson(okEnvelope("docs-list", { topics: DOC_TOPICS }));
        } else {
          console.log("Docs Topics:");
          for (const t of DOC_TOPICS) console.log(`  - ${t.id.padEnd(16)} ${t.title} — ${t.summary}`);
        }
        return;
      }
      const data = await getDocTopic(topic);
      if (!data) {
        return fail("DOC_NOT_FOUND", `未找到文档主题 "${topic}"`, asJson, DOC_TOPICS.map(t => t.id));
      }
      if (asJson) printJson(okEnvelope("docs", data));
      else console.log(data.content);
      return;
    }

    case "theme": {
      const first = args[0];
      if (first === "check") {
        const result = checkThemes();
        if (asJson) {
          printJson(okEnvelope("theme-check", result));
        } else {
          console.log(
            `Theme Check — ${result.summary.themeCount} themes | ${result.summary.canonicalKeyCount} canonical keys | inconsistent=${result.summary.inconsistentThemeCount} missingInRoot=${result.summary.missingInRootCount} brokenTailwindRefs=${result.summary.brokenLocalTailwindRefCount}`
          );
          for (const t of result.themes) {
            console.log(
              `  [${t.status === "ok" ? "PASS" : "FAIL"}] ${t.name.padEnd(14)} (${t.tokenCount} tokens)` +
                (t.missingKeys.length ? ` missing=${t.missingKeys.join(",")}` : "") +
                (t.emptyKeys.length ? ` empty=${t.emptyKeys.join(",")}` : "") +
                (t.duplicateKeys.length ? ` dup=${t.duplicateKeys.join(",")}` : "")
            );
          }
          if (result.missingInRoot.length) {
            console.log(`Missing in :root: ${result.missingInRoot.join(", ")}`);
          }
        }
        if (!result.summary.healthy) process.exitCode = 1;
        return;
      }
      if (first === "create") {
        const newName = args[1];
        try {
          const scaffold = buildThemeScaffold({
            name: newName,
            label: typeof flags.label === "string" ? flags.label : null,
            accent: typeof flags.accent === "string" ? flags.accent : "#4091f7",
            menuBg: typeof flags["menu-bg"] === "string" ? flags["menu-bg"] : "#141a24",
            write: Boolean(flags.write)
          });
          if (asJson) {
            printJson(okEnvelope("theme-create", scaffold));
          } else {
            console.log(
              scaffold.written
                ? `Appended theme "${scaffold.name}" to ${scaffold.targetFile}:`
                : `Preview theme "${scaffold.name}" (pass --write to append to ${scaffold.targetFile}):`
            );
            console.log(`\n${scaffold.scssBlock}`);
          }
        } catch (err) {
          return fail("THEME_CREATE_FAILED", err.message, asJson);
        }
        return;
      }
      const parsed = parseThemesAndTokens();
      if (first && !flags.list) {
        const theme = parsed.themes.find(t => t.name.toLowerCase() === first.toLowerCase());
        if (!theme) {
          return fail("THEME_NOT_FOUND", `未找到主题 "${first}"`, asJson, [...parsed.themes.map(t => t.name), "check", "create"]);
        }
        if (asJson) {
          printJson(okEnvelope("theme", theme));
        } else {
          console.log(`# ${theme.name}（${theme.label}） — ${theme.selector}`);
          for (const tok of theme.tokens) console.log(`  ${tok.name}: ${tok.value};`);
        }
        return;
      }
      if (asJson) {
        printJson(okEnvelope("theme-list", parsed));
      } else {
        console.log(`Themes (${parsed.themes.length}):`);
        for (const t of parsed.themes) {
          console.log(`  - ${t.name.padEnd(14)} ${t.label.padEnd(8)} (${t.tokens.length} tokens)`);
        }
        console.log(`\n:root tokens: ${parsed.rootTokens.length}`);
        for (const tok of parsed.rootTokens) console.log(`  ${tok.name}: ${tok.value};`);
        console.log(`\nTailwind v4 @theme mappings: ${parsed.tailwindTokens.map(t => t.name).join(", ")}`);
        console.log(`Tailwind v4 @utility classes: ${parsed.tailwindUtilities.join(", ")}`);
      }
      return;
    }

    case "init": {
      const rawTargets =
        typeof flags.targets === "string"
          ? flags.targets.split(",")
          : ["agents", "mcp"];
      const res = runInit({ targets: rawTargets, dryRun: Boolean(flags["dry-run"]) });
      if (res.invalidTargets) {
        return fail("INVALID_INIT_TARGETS", `不支持的 init 目标：${res.invalidTargets.join(", ")}`, asJson, VALID_INIT_TARGETS);
      }
      if (asJson) printJson(okEnvelope("init", res));
      else {
        console.log(`Anta DS Init (${res.dryRun ? "dry-run" : "apply"}) — targets: ${res.targets.join(", ")}`);
        for (const a of res.actions) {
          console.log(`  [${a.action.padEnd(9)}] ${a.target}${a.reason ? ` (${a.reason})` : ""}`);
        }
      }
      if (res.hasErrors) process.exitCode = 1;
      return;
    }

    case "check-props": {
      const component = typeof flags.component === "string" ? flags.component : null;
      const res = await checkPropsDrift({ component });
      if (component && res.components.length === 0) {
        return fail("COMPONENT_NOT_FOUND", `未找到组件 "${component}"`, asJson);
      }
      if (asJson) printJson(okEnvelope("check-props", res));
      else {
        console.log(
          `Props Drift Check — ${res.summary.checkedCount} components | drifted=${res.summary.driftedComponents} staleDocProps=${res.summary.staleDocPropCount} undocumentedSourceProps=${res.summary.undocumentedPropCount}`
        );
        for (const c of res.components) {
          if (c.unknownInSource.length > 0 || component) {
            console.log(
              `  [${c.status === "ok" ? "PASS" : "WARN"}] ${c.name.padEnd(20)} src=${c.sourcePropCount} doc=${c.docPropCount}` +
                (c.unknownInSource.length ? ` staleDoc=[${c.unknownInSource.join(", ")}]` : "") +
                (c.undocumentedInDoc.length ? ` undocumented=[${c.undocumentedInDoc.slice(0, 6).join(", ")}${c.undocumentedInDoc.length > 6 ? ", ..." : ""}]` : "")
            );
          }
        }
      }
      if (res.summary.staleDocPropCount > 0) process.exitCode = 1;
      return;
    }

    case "doctor": {
      const result = await runDoctor();
      if (asJson) printJson(okEnvelope("doctor", result));
      else {
        console.log(`Anta DS Doctor — ${result.summary.passed} pass, ${result.summary.warned} warn, ${result.summary.failed} fail\n`);
        const icon = { pass: "PASS", warn: "WARN", fail: "FAIL" };
        for (const c of result.checks) {
          console.log(`[${icon[c.status]}] ${c.title}\n       ${c.details}`);
        }
      }
      if (!result.summary.healthy) process.exitCode = 1;
      return;
    }

    case "audit": {
      const component = typeof flags.component === "string" ? flags.component : null;
      const write = Boolean(flags.write);
      const res = await runAudit({ component, write });
      if (res.notFound) {
        return fail("COMPONENT_NOT_FOUND", `未找到组件 "${component}"`, asJson, res.suggestions.slice(0, 8));
      }
      if (asJson) {
        printJson(okEnvelope("audit", flags.summary ? { summary: res.summary, writtenTo: res.writtenTo } : res));
      } else {
        console.log(`Anta DS Audit — ${res.summary.auditedCount} components | Avg ${res.summary.averageScore}/100 (${res.summary.averageGrade}) | Blocking=${res.summary.totalBlocking} Warnings=${res.summary.totalWarnings}`);
        if (!flags.summary) {
          for (const c of res.components) {
            console.log(`  - ${c.name.padEnd(20)} ${String(c.score).padStart(3)}/100 [${c.grade}] blocking=${c.blockingCount} warn=${c.warningCount}`);
          }
        }
        if (res.writtenTo) console.log(`\nLedger written to ${res.writtenTo}`);
      }
      return;
    }

    case "generate": {
      const res = await runGenerate({ check: Boolean(flags.check) });
      if (asJson) printJson(okEnvelope("generate", res));
      else {
        for (const f of res.files) {
          console.log(`- ${f.path} (${f.bytes} bytes)${res.mode === "check" ? ` [${f.inSync ? "OK" : "STALE"}]` : " [WRITTEN]"}`);
        }
      }
      if (flags.check && !res.inSync) process.exitCode = 1;
      return;
    }

    case "mcp": {
      startMcpServer();
      return;
    }

    default:
      return fail("UNKNOWN_COMMAND", `未知命令 "${command}"`, asJson, CLI_MANIFEST.map(c => c.name));
  }
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  await main();
}
