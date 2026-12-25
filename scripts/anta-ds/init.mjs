import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { REPO_ROOT } from "./lib/registry.mjs";
import { errorEnvelope, okEnvelope, parseArgs, printJson } from "./lib/json-envelope.mjs";

const AGENTS_SECTION = [
  "## 三、设计系统与 Agent 工具链（anta-ds）",
  "",
  "- 技能入口：[`.agent/skills/anta-design-system/SKILL.md`](./.agent/skills/anta-design-system/SKILL.md)",
  "- 规范索引：[`design-system/llms.txt`](./design-system/llms.txt) / [`design-system/llms-full.txt`](./design-system/llms-full.txt)",
  "- 工作规则：新建页面先查 `pnpm ds template --list`，调用组件前先查 `pnpm ds component <Name> [--props]`；样式仅用 `--anta-*` / `--el-*` / Tailwind `@theme` 语义 Token；变更后执行 `pnpm ds generate`、`pnpm ds audit --write` 与 `pnpm ds doctor`。",
  "- MCP Server：`pnpm ds mcp`（zero-dependency stdio JSON-RPC 2.0，提供 `anta_search` / `anta_component` / `anta_template` / `anta_docs` / `anta_theme` / `anta_check_props` / `anta_doctor` / `anta_audit`）。"
].join("\n");

const POINTER_BLOCK = [
  "<!-- anta-ds:start -->",
  "## Anta Design System (anta-ds)",
  "",
  "Follow `AGENTS.md` and `.agent/skills/anta-design-system/SKILL.md` for all UI work:",
  "- Start new pages from `pnpm ds template --list` (`--scaffold <targetDir>`).",
  "- Inspect component contracts via `pnpm ds component <Name> [--props]` or MCP tool `anta_component` before coding.",
  "- Use `--anta-*`, `--el-*`, and Tailwind v4 `@theme` semantic tokens only; use `AtIcon` / `useRenderIcon` for all icons.",
  "- Run `pnpm ds generate --check` and `pnpm ds doctor` after design-system updates.",
  "<!-- anta-ds:end -->"
].join("\n");

export const VALID_INIT_TARGETS = ["agents", "mcp", "claude", "cursor", "gemini"];

function applyTextPointer(relPath, marker, content, dryRun) {
  const abs = path.join(REPO_ROOT, relPath);
  const exists = fs.existsSync(abs);
  const current = exists ? fs.readFileSync(abs, "utf8") : "";

  if (current.includes(marker)) {
    return { target: relPath, action: "unchanged", reason: "already configured" };
  }

  const next = exists
    ? `${current.trimEnd()}\n\n${content}\n`
    : `${content}\n`;

  if (!dryRun) {
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, next, "utf8");
  }
  return {
    target: relPath,
    action: exists ? "updated" : "created",
    dryRun
  };
}

function applyMcpConfig(dryRun) {
  const relPath = ".mcp.json";
  const abs = path.join(REPO_ROOT, relPath);
  const desired = {
    command: "node",
    args: ["scripts/anta-ds/mcp.mjs"]
  };

  let config = { mcpServers: {} };
  const exists = fs.existsSync(abs);
  if (exists) {
    try {
      const parsed = JSON.parse(fs.readFileSync(abs, "utf8"));
      config = parsed && typeof parsed === "object" ? parsed : { mcpServers: {} };
      if (!config.mcpServers || typeof config.mcpServers !== "object") {
        config.mcpServers = {};
      }
    } catch {
      return {
        target: relPath,
        action: "error",
        reason: "existing .mcp.json is not valid JSON"
      };
    }
  }

  const cur = config.mcpServers["anta-ds"];
  if (
    cur &&
    cur.command === desired.command &&
    Array.isArray(cur.args) &&
    cur.args.join(" ") === desired.args.join(" ")
  ) {
    return { target: relPath, action: "unchanged", reason: "already configured" };
  }

  config.mcpServers["anta-ds"] = desired;
  if (!dryRun) {
    fs.writeFileSync(abs, `${JSON.stringify(config, null, 2)}\n`, "utf8");
  }
  return {
    target: relPath,
    action: exists ? "updated" : "created",
    dryRun
  };
}

export function runInit({ targets = ["agents", "mcp"], dryRun = false } = {}) {
  const normalized = [...new Set(targets.map(t => t.trim().toLowerCase()).filter(Boolean))];
  const invalid = normalized.filter(t => !VALID_INIT_TARGETS.includes(t));
  if (invalid.length > 0) {
    return {
      invalidTargets: invalid,
      validTargets: VALID_INIT_TARGETS
    };
  }

  const actions = [];
  for (const target of normalized) {
    switch (target) {
      case "agents":
        actions.push(applyTextPointer("AGENTS.md", "anta-design-system", AGENTS_SECTION, dryRun));
        break;
      case "mcp":
        actions.push(applyMcpConfig(dryRun));
        break;
      case "claude":
        actions.push(applyTextPointer("CLAUDE.md", "anta-ds:start", POINTER_BLOCK, dryRun));
        break;
      case "gemini":
        actions.push(applyTextPointer("GEMINI.md", "anta-ds:start", POINTER_BLOCK, dryRun));
        break;
      case "cursor": {
        const cursorBody = [
          "---",
          "description: Anta Admin design system rules (anta-ds)",
          "alwaysApply: false",
          "globs:",
          "  - \"src/**/*.vue\"",
          "  - \"src/**/*.tsx\"",
          "  - \"src/style/**/*\"",
          "---",
          "",
          POINTER_BLOCK
        ].join("\n");
        actions.push(
          applyTextPointer(".cursor/rules/anta-ds.mdc", "anta-ds:start", cursorBody, dryRun)
        );
        break;
      }
    }
  }

  return {
    dryRun,
    targets: normalized,
    actions,
    hasErrors: actions.some(a => a.action === "error")
  };
}

function formatInitText(result) {
  const lines = [
    `Anta DS Init (${result.dryRun ? "dry-run" : "apply"}) — targets: ${result.targets.join(", ")}`,
    ""
  ];
  for (const a of result.actions) {
    lines.push(`  [${a.action.padEnd(9)}] ${a.target}${a.reason ? ` (${a.reason})` : ""}`);
  }
  return lines.join("\n");
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const { flags } = parseArgs(process.argv.slice(2));
  const rawTargets =
    typeof flags.targets === "string"
      ? flags.targets.split(",")
      : ["agents", "mcp"];
  const res = runInit({ targets: rawTargets, dryRun: Boolean(flags["dry-run"]) });
  if (res.invalidTargets) {
    const err = errorEnvelope(
      "INVALID_INIT_TARGETS",
      `不支持的 init 目标：${res.invalidTargets.join(", ")}`,
      res.validTargets
    );
    if (flags.json) printJson(err);
    else console.error(err.error);
    process.exit(1);
  }
  if (flags.json) printJson(okEnvelope("init", res));
  else console.log(formatInitText(res));
  if (res.hasErrors) process.exitCode = 1;
}
