#!/usr/bin/env node
/**
 * Read-only diff helper for migrating vue-pure-admin updates into anta-admin.
 * Uses only Node.js built-ins and `git diff --no-index`.
 */

import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const IGNORED_DIRS = new Set([
  ".git",
  "node_modules",
  "dist",
  "vue-pure-admin",
  ".agent",
  ".agents"
]);

const IGNORED_FILES = new Set([
  ".DS_Store",
  ".eslintcache",
  "pnpm-lock.yaml",
  "AGENTS.md"
]);

const EXCLUDED_UPSTREAM_PREFIXES = [
  "CHANGELOG",
  "README.en-US.md",
  ".github/",
  ".husky/",
  "src/assets/iconfont/"
];

const EXCLUDED_UPSTREAM_EXACT = new Set([
  ".dockerignore",
  ".nvmrc",
  "Dockerfile",
  "README.md",
  "public/logo.svg",
  "src/components/ReIcon/src/iconfont.ts",
  "src/components/ReIcon/src/iconifyIconOffline.ts",
  "src/components/ReIcon/src/iconifyIconOnline.ts"
]);

const LOCAL_ONLY_PREFIXES = [
  "src/components/ReDescriptions/",
  "src/components/RePureTable/",
  "src/components/ReIcon/README.md",
  "src/components/ReIcon/src/AtIcon.vue"
];

const LOCAL_ONLY_EXACT = new Set([
  "public/apple-touch-icon.png",
  "public/favicon.png",
  "public/logo.png",
  "src/utils/clone.ts",
  "src/utils/color.ts",
  "src/utils/dom.ts",
  "src/utils/download.ts",
  "src/utils/hooks.ts",
  "src/utils/index.ts",
  "src/utils/is.ts",
  "src/utils/storage.ts",
  "src/utils/tools.ts",
  "src/utils/withInstall.ts"
]);

const EXCLUDED_PKGS = new Set([
  "@pureadmin/descriptions",
  "@pureadmin/table",
  "@pureadmin/utils"
]);

const LOCAL_KEEP_PKGS = new Set(["lodash-es", "@types/lodash-es"]);

const CONFIG_FILES = new Set([
  ".nvmrc",
  "Dockerfile",
  "pnpm-workspace.yaml",
  "tsconfig.json",
  "vite.config.ts",
  "eslint.config.js",
  "stylelint.config.js",
  "postcss.config.js",
  "commitlint.config.js",
  ".lintstagedrc",
  ".prettierrc.js",
  ".gitignore"
]);

const BRAND_NOISE_FILES = new Set([
  "build/info.ts",
  "build/optimize.ts",
  "index.html",
  "public/platform-config.json",
  "src/utils/README.md",
  "src/views/about/index.vue"
]);

const BINARY_EXT_RE =
  /\.(png|jpg|jpeg|gif|ico|mp3|wasm|ttf|woff|woff2)$/i;

const NOISE_TOKENS = [
  'from "@/utils"',
  'from "@pureadmin/utils"',
  'from "./storage"',
  'from "./is"',
  'from "./clone"',
  'from "./tools"',
  "withInstall",
  "@pureadmin/utils",
  "@pureadmin/descriptions",
  "@pureadmin/table",
  "@/components/RePureTable",
  "@/components/ReDescriptions",
  "pure-admin-table",
  "PureTable 组件",
  "github.com/qqlcx5/anta-admin",
  "github.com/pure-admin/vue-pure-admin",
  "src/assets/iconfont/iconfont.js",
  "AtIcon",
  "IconifyIconOffline",
  "IconifyIconOnline",
  "FontIcon",
  "antaLogin",
  "anta-",
  "pure-",
  "Anta Admin",
  "PureAdmin",
  "vue-pure-admin",
  't("buttons.anta',
  't("buttons.pure'
];

const CAMEL_BRAND_RE = /\b(anta|pure)[A-Z][A-Za-z0-9]*\b/;

