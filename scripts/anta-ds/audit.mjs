import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  COMPONENTS_SRC_DIR,
  SCORES_FILE,
  listActualComponentDirs,
  listFilesRecursive,
  loadComponentDocs,
  loadScoreLedger,
  scanLegacyBrandResidue,
  toPosixRel
} from "./lib/registry.mjs";
import {
  TOOL_VERSION,
  okEnvelope,
  errorEnvelope,
  parseArgs,
  printJson
} from "./lib/json-envelope.mjs";

export const RUBRIC_SECTIONS = [
  { key: "accessibility", code: "§1", title: "无障碍（Accessibility）", weight: 16 },
  { key: "theming", code: "§2", title: "主题与 Token（Theming）", weight: 14 },
  { key: "publicApi", code: "§3", title: "公共 API 与契约（Public API）", weight: 14 },
  { key: "behavior", code: "§4", title: "行为与状态（Behavior）", weight: 12 },
  { key: "designStatic", code: "§5a", title: "设计规范-静态（Design Objective）", weight: 6 },
  { key: "designRendered", code: "§5b", title: "设计规范-渲染（Design Rendered）", weight: 4 },
  { key: "testing", code: "§6", title: "测试覆盖（Testing）", weight: 8 },
  { key: "codeHealth", code: "§7", title: "代码健康（Vue 3 & TS）", weight: 8 },
  { key: "docs", code: "§8", title: "文档与规范（Docs & Spec）", weight: 8 },
  { key: "i18n", code: "§9", title: "国际化与 RTL（i18n & RTL）", weight: 4 },
  { key: "responsive", code: "§10", title: "响应式与触控（Responsive & Touch）", weight: 4 },
  { key: "lifecycle", code: "§11", title: "生命周期与品牌对齐（Lifecycle）", weight: 2 }
];

function clampScore(value) {
  return Math.max(1, Math.min(5, Math.round(value)));
}

function scoreToGrade(score) {
  if (score >= 90) return "A";
  if (score >= 80) return "B";
  if (score >= 70) return "C";
  if (score >= 60) return "D";
  return "F";
}

function countMatches(text, regex) {
  const matches = text.match(regex);
  return matches ? matches.length : 0;
}

function isRealCodeLine(line) {
  const trimmed = line.trim();
  return trimmed.length > 0 && !trimmed.startsWith("//") && !trimmed.startsWith("*");
}

