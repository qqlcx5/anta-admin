import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  DESIGN_SYSTEM_DIR,
  LLMS_FULL_TXT_FILE,
  LLMS_TXT_FILE,
  REPO_ROOT,
  SCORES_FILE,
  SKILL_DIR,
  listActualComponentDirs,
  listFilesRecursive,
  loadComponentDocs,
  loadScoreLedger,
  loadTemplates,
  parseThemesAndTokens,
  readPackageJson,
  scanLegacyBrandResidue,
  toPosixRel
} from "./lib/registry.mjs";
import { buildLlmsFullTxt, buildLlmsTxt } from "./generate.mjs";
import { checkPropsDrift } from "./lib/props-drift.mjs";
import { checkThemes } from "./lib/theme-tools.mjs";
import { okEnvelope, parseArgs, printJson } from "./lib/json-envelope.mjs";

function parseMinVersion(range) {
  const m = /(\d+)\.(\d+)\.(\d+)/.exec(range ?? "");
  return m ? m.slice(1).map(Number) : null;
}

function compareSemver(cur, min) {
  for (let i = 0; i < 3; i += 1) {
    if (cur[i] > min[i]) return 1;
    if (cur[i] < min[i]) return -1;
  }
  return 0;
}

export async function runDoctor() {
  const checks = [];
  const addCheck = (id, status, title, details) => {
    checks.push({ id, status, title, details });
  };

  // 1. Node engine check
  const pkg = readPackageJson();
  const minNode = parseMinVersion(pkg.engines?.node);
  const curNode = parseMinVersion(process.version);
  if (minNode && curNode && compareSemver(curNode, minNode) >= 0) {
    addCheck("runtime-node", "pass", "Node.js 版本检查", `${process.version} 满足 ${pkg.engines.node}`);
  } else {
    addCheck("runtime-node", "fail", "Node.js 版本检查", `${process.version} 不满足 ${pkg.engines?.node ?? "未声明"}`);
  }

  // 2. Agent surfaces (AGENTS.md & SKILL.md)
  const agentsPath = path.join(REPO_ROOT, "AGENTS.md");
  const skillPath = path.join(SKILL_DIR, "SKILL.md");
  const hasAgentsPointer =
    fs.existsSync(agentsPath) &&
    fs.readFileSync(agentsPath, "utf8").includes("anta-design-system");
  const hasSkill = fs.existsSync(skillPath);
  addCheck(
    "agent-surfaces",
    hasAgentsPointer && hasSkill ? "pass" : "fail",
    "Agent 入口配置（AGENTS.md & SKILL.md）",
    `AGENTS.md 指针: ${hasAgentsPointer ? "已配置" : "缺失"}；SKILL.md: ${hasSkill ? "已就绪" : "缺失"}`
  );

  // 3. Component doc coverage
  const actualDirs = listActualComponentDirs();
  const docs = await loadComponentDocs();
  const docNames = new Set(docs.map(d => d.name));
  const missingDocs = actualDirs.filter(name => !docNames.has(name));
  const orphanDocs = docs.map(d => d.name).filter(name => !actualDirs.includes(name));
  addCheck(
    "component-doc-coverage",
    missingDocs.length === 0 && orphanDocs.length === 0 ? "pass" : "fail",
    "组件规范文档同步率",
    `源码目录 ${actualDirs.length} 个，规范文档 ${docs.length} 份` +
      (missingDocs.length ? `；缺失: ${missingDocs.join(", ")}` : "") +
      (orphanDocs.length ? `；孤立: ${orphanDocs.join(", ")}` : "")
  );

  // 4. Templates availability
  const templates = await loadTemplates();
  const brokenTemplates = templates.filter(t =>
    t.files.some(f => !fs.existsSync(path.join(REPO_ROOT, f)))
  );
  addCheck(
    "templates-integrity",
    templates.length > 0 && brokenTemplates.length === 0 ? "pass" : "fail",
    "页面模板完整性",
    `共 ${templates.length} 个模板` +
      (brokenTemplates.length
        ? `；文件缺失: ${brokenTemplates.map(t => t.name).join(", ")}`
        : "，全部文件就绪")
  );

  // 5. Design tokens & themes
  const parsedTokens = parseThemesAndTokens();
  const themeCheck = checkThemes();
  addCheck(
    "tokens-and-themes",
    parsedTokens.themes.length > 0 &&
      parsedTokens.rootTokens.length > 0 &&
      themeCheck.summary.healthy
      ? "pass"
      : "fail",
    "主题与 Token 源及键完整性检查",
    `已解析 ${parsedTokens.themes.length} 套主题（标准键 ${themeCheck.summary.canonicalKeyCount} 个，缺键/重复/空值主题 ${themeCheck.summary.inconsistentThemeCount} 个，:root 缺失 ${themeCheck.summary.missingInRootCount} 个），${parsedTokens.rootTokens.length} 个 :root Token，${parsedTokens.tailwindTokens.length} 个 Tailwind @theme 映射`
  );

  // 5b. MCP config (.mcp.json)
  const mcpPath = path.join(REPO_ROOT, ".mcp.json");
  let mcpOk = false;
  let mcpDetail = "缺少 .mcp.json（可运行 pnpm ds init --targets mcp）";
  if (fs.existsSync(mcpPath)) {
    try {
      const mcpJson = JSON.parse(fs.readFileSync(mcpPath, "utf8"));
      const entry = mcpJson?.mcpServers?.["anta-ds"];
      const scriptArg = entry?.args?.[0];
      if (
        entry?.command === "node" &&
        typeof scriptArg === "string" &&
        fs.existsSync(path.join(REPO_ROOT, scriptArg))
      ) {
        mcpOk = true;
        mcpDetail = `已配置 anta-ds -> ${entry.command} ${scriptArg}`;
      } else {
        mcpDetail = ".mcp.json 中 anta-ds 配置缺失或脚本路径不存在";
      }
    } catch {
      mcpDetail = ".mcp.json 不是合法 JSON";
    }
  }
  addCheck("mcp-config", mcpOk ? "pass" : "warn", "MCP 客户端配置（.mcp.json）", mcpDetail);

  // 5c. Component Props drift check (AST vs *.doc.mjs)
  const drift = await checkPropsDrift();
  const driftedSample = drift.components
    .filter(c => c.unknownInSource.length > 0)
    .slice(0, 3)
    .map(c => `${c.name}(${c.unknownInSource.join(",")})`);
  addCheck(
    "props-drift",
    drift.summary.staleDocPropCount === 0 ? "pass" : "warn",
    "组件 Props 漂移校验（源码 AST vs *.doc.mjs）",
    drift.summary.staleDocPropCount === 0
      ? `已校验 ${drift.summary.checkedCount} 个组件，零虚构/过期文档 Prop（另有 ${drift.summary.undocumentedPropCount} 个透传/未录入源码字段）`
      : `发现 ${drift.summary.driftedComponents} 个组件共 ${drift.summary.staleDocPropCount} 个文档 Prop 未在源码声明中匹配到：${driftedSample.join("；")}`
  );

  // 6. Audit ledger sync
  const ledger = loadScoreLedger();
  const ledgerMatches =
    ledger && Array.isArray(ledger.components) && ledger.components.length === actualDirs.length;
  addCheck(
    "audit-ledger",
    ledgerMatches ? "pass" : "warn",
    "组件审计台账（component-scores.json）",
    ledger
      ? `${ledger.components.length}/${actualDirs.length} 组件已记录，平均分 ${ledger.summary?.averageScore ?? "?"}/100 (${ledger.summary?.averageGrade ?? "?"})`
      : `尚未生成 ${toPosixRel(SCORES_FILE)}，运行 pnpm ds audit --write`
  );

  // 7. llms.txt & llms-full.txt freshness
  const expectedLlms = await buildLlmsTxt();
  const expectedLlmsFull = await buildLlmsFullTxt();
  const curLlms = fs.existsSync(LLMS_TXT_FILE)
    ? fs.readFileSync(LLMS_TXT_FILE, "utf8")
    : null;
  const curLlmsFull = fs.existsSync(LLMS_FULL_TXT_FILE)
    ? fs.readFileSync(LLMS_FULL_TXT_FILE, "utf8")
    : null;
  const llmsFresh = curLlms === expectedLlms && curLlmsFull === expectedLlmsFull;
  addCheck(
    "llms-freshness",
    llmsFresh ? "pass" : "warn",
    "llms.txt / llms-full.txt 同步状态",
    llmsFresh ? "与当前规范源完全一致" : "已过期或缺失，运行 pnpm ds generate 重新生成"
  );

  // 8. Brand cleanliness inside new design-system assets & tooling (strict fail)
  const dsFiles = [
    ...listFilesRecursive(DESIGN_SYSTEM_DIR, [".mjs", ".vue", ".ts", ".md", ".txt", ".json"]),
    ...listFilesRecursive(SKILL_DIR, [".md"]),
    ...listFilesRecursive(path.join(REPO_ROOT, "scripts/anta-ds"), [".mjs"])
  ].filter(f => !f.endsWith("component-scores.json"));
  const dsHits = [];
  for (const f of dsFiles) {
    const content = fs.readFileSync(f, "utf8");
    for (const hit of scanLegacyBrandResidue(content)) {
      dsHits.push({ file: toPosixRel(f), ...hit });
    }
  }
  addCheck(
    "ds-brand-cleanliness",
    dsHits.length === 0 ? "pass" : "fail",
    "新增设计系统资产零历史品牌检查",
    dsHits.length === 0
      ? `已扫描 ${dsFiles.length} 个文件，零残留`
      : `发现 ${dsHits.length} 处残留，首处: ${dsHits[0].file}:${dsHits[0].line}`
  );

  // 9. Existing src/ brand & prefix migration status (warn-only while src/ is untouched)
  const srcFiles = listFilesRecursive(path.join(REPO_ROOT, "src"), [".vue", ".tsx", ".ts", ".scss", ".css"]);
  const srcHits = [];
  for (const f of srcFiles) {
    const content = fs.readFileSync(f, "utf8");
    for (const hit of scanLegacyBrandResidue(content)) {
      srcHits.push({ file: toPosixRel(f), ...hit });
    }
  }
  const alignedCount = docs.filter(d => d.migrationStatus === "aligned").length;
  const partialCount = docs.filter(d => d.migrationStatus === "partial").length;
  const pendingCount = docs.filter(d => d.migrationStatus === "pending").length;
  addCheck(
    "src-migration-status",
    srcHits.length === 0 && pendingCount === 0 ? "pass" : "warn",
    "源码前缀对齐与历史残留进度（只读报告）",
    `组件对齐: aligned=${alignedCount} partial=${partialCount} pending=${pendingCount}；src/ 历史残留命中 ${srcHits.length} 处` +
      (srcHits.length > 0 ? `（示例: ${srcHits.slice(0, 3).map(h => `${h.file}:${h.line}`).join(", ")}）` : "")
  );

  const summary = {
    passed: checks.filter(c => c.status === "pass").length,
    warned: checks.filter(c => c.status === "warn").length,
    failed: checks.filter(c => c.status === "fail").length,
    total: checks.length,
    healthy: checks.every(c => c.status !== "fail")
  };

  return { summary, checks };
}

function formatDoctorText(result) {
  const icon = { pass: "PASS", warn: "WARN", fail: "FAIL" };
  const lines = [
    `Anta DS Doctor — ${result.summary.passed} pass, ${result.summary.warned} warn, ${result.summary.failed} fail`,
    ""
  ];
  for (const c of result.checks) {
    lines.push(`[${icon[c.status]}] ${c.title}`);
    lines.push(`       ${c.details}`);
  }
  return lines.join("\n");
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const { flags } = parseArgs(process.argv.slice(2));
  const result = await runDoctor();
  if (flags.json) printJson(okEnvelope("doctor", result));
  else console.log(formatDoctorText(result));
  if (!result.summary.healthy) process.exitCode = 1;
}