function parseArgs(argv) {
  const opts = {
    current: ".",
    upstream: "vue-pure-admin",
    base: null,
    maxLines: 40
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--current" && argv[i + 1]) {
      opts.current = argv[++i];
    } else if (arg === "--upstream" && argv[i + 1]) {
      opts.upstream = argv[++i];
    } else if (arg === "--base" && argv[i + 1]) {
      opts.base = argv[++i];
    } else if (arg === "--max-lines" && argv[i + 1]) {
      const parsed = Number.parseInt(argv[++i], 10);
      if (Number.isFinite(parsed) && parsed > 0) opts.maxLines = parsed;
    } else if (arg === "--help" || arg === "-h") {
      console.log(
        "Usage: node diff_upstream.mjs [--current .] [--upstream vue-pure-admin] [--base <dir>] [--max-lines 40]"
      );
      process.exit(0);
    } else {
      throw new Error(`Unknown or incomplete argument: ${arg}`);
    }
  }
  return opts;
}

function listFiles(root) {
  const result = new Set();
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (!IGNORED_DIRS.has(entry.name)) walk(path.join(dir, entry.name));
      } else if (entry.isFile() && !IGNORED_FILES.has(entry.name)) {
        const rel = path
          .relative(root, path.join(dir, entry.name))
          .split(path.sep)
          .join("/");
        if (!rel.startsWith(".husky/_/")) result.add(rel);
      }
    }
  }
  walk(root);
  return result;
}

function isExcludedUpstream(rel) {
  return (
    EXCLUDED_UPSTREAM_EXACT.has(rel) ||
    EXCLUDED_UPSTREAM_PREFIXES.some(prefix => rel.startsWith(prefix))
  );
}

function isLocalOnly(rel) {
  return (
    LOCAL_ONLY_EXACT.has(rel) ||
    LOCAL_ONLY_PREFIXES.some(prefix => rel.startsWith(prefix))
  );
}

function isNoiseLine(line) {
  const s = line.slice(1).trim();
  if (!s) return true;
  if (NOISE_TOKENS.some(tok => s.includes(tok))) return true;
  return CAMEL_BRAND_RE.test(s);
}

function readText(filePath) {
  return fs.readFileSync(filePath, "utf8");
}

function gitUnifiedDiff(leftPath, rightPath) {
  try {
    return execFileSync(
      "git",
      ["diff", "--no-index", "--unified=1", "--", leftPath, rightPath],
      { encoding: "utf8", maxBuffer: 10 * 1024 * 1024 }
    );
  } catch (err) {
    // git diff --no-index exits with 1 when files differ
    if (err && err.status === 1 && typeof err.stdout === "string") {
      return err.stdout;
    }
    throw err;
  }
}

function diffPackageJson(curPath, upPath) {
  console.log("\n## package.json Diff");
  const cur = JSON.parse(readText(curPath));
  const up = JSON.parse(readText(upPath));

  for (const section of ["scripts", "engines"]) {
    const curS = cur[section] ?? {};
    const upS = up[section] ?? {};
    const keys = [...new Set([...Object.keys(curS), ...Object.keys(upS)])].sort();
    const changes = keys.filter(k => curS[k] !== upS[k]);
    if (changes.length > 0) {
      console.log(`\n### ${section}`);
      for (const k of changes) {
        console.log(`- \`${k}\`: \`${curS[k]}\` -> \`${upS[k]}\``);
      }
    }
  }

  for (const section of ["dependencies", "devDependencies"]) {
    const curD = cur[section] ?? {};
    const upD = up[section] ?? {};
    const keys = [...new Set([...Object.keys(curD), ...Object.keys(upD)])].sort();
    const updates = [];
    const added = [];
    const removed = [];
    for (const pkg of keys) {
      if (EXCLUDED_PKGS.has(pkg) || LOCAL_KEEP_PKGS.has(pkg)) continue;
      const cv = curD[pkg];
      const uv = upD[pkg];
      if (cv === uv) continue;
      if (cv === undefined) added.push([pkg, uv]);
      else if (uv === undefined) removed.push([pkg, cv]);
      else updates.push([pkg, cv, uv]);
    }
    if (updates.length > 0 || added.length > 0 || removed.length > 0) {
      console.log(`\n### ${section} (excluding @pureadmin/* and local lodash-es)`);
      for (const [pkg, cv, uv] of updates) {
        console.log(`- UPDATE \`${pkg}\`: \`${cv}\` -> \`${uv}\``);
      }
      for (const [pkg, uv] of added) {
        console.log(`- ADD \`${pkg}\`: \`${uv}\``);
      }
      for (const [pkg, cv] of removed) {
        console.log(`- REMOVE \`${pkg}\`: \`${cv}\``);
      }
    }
  }
}

