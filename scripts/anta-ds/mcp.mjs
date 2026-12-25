import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";
import {
  REPO_ROOT,
  loadScoreLedger,
  loadTemplates,
  parseThemesAndTokens
} from "./lib/registry.mjs";
import { PACKAGE_NAME, TOOL_VERSION } from "./lib/json-envelope.mjs";
import { DOC_TOPICS, getDocTopic } from "./lib/docs-data.mjs";
import { findComponent, searchAll } from "./cli.mjs";
import { runAudit } from "./audit.mjs";
import { runDoctor } from "./doctor.mjs";
import { checkPropsDrift } from "./lib/props-drift.mjs";
import { buildThemeScaffold, checkThemes } from "./lib/theme-tools.mjs";

const MCP_TOOLS = [
  {
    name: "anta_search",
    description: "跨 Anta Admin 组件、模板、文档与主题进行统一检索。",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "检索关键词，如 table、icon、tokens、login" }
      },
      required: ["query"]
    }
  },
  {
    name: "anta_component",
    description: "查询 Anta Admin 组件的真实导出、Props、Events、Slots、用法与审计评分。",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "组件名或目标 At* 名；省略则返回组件清单" },
        propsOnly: { type: "boolean", description: "是否仅返回 Props" },
        includeAudit: { type: "boolean", description: "是否附带实时静态审计结果" }
      }
    }
  },
  {
    name: "anta_template",
    description: "列出 Anta Admin 页面模板或读取指定模板的完整 Vue 源码。",
    inputSchema: {
      type: "object",
      properties: {
        name: { type: "string", description: "模板名；省略则返回模板清单" }
      }
    }
  },
  {
    name: "anta_docs",
    description: "读取 Anta Admin 设计系统文档主题。",
    inputSchema: {
      type: "object",
      properties: {
        topic: {
          type: "string",
          description: "文档主题 ID（overview/tokens/theming/icons/templates/conventions/audit-rubric/migration）；省略则返回主题列表"
        }
      }
    }
  },
  {
    name: "anta_theme",
    description: "实时读取 src/style/ 主题与 Token，校验全部主题键完整性（action=check）或预览新主题骨架（action=create）。",
    inputSchema: {
      type: "object",
      properties: {
        action: { type: "string", enum: ["list", "get", "check", "create"], description: "操作类型，默认 list/get" },
        name: { type: "string", description: "主题名（get 或 create 时使用）" },
        label: { type: "string", description: "新主题中文备注名（create 时可选）" },
        accent: { type: "string", description: "新主题主强调色 hex（create 时可选）" },
        menuBg: { type: "string", description: "新主题菜单背景色（create 时可选）" }
      }
    }
  },
  {
    name: "anta_check_props",
    description: "使用 TypeScript AST 对比源码真实 Props/Options 与组件规范文档（*.doc.mjs）的漂移情况。",
    inputSchema: {
      type: "object",
      properties: {
        component: { type: "string", description: "可选组件名；省略则全量检查" }
      }
    }
  },
  {
    name: "anta_doctor",
    description: "运行 Anta DS 工程体检并返回各项检查结果。",
    inputSchema: {
      type: "object",
      properties: {}
    }
  },
  {
    name: "anta_audit",
    description: "运行 11 维度组件静态审计并返回评分与发现项。",
    inputSchema: {
      type: "object",
      properties: {
        component: { type: "string", description: "可选组件名；省略则返回全量审计汇总" }
      }
    }
  }
];

function sendMessage(message) {
  process.stdout.write(`${JSON.stringify(message)}\n`);
}

function toolOk(data) {
  return {
    content: [{ type: "text", text: JSON.stringify(data, null, 2) }],
    isError: false
  };
}

function toolErr(message) {
  return {
    content: [{ type: "text", text: message }],
    isError: true
  };
}

