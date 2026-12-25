import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const REPO_ROOT = path.resolve(__dirname, "../../..");
export const COMPONENTS_SRC_DIR = path.join(REPO_ROOT, "src/components");
export const STYLE_SRC_DIR = path.join(REPO_ROOT, "src/style");
export const DESIGN_SYSTEM_DIR = path.join(REPO_ROOT, "design-system");
export const COMPONENT_DOCS_DIR = path.join(DESIGN_SYSTEM_DIR, "components");
export const TEMPLATES_DIR = path.join(DESIGN_SYSTEM_DIR, "templates");
export const SCORES_FILE = path.join(DESIGN_SYSTEM_DIR, "component-scores.json");
export const LLMS_TXT_FILE = path.join(DESIGN_SYSTEM_DIR, "llms.txt");
export const LLMS_FULL_TXT_FILE = path.join(DESIGN_SYSTEM_DIR, "llms-full.txt");
export const SKILL_DIR = path.join(
  REPO_ROOT,
  ".agent/skills/anta-design-system"
);

/**
 * Dynamically assembled legacy brand tokens to avoid embedding forbidden
 * brand literals inside this repo's own tooling source.
 */
export const LEGACY_BRAND_PATTERNS = [
  {
    id: "legacy-org-pkg",
    label: "historical-scoped-package",
    regex: new RegExp(`@${["pure", "admin"].join("")}\\/[a-z0-9-]+`, "gi")
  },
  {
    id: "legacy-brand-pascal",
    label: "historical-brand-pascal",
    regex: new RegExp(`\\b${["Pure", "Admin"].join("")}\\b`, "g")
  },
  {
    id: "legacy-descriptions-alias",
    label: "historical-descriptions-alias",
    regex: new RegExp(`\\b${["Pure", "Descriptions"].join("")}\\b`, "g")
  },
  {
    id: "legacy-template-repo",
    label: "historical-template-repo",
    regex: new RegExp(`vue-${["pure", "admin"].join("")}`, "gi")
  },
  {
    id: "legacy-brand-domain",
    label: "historical-brand-domain",
    regex: new RegExp(`${["pure", "admin"].join("-")}\\.cn`, "gi")
  }
];

export function scanLegacyBrandResidue(text) {
  const hits = [];
  const lines = text.split(/\r?\n/);
  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    for (const pattern of LEGACY_BRAND_PATTERNS) {
      pattern.regex.lastIndex = 0;
      const matches = line.match(pattern.regex);
      if (matches) {
        hits.push({
          line: i + 1,
          rule: pattern.id,
          label: pattern.label,
          count: matches.length
        });
      }
    }
  }
  return hits;
}

export function readPackageJson() {
  const raw = fs.readFileSync(path.join(REPO_ROOT, "package.json"), "utf8");
  return JSON.parse(raw);
}

export function listActualComponentDirs() {
  if (!fs.existsSync(COMPONENTS_SRC_DIR)) return [];
  return fs
    .readdirSync(COMPONENTS_SRC_DIR)
    .filter(entry => {
      if (entry === "assets" || entry.startsWith(".")) return false;
      return fs.statSync(path.join(COMPONENTS_SRC_DIR, entry)).isDirectory();
    })
    .sort();
}

export async function loadComponentDocs() {
  const indexFile = path.join(COMPONENT_DOCS_DIR, "index.mjs");
  if (!fs.existsSync(indexFile)) return [];
  const mod = await import(
    `${pathToFileURL(indexFile).href}?t=${fs.statSync(indexFile).mtimeMs}`
  );
  return mod.loadAllComponentDocs ? await mod.loadAllComponentDocs() : [];
}

export async function loadTemplates() {
  const indexFile = path.join(TEMPLATES_DIR, "index.mjs");
  if (!fs.existsSync(indexFile)) return [];
  const mod = await import(
    `${pathToFileURL(indexFile).href}?t=${fs.statSync(indexFile).mtimeMs}`
  );
  return Array.isArray(mod.templates) ? mod.templates : [];
}