function printSubstantiveDiffs(title, files, leftRoot, rightRoot, maxLines) {
  const hits = [];
  for (const rel of files) {
    const leftPath = path.join(leftRoot, rel);
    const rightPath = path.join(rightRoot, rel);
    if (fs.readFileSync(leftPath).equals(fs.readFileSync(rightPath))) continue;

    const lines = gitUnifiedDiff(leftPath, rightPath).split(/\r?\n/);
    const startIdx = lines.findIndex(line => line.startsWith("@@"));
    if (startIdx === -1) continue;
    const hunks = lines.slice(startIdx).filter((l, i, arr) => i < arr.length - 1 || l !== "");
    const changed = hunks.filter(
      l =>
        (l.startsWith("+") || l.startsWith("-")) &&
        !l.startsWith("+++") &&
        !l.startsWith("---")
    );
    if (changed.some(l => !isNoiseLine(l))) {
      hits.push([rel, hunks]);
    }
  }

  console.log(`\n## ${title} (${hits.length} files)`);
  for (const [rel, hunks] of hits) {
    console.log(`\n### \`${rel}\``);
    for (const line of hunks.slice(0, maxLines)) console.log(line);
    if (hunks.length > maxLines) {
      console.log(`... (${hunks.length - maxLines} more lines)`);
    }
  }
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const curRoot = path.resolve(opts.current);
  const upRoot = path.resolve(opts.upstream);

  if (!fs.existsSync(upRoot) || !fs.statSync(upRoot).isDirectory()) {
    console.error(`ERROR: upstream directory not found: ${upRoot}`);
    process.exit(1);
  }

  const leftRoot = opts.base ? path.resolve(opts.base) : curRoot;
  if (opts.base && (!fs.existsSync(leftRoot) || !fs.statSync(leftRoot).isDirectory())) {
    console.error(`ERROR: base directory not found: ${leftRoot}`);
    process.exit(1);
  }

  console.log("# Upstream Diff Report");
  console.log(`- left: \`${leftRoot}\``);
  console.log(`- upstream: \`${upRoot}\``);

  const leftFiles = listFiles(leftRoot);
  const upFiles = listFiles(upRoot);

  const added = [...upFiles]
    .filter(f => !leftFiles.has(f) && !isExcludedUpstream(f))
    .sort();
  const removed = [...leftFiles]
    .filter(f => !upFiles.has(f) && !isLocalOnly(f) && !isExcludedUpstream(f))
    .sort();

  console.log("\n## Added / Removed Files");
  console.log(`- Added in upstream (${added.length}): ${JSON.stringify(added)}`);
  console.log(`- Missing in upstream (${removed.length}): ${JSON.stringify(removed)}`);

  const curPkg = path.join(curRoot, "package.json");
  const upPkg = path.join(upRoot, "package.json");
  if (fs.existsSync(curPkg) && fs.existsSync(upPkg)) {
    diffPackageJson(curPkg, upPkg);
  }

  const common = [...leftFiles].filter(f => upFiles.has(f)).sort();
  const configCandidates = common.filter(
    f =>
      (CONFIG_FILES.has(f) || f.startsWith("build/") || f.startsWith(".husky/")) &&
      !BRAND_NOISE_FILES.has(f)
  );
  const configSet = new Set(configCandidates);
  const sourceCandidates = common.filter(
    f =>
      !configSet.has(f) &&
      f !== "package.json" &&
      !BRAND_NOISE_FILES.has(f) &&
      !isExcludedUpstream(f) &&
      !isLocalOnly(f) &&
      !BINARY_EXT_RE.test(f)
  );

  printSubstantiveDiffs(
    "Engineering Config Diffs",
    configCandidates,
    leftRoot,
    upRoot,
    opts.maxLines
  );
  printSubstantiveDiffs(
    "Substantive Source Diffs",
    sourceCandidates,
    leftRoot,
    upRoot,
    opts.maxLines
  );
}

main();