export function auditComponent(compName, doc, existingEntry = null) {
  const compDir = path.join(COMPONENTS_SRC_DIR, compName);
  const files = listFilesRecursive(compDir, [".vue", ".tsx", ".ts", ".css", ".scss"]);
  const codeFiles = files.filter(f => /\.(vue|tsx|ts)$/.test(f));
  const styleFiles = files.filter(f => /\.(css|scss)$/.test(f));
  const testFiles = listFilesRecursive(compDir, [".test.ts", ".spec.ts", ".test.tsx", ".spec.tsx"]);
  const hasReadme = fs.existsSync(path.join(compDir, "README.md"));
  const hasIndex =
    fs.existsSync(path.join(compDir, "index.ts")) ||
    fs.existsSync(path.join(compDir, "index.tsx"));

  const combinedCode = codeFiles
    .map(f => fs.readFileSync(f, "utf8"))
    .join("\n");
  const combinedStyles = [
    ...styleFiles.map(f => fs.readFileSync(f, "utf8")),
    ...codeFiles
      .filter(f => f.endsWith(".vue"))
      .flatMap(f => {
        const text = fs.readFileSync(f, "utf8");
        const styleBlocks = [...text.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)];
        return styleBlocks.map(m => m[1]);
      })
  ].join("\n");

  const findings = [];
  const addFinding = (section, severity, message, file = null) => {
    findings.push({ section, severity, message, ...(file ? { file } : {}) });
  };

  const naSections = new Set(doc?.auditHints?.naSections ?? []);
  if (doc?.auditHints?.nonInteractive) {
    naSections.add("i18n");
  }

  // §1 Accessibility
  let accessibility = null;
  if (!naSections.has("accessibility")) {
    let s = 4;
    const ariaCount = countMatches(combinedCode, /\b(aria-[a-z]+|role=|tabindex=|alt=)/gi);
    const clickableNonInteractive = countMatches(
      combinedCode,
      /<(div|span)[^>]*@click|onClick=\{\s*/g
    );
    const keyboardHandlers = countMatches(
      combinedCode,
      /(keydown|keyup|keypress|onKeydown|onKeyup)/gi
    );
    if (clickableNonInteractive > 0 && keyboardHandlers === 0) {
      s -= 1.5;
      addFinding("§1", "warning", `检测到 ${clickableNonInteractive} 处 div/span 点击事件且缺少键盘交互处理。`);
    }
    if (ariaCount > 0) s += 0.5;
    if (doc?.a11y) s += 0.5;
    if (/<img\b(?![^>]*\balt=)/i.test(combinedCode)) {
      s -= 1;
      addFinding("§1", "warning", "检测到 <img> 缺少 alt 属性。");
    }
    accessibility = clampScore(s);
  }

  // §2 Theming & Tokens
  let theming = null;
  if (!naSections.has("theming")) {
    let s = 4;
    const tokenHits = countMatches(
      `${combinedCode}\n${combinedStyles}`,
      /var\(--(?:anta|el)-|bg-bg_color|text-primary|text-text_color_/g
    );
    const rawHexHits = countMatches(
      combinedStyles,
      /#(?:[0-9a-fA-F]{3,8})\b/g
    );
    const templateHexHits = countMatches(
      combinedCode,
      /(?:bg|text|border)-\[#[0-9a-fA-F]{3,8}\]/g
    );
    const totalRawColors = rawHexHits + templateHexHits;
    if (tokenHits === 0 && totalRawColors > 0) {
      s -= 2;
      addFinding("§2", "warning", `检测到 ${totalRawColors} 处硬编码色值且未引用语义化 Token（--anta-* / --el-* / Tailwind @theme）。`);
    } else if (totalRawColors > 6) {
      s -= 1.5;
      addFinding("§2", "warning", `检测到较多硬编码色值（${totalRawColors} 处），建议收敛至 CSS 变量 Token。`);
    } else if (totalRawColors > 0) {
      s -= 0.5;
      addFinding("§2", "info", `存在 ${totalRawColors} 处硬编码色值，后续主题化时可逐步收敛。`);
    }
    if (tokenHits > 0) s += 0.5;
    if (/\bdark:|useDark|html\.dark/.test(combinedCode + combinedStyles)) s += 0.5;
    theming = clampScore(s);
  }

  // §3 Public API & Contract
  let publicApi = 3;
  if (hasIndex) publicApi += 1;
  else addFinding("§3", "blocking", "缺少统一入口文件 index.ts / index.tsx。");
  if (/defineProps<|interface\s+\w*Props|type\s+\w*Props|PropType</.test(combinedCode)) {
    publicApi += 0.5;
  } else {
    publicApi -= 0.5;
    addFinding("§3", "info", "建议补充完整的 TypeScript Props 类型声明。");
  }
  if (/type:\s*Number\s*\|\|\s*String/.test(combinedCode)) {
    publicApi -= 1.5;
    addFinding("§3", "blocking", "发现无效 Vue prop 类型写法 `Number || String`（运行时仅保留 Number），应改为 `[Number, String]`。");
  }
  if (/default:\s*\(\)\s*=>\s*\{\}/.test(combinedCode)) {
    publicApi -= 0.5;
    addFinding("§3", "info", "检测到空函数体默认工厂 `() => {}`（实际返回 undefined），对象默认值应为 `() => ({})`。");
  }
  publicApi = clampScore(publicApi);

  // §4 Behavior & States
  let behavior = null;
  if (!naSections.has("behavior")) {
    let s = 3.5;
    const hasAsyncOrTimers = /(setInterval|setTimeout|requestAnimationFrame|addEventListener|ResizeObserver|MutationObserver)/.test(combinedCode);
    const hasCleanup = /(onUnmounted|onBeforeUnmount|tryOnUnmounted|useTimeoutFn|useEventListener|useResizeObserver)/.test(combinedCode);
    if (hasAsyncOrTimers && !hasCleanup) {
      s -= 1.5;
      addFinding("§4", "warning", "检测到定时器/监听器/Observer，但未发现对应的卸载清理钩子。");
    } else if (hasAsyncOrTimers && hasCleanup) {
      s += 0.5;
    }
    if (/\b(disabled|loading|error|empty|readonly)\b/.test(combinedCode)) s += 0.5;
    if (/vue\/no-mutating-props/.test(combinedCode)) {
      s -= 1;
      addFinding("§4", "warning", "检测到直接修改 props（vue/no-mutating-props 禁用注释），违背单向数据流。");
    }
    behavior = clampScore(s);
  }

  // §5a Design Conventions (Static)
  let designStatic = 4;
  const importantHits = countMatches(combinedStyles, /!important/g);
  if (importantHits > 3) {
    designStatic -= 1.5;
    addFinding("§5a", "warning", `样式中出现 ${importantHits} 处 !important，可能破坏样式层级可覆盖性。`);
  } else if (importantHits > 0) {
    designStatic -= 0.5;
    addFinding("§5a", "info", `样式中存在 ${importantHits} 处 !important。`);
  }
  const hasUnscopedVueStyle = codeFiles
    .filter(f => f.endsWith(".vue"))
    .some(f => /<style(?![^>]*\bscoped\b)[^>]*>/.test(fs.readFileSync(f, "utf8")));
  if (hasUnscopedVueStyle) {
    designStatic -= 0.5;
    addFinding("§5a", "info", "存在未加 scoped 的 Vue <style> 块，注意命名空间隔离。");
  }
  if (/border-radius|rounded/.test(combinedCode + combinedStyles)) designStatic += 0.5;
  designStatic = clampScore(designStatic);

  // §5b Design Conventions (Rendered - manual visual review, preserved across runs)
  const designRendered =
    typeof existingEntry?.sections?.designRendered === "number"
      ? clampScore(existingEntry.sections.designRendered)
      : null;

  // §6 Testing
  const testing = testFiles.length >= 2 ? 5 : testFiles.length === 1 ? 4 : 1;
  if (testFiles.length === 0) {
    addFinding("§6", "info", "尚无组件单测（*.spec.ts / *.test.ts）。");
  }

  // §7 Code Health (Vue 3 & TS)
  let codeHealth = 4.5;
  const consoleHits = countMatches(combinedCode, /\bconsole\.(log|debug)\s*\(/g);
  if (consoleHits > 0) {
    codeHealth -= 0.5;
    addFinding("§7", "info", `存在 ${consoleHits} 处 console.log/debug。`);
  }
  const anyHits = countMatches(combinedCode, /:\s*any\b|\bas\s+any\b/g);
  if (anyHits >= 8) {
    codeHealth -= 1.5;
    addFinding("§7", "warning", `类型声明中出现 ${anyHits} 处 any，建议逐步收紧类型。`);
  } else if (anyHits >= 3) {
    codeHealth -= 0.5;
    addFinding("§7", "info", `类型声明中存在 ${anyHits} 处 any。`);
  }
  if (/v-html=/.test(combinedCode)) {
    codeHealth -= 1;
    addFinding("§7", "warning", "检测到 v-html 使用，请确认输入已完成安全过滤。");
  }
  if (/innerHTML\s*:/.test(combinedCode) && !/sanitizeSvg/.test(combinedCode)) {
    codeHealth -= 1;
    addFinding("§7", "warning", "检测到 innerHTML 渲染且未检测到显式消毒函数。");
  }
  if (/\bwithInstall\b/.test(combinedCode)) {
    codeHealth -= 1.5;
    addFinding("§7", "blocking", "检测到已废除的 withInstall 用法。");
  }
  if (/<script\s+setup\s+lang="ts">/.test(combinedCode) || codeFiles.some(f => f.endsWith(".tsx"))) {
    codeHealth += 0.5;
  }
  codeHealth = clampScore(codeHealth);

  // §8 Docs & Spec
  let docs = 1;
  if (doc) {
    docs = 2.5;
    if (doc.summary) docs += 0.5;
    if (Array.isArray(doc.props) && doc.props.length > 0) docs += 0.5;
    if (doc.example) docs += 0.5;
    if (Array.isArray(doc.do) && doc.do.length > 0) docs += 0.5;
    if (hasReadme) docs += 0.5;
  } else {
    addFinding("§8", "blocking", "缺少 design-system/components/<Name>.doc.mjs 结构化规范文档。");
  }
  docs = clampScore(docs);

  // §9 i18n & RTL
  let i18n = null;
  if (!naSections.has("i18n")) {
    const usesI18n = /(\$t|useI18n|transformI18n)/.test(combinedCode);
    const uiLines = combinedCode.split(/\r?\n/).filter(isRealCodeLine);
    const hardcodedCjk = uiLines.filter(
      l => /["'>][\s]*[\u4e00-\u9fa5]{2,}/.test(l) && !/errorMsg|throw|warn|console/.test(l)
    ).length;
    if (usesI18n && hardcodedCjk === 0) i18n = 5;
    else if (usesI18n) i18n = 4;
    else if (hardcodedCjk === 0) i18n = 4;
    else {
      i18n = hardcodedCjk > 4 ? 2 : 3;
      addFinding("§9", "info", `检测到约 ${hardcodedCjk} 行潜在硬编码中文文案，建议逐步接入 locales/ 与 $t()。`);
    }
  }

  // §10 Responsive & Touch
  let responsive = null;
  if (!naSections.has("responsive")) {
    let s = 3.5;
    if (/@media|flex-wrap|w-full|max-w-|sm:|md:|lg:|xl:|xs:|deviceDetection|ResizeObserver/.test(combinedCode + combinedStyles)) {
      s += 1;
    }
    const rigidWidthHits = countMatches(combinedStyles, /width\s*:\s*(?:[4-9]\d\d|\d{4,})px/g);
    if (rigidWidthHits > 0) {
      s -= 1;
      addFinding("§10", "info", `检测到 ${rigidWidthHits} 处大尺寸固定像素宽度（>=400px），注意窄屏溢出风险。`);
    }
    responsive = clampScore(s);
  }

  // §11 Lifecycle & Brand Alignment
  let lifecycle = 4;
  const legacyHits = [];
  for (const f of files) {
    const content = fs.readFileSync(f, "utf8");
    for (const hit of scanLegacyBrandResidue(content)) {
      legacyHits.push({ ...hit, file: toPosixRel(f) });
    }
  }
  const hasCompatIconAlias =
    /IconifyIconOffline|IconifyIconOnline|FontIcon/.test(combinedCode);
  const hasIconfontAssets = files.some(f => f.includes(`${path.sep}iconfont${path.sep}`));
  if (legacyHits.length > 0) {
    lifecycle -= 2;
    addFinding(
      "§11",
      "warning",
      `检测到 ${legacyHits.length} 处历史品牌残留（待迁移阶段统一清除）。`,
      legacyHits[0].file
    );
  }
  if (hasCompatIconAlias) {
    lifecycle -= 1;
    addFinding("§11", "warning", "检测到旧图标别名导出（IconifyIconOffline/Online/FontIcon），应仅保留 AtIcon / useRenderIcon。");
  }
  if (hasIconfontAssets) {
    lifecycle -= 1;
    addFinding("§11", "warning", "检测到内置 iconfont 资产目录，建议统一迁移到 AtIcon / Iconify。");
  }
  if (doc?.migrationStatus === "aligned") {
    lifecycle += 1;
  } else if (doc?.migrationStatus === "pending") {
    addFinding("§11", "info", `组件目录待按 AGENTS.md 迁移为目标名 ${doc.targetName ?? "At*"}。`);
  }
  lifecycle = clampScore(lifecycle);

  const sections = {
    accessibility,
    theming,
    publicApi,
    behavior,
    designStatic,
    designRendered,
    testing,
    codeHealth,
    docs,
    i18n,
    responsive,
    lifecycle
  };

  let weightedSum = 0;
  let activeWeight = 0;
  for (const sec of RUBRIC_SECTIONS) {
    const val = sections[sec.key];
    if (typeof val === "number") {
      weightedSum += (val / 5) * sec.weight;
      activeWeight += sec.weight;
    }
  }
  const score = activeWeight > 0 ? Math.round((weightedSum / activeWeight) * 100) : 0;
  const blockingCount = findings.filter(f => f.severity === "blocking").length;
  const grade = scoreToGrade(score);

  return {
    name: compName,
    targetName: doc?.targetName ?? null,
    migrationStatus: doc?.migrationStatus ?? "pending",
    score,
    grade,
    activeWeight,
    totalWeight: 100,
    blockingCount,
    warningCount: findings.filter(f => f.severity === "warning").length,
    sections,
    findings
  };
}

export async function runAudit({ component = null, write = false } = {}) {
  const docs = await loadComponentDocs();
  const docMap = new Map(docs.map(d => [d.name, d]));
  const existingLedger = loadScoreLedger();
  const existingMap = new Map(
    (existingLedger?.components ?? []).map(c => [c.name, c])
  );

  const allDirs = listActualComponentDirs();
  const targets = component
    ? allDirs.filter(d => d.toLowerCase() === component.toLowerCase())
    : allDirs;

  if (component && targets.length === 0) {
    return { notFound: true, suggestions: allDirs };
  }

  const results = targets.map(name =>
    auditComponent(name, docMap.get(name) ?? null, existingMap.get(name) ?? null)
  );

  const avgScore =
    results.length > 0
      ? Math.round(results.reduce((acc, r) => acc + r.score, 0) / results.length)
      : 0;
  const gradeDist = { A: 0, B: 0, C: 0, D: 0, F: 0 };
  for (const r of results) gradeDist[r.grade] += 1;

  const summary = {
    auditedCount: results.length,
    averageScore: avgScore,
    averageGrade: scoreToGrade(avgScore),
    gradeDistribution: gradeDist,
    totalBlocking: results.reduce((acc, r) => acc + r.blockingCount, 0),
    totalWarnings: results.reduce((acc, r) => acc + r.warningCount, 0)
  };

  if (write && !component) {
    const ledger = {
      schemaVersion: "1.0.0",
      rubricVersion: "1.0.0",
      generatedBy: `anta-ds/${TOOL_VERSION}`,
      generatedAt: new Date().toISOString(),
      rubric: RUBRIC_SECTIONS,
      summary,
      components: results
    };
    fs.writeFileSync(SCORES_FILE, `${JSON.stringify(ledger, null, 2)}\n`, "utf8");
  }

  return {
    summary,
    components: results,
    writtenTo: write && !component ? toPosixRel(SCORES_FILE) : null
  };
}

function formatAuditText(result) {
  const lines = [
    `Anta DS Component Audit — ${result.summary.auditedCount} components`,
    `Average: ${result.summary.averageScore}/100 (${result.summary.averageGrade}) | Blocking: ${result.summary.totalBlocking} | Warnings: ${result.summary.totalWarnings}`,
    `Grades: A=${result.summary.gradeDistribution.A} B=${result.summary.gradeDistribution.B} C=${result.summary.gradeDistribution.C} D=${result.summary.gradeDistribution.D} F=${result.summary.gradeDistribution.F}`,
    ""
  ];
  for (const c of result.components) {
    lines.push(
      `- ${c.name.padEnd(20)} ${String(c.score).padStart(3)}/100 [${c.grade}]  blocking=${c.blockingCount} warn=${c.warningCount} status=${c.migrationStatus}`
    );
    if (result.components.length === 1) {
      lines.push("  Sections:");
      for (const sec of RUBRIC_SECTIONS) {
        const val = c.sections[sec.key];
        const label = val === null ? "N/A" : `${val}/5`;
        lines.push(`    ${sec.code.padEnd(4)} ${sec.title.padEnd(36)} ${label} (w=${sec.weight})`);
      }
      if (c.findings.length > 0) {
        lines.push("  Findings:");
        for (const f of c.findings) {
          lines.push(`    [${f.severity}] ${f.section} ${f.message}${f.file ? ` (${f.file})` : ""}`);
        }
      }
    }
  }
  if (result.writtenTo) {
    lines.push("", `Ledger written to ${result.writtenTo}`);
  }
  return lines.join("\n");
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const { flags } = parseArgs(process.argv.slice(2));
  const component = typeof flags.component === "string" ? flags.component : null;
  const write = Boolean(flags.write);
  const asJson = Boolean(flags.json);
  const res = await runAudit({ component, write });
  if (res.notFound) {
    const err = errorEnvelope("COMPONENT_NOT_FOUND", `未找到组件 "${component}"`, res.suggestions.slice(0, 8));
    if (asJson) printJson(err);
    else console.error(err.error);
    process.exit(1);
  }
  if (asJson) printJson(okEnvelope("audit", res));
  else console.log(formatAuditText(res));
}