export function loadScoreLedger() {
  if (!fs.existsSync(SCORES_FILE)) return null;
  try {
    return JSON.parse(fs.readFileSync(SCORES_FILE, "utf8"));
  } catch {
    return null;
  }
}

function extractCssVars(cssText) {
  const vars = [];
  const re = /(--[a-zA-Z0-9-_]+)\s*:\s*([^;}\n]+);/g;
  let match;
  while ((match = re.exec(cssText)) !== null) {
    vars.push({ name: match[1].trim(), value: match[2].trim() });
  }
  return vars;
}

export function parseThemesAndTokens() {
  const themes = [];
  const themePath = path.join(STYLE_SRC_DIR, "theme.scss");
  if (fs.existsSync(themePath)) {
    const content = fs.readFileSync(themePath, "utf8");
    const blockRe =
      /(?:\/\*\s*([^*]+?)\s*\*\/\s*)?html\[data-theme="([^"]+)"\]\s*\{([^}]*)\}/g;
    let match;
    while ((match = blockRe.exec(content)) !== null) {
      themes.push({
        name: match[2],
        label: (match[1] ?? match[2]).trim(),
        selector: `html[data-theme="${match[2]}"]`,
        tokens: extractCssVars(match[3])
      });
    }
  }

  const rootTokens = [];
  const indexPath = path.join(STYLE_SRC_DIR, "index.scss");
  if (fs.existsSync(indexPath)) {
    const content = fs.readFileSync(indexPath, "utf8");
    const rootMatch = /:root\s*\{([^}]*)\}/.exec(content);
    if (rootMatch) {
      rootTokens.push(...extractCssVars(rootMatch[1]));
    }
  }

  const darkTokens = [];
  const darkPath = path.join(STYLE_SRC_DIR, "dark.scss");
  if (fs.existsSync(darkPath)) {
    const content = fs.readFileSync(darkPath, "utf8");
    for (const v of extractCssVars(content)) {
      if (v.name.startsWith("--anta-")) {
        darkTokens.push(v);
      }
    }
  }

  const tailwindTokens = [];
  const tailwindUtilities = [];
  const twPath = path.join(STYLE_SRC_DIR, "tailwind.css");
  if (fs.existsSync(twPath)) {
    const content = fs.readFileSync(twPath, "utf8");
    const themeMatch = /@theme\s*\{([^}]*)\}/.exec(content);
    if (themeMatch) {
      tailwindTokens.push(...extractCssVars(themeMatch[1]));
    }
    const utilRe = /@utility\s+([a-zA-Z0-9-_]+)/g;
    let uMatch;
    while ((uMatch = utilRe.exec(content)) !== null) {
      tailwindUtilities.push(uMatch[1]);
    }
  }

  return {
    themes,
    rootTokens,
    darkTokens,
    tailwindTokens,
    tailwindUtilities,
    sources: [
      "src/style/index.scss",
      "src/style/theme.scss",
      "src/style/dark.scss",
      "src/style/tailwind.css",
      "src/style/element-plus.scss"
    ]
  };
}

export function listFilesRecursive(dir, exts) {
  if (!fs.existsSync(dir)) return [];
  const out = [];
  const stack = [dir];
  while (stack.length > 0) {
    const cur = stack.pop();
    for (const entry of fs.readdirSync(cur)) {
      if (entry === "node_modules" || entry === ".DS_Store") continue;
      const full = path.join(cur, entry);
      const stat = fs.statSync(full);
      if (stat.isDirectory()) {
        stack.push(full);
      } else if (!exts || exts.some(ext => entry.endsWith(ext))) {
        out.push(full);
      }
    }
  }
  return out.sort();
}

export function toPosixRel(absPath) {
  return path.relative(REPO_ROOT, absPath).split(path.sep).join("/");
}