async function handleToolCall(name, args = {}) {
  switch (name) {
    case "anta_search": {
      if (!args.query) return toolErr("Missing required parameter: query");
      return toolOk(await searchAll(String(args.query)));
    }
    case "anta_component": {
      if (!args.name) {
        const { all } = await findComponent("");
        return toolOk({
          count: all.length,
          components: all.map(d => ({
            name: d.name,
            targetName: d.targetName,
            category: d.category,
            migrationStatus: d.migrationStatus,
            summary: d.summary
          }))
        });
      }
      const { match, all } = await findComponent(String(args.name));
      if (!match) {
        return toolErr(`Component "${args.name}" not found. Available: ${all.map(d => d.name).join(", ")}`);
      }
      const ledger = loadScoreLedger();
      const scoreEntry = (ledger?.components ?? []).find(c => c.name === match.name) ?? null;
      const auditResult = args.includeAudit
        ? (await runAudit({ component: match.name })).components?.[0] ?? null
        : null;
      return toolOk({
        component: args.propsOnly ? { name: match.name, props: match.props } : match,
        ledger: scoreEntry,
        ...(auditResult ? { audit: auditResult } : {})
      });
    }
    case "anta_template": {
      const templates = await loadTemplates();
      if (!args.name) return toolOk({ count: templates.length, templates });
      const tpl = templates.find(t => t.name.toLowerCase() === String(args.name).toLowerCase());
      if (!tpl) {
        return toolErr(`Template "${args.name}" not found. Available: ${templates.map(t => t.name).join(", ")}`);
      }
      const sources = tpl.files.map(rel => ({
        path: rel,
        content: fs.readFileSync(path.join(REPO_ROOT, rel), "utf8")
      }));
      return toolOk({ ...tpl, sources });
    }
    case "anta_docs": {
      if (!args.topic) return toolOk({ topics: DOC_TOPICS });
      const doc = await getDocTopic(String(args.topic));
      if (!doc) {
        return toolErr(`Doc topic "${args.topic}" not found. Available: ${DOC_TOPICS.map(t => t.id).join(", ")}`);
      }
      return toolOk(doc);
    }
    case "anta_theme": {
      const action = args.action ?? (args.name ? "get" : "list");
      if (action === "check") {
        return toolOk(checkThemes());
      }
      if (action === "create") {
        try {
          return toolOk(
            buildThemeScaffold({
              name: args.name ? String(args.name) : "",
              label: args.label ? String(args.label) : null,
              accent: args.accent ? String(args.accent) : "#4091f7",
              menuBg: args.menuBg ? String(args.menuBg) : "#141a24",
              write: false
            })
          );
        } catch (err) {
          return toolErr(err instanceof Error ? err.message : String(err));
        }
      }
      const parsed = parseThemesAndTokens();
      if (!args.name || action === "list") return toolOk(parsed);
      const theme = parsed.themes.find(t => t.name.toLowerCase() === String(args.name).toLowerCase());
      if (!theme) {
        return toolErr(`Theme "${args.name}" not found. Available: ${parsed.themes.map(t => t.name).join(", ")}`);
      }
      return toolOk(theme);
    }
    case "anta_check_props": {
      const res = await checkPropsDrift({
        component: args.component ? String(args.component) : null
      });
      if (args.component && res.components.length === 0) {
        return toolErr(`Component "${args.component}" not found.`);
      }
      return toolOk(res);
    }
    case "anta_doctor":
      return toolOk(await runDoctor());
    case "anta_audit": {
      const res = await runAudit({
        component: args.component ? String(args.component) : null,
        write: false
      });
      if (res.notFound) {
        return toolErr(`Component "${args.component}" not found.`);
      }
      return toolOk(res);
    }
    default:
      return toolErr(`Unknown tool: ${name}`);
  }
}

export function startMcpServer() {
  const rl = readline.createInterface({
    input: process.stdin,
    crlfDelay: Infinity
  });

  rl.on("line", async line => {
    const trimmed = line.trim();
    if (!trimmed) return;

    let req;
    try {
      req = JSON.parse(trimmed);
    } catch {
      sendMessage({
        jsonrpc: "2.0",
        id: null,
        error: { code: -32700, message: "Parse error" }
      });
      return;
    }

    const { id, method, params } = req;
    const isNotification = id === undefined || id === null;

    try {
      switch (method) {
        case "initialize": {
          const protocolVersion = params?.protocolVersion ?? "2024-11-05";
          sendMessage({
            jsonrpc: "2.0",
            id,
            result: {
              protocolVersion,
              capabilities: { tools: {} },
              serverInfo: {
                name: `${PACKAGE_NAME}-mcp`,
                version: TOOL_VERSION
              }
            }
          });
          return;
        }
        case "notifications/initialized":
          return;
        case "ping":
          if (!isNotification) sendMessage({ jsonrpc: "2.0", id, result: {} });
          return;
        case "tools/list":
          sendMessage({
            jsonrpc: "2.0",
            id,
            result: { tools: MCP_TOOLS }
          });
          return;
        case "tools/call": {
          const result = await handleToolCall(params?.name, params?.arguments);
          sendMessage({ jsonrpc: "2.0", id, result });
          return;
        }
        default:
          if (!isNotification) {
            sendMessage({
              jsonrpc: "2.0",
              id,
              error: { code: -32601, message: `Method not found: ${method}` }
            });
          }
      }
    } catch (err) {
      if (!isNotification) {
        sendMessage({
          jsonrpc: "2.0",
          id,
          error: { code: -32603, message: err instanceof Error ? err.message : String(err) }
        });
      }
    }
  });
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  startMcpServer();
}
