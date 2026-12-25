import fs from "node:fs";
import path from "node:path";
import { STYLE_SRC_DIR, parseThemesAndTokens } from "./registry.mjs";

const THEME_NAME_RE = /^[a-z][a-zA-Z0-9]*$/;
const HEX_COLOR_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/;

function getCanonicalThemeKeys(parsed) {
  const keys = new Set();
  for (const theme of parsed.themes) {
    for (const tok of theme.tokens) keys.add(tok.name);
  }
  return [...keys].sort();
}

export function checkThemes() {
  const parsed = parseThemesAndTokens();
  const canonicalKeys = getCanonicalThemeKeys(parsed);
  const rootKeySet = new Set(parsed.rootTokens.map(t => t.name));

  const missingInRoot = canonicalKeys.filter(k => !rootKeySet.has(k));
  const themeIssues = [];
  let inconsistentThemeCount = 0;

  for (const theme of parsed.themes) {
    const tokenMap = new Map(theme.tokens.map(t => [t.name, t.value]));
    const missingKeys = canonicalKeys.filter(k => !tokenMap.has(k));
    const emptyKeys = theme.tokens
      .filter(t => !t.value || t.value.trim() === "")
      .map(t => t.name);
    const duplicateKeys = [];
    const seen = new Set();
    for (const tok of theme.tokens) {
      if (seen.has(tok.name)) duplicateKeys.push(tok.name);
      seen.add(tok.name);
    }
    const ok =
      missingKeys.length === 0 &&
      emptyKeys.length === 0 &&
      duplicateKeys.length === 0;
    if (!ok) inconsistentThemeCount += 1;
    themeIssues.push({
      name: theme.name,
      label: theme.label,
      tokenCount: theme.tokens.length,
      missingKeys,
      emptyKeys,
      duplicateKeys,
      status: ok ? "ok" : "issue"
    });
  }

  const tailwindVarRefs = parsed.tailwindTokens
    .map(t => {
      const m = /var\((--[a-zA-Z0-9-_]+)\)/.exec(t.value);
      return {
        token: t.name,
        ref: m?.[1] ?? null,
        kind: m?.[1]?.startsWith("--el-")
          ? "element-plus"
          : m?.[1]?.startsWith("--anta-")
            ? "anta-local"
            : "other"
      };
    });

  const brokenLocalRefs = tailwindVarRefs.filter(
    r => r.kind === "anta-local" && !rootKeySet.has(r.ref)
  );

  const healthy =
    canonicalKeys.length > 0 &&
    inconsistentThemeCount === 0 &&
    missingInRoot.length === 0 &&
    brokenLocalRefs.length === 0;

  return {
    summary: {
      themeCount: parsed.themes.length,
      canonicalKeyCount: canonicalKeys.length,
      inconsistentThemeCount,
      missingInRootCount: missingInRoot.length,
      brokenLocalTailwindRefCount: brokenLocalRefs.length,
      healthy
    },
    canonicalKeys,
    missingInRoot,
    brokenLocalRefs,
    themes: themeIssues
  };
}

export function buildThemeScaffold({
  name,
  label = null,
  accent = "#4091f7",
  menuBg = "#141a24",
  subMenuBg = "#0c1017",
  sidebarLogo = "#1b2433",
  menuText = "rgb(254 254 254 / 65%)",
  activeText = "#fff",
  hoverText = "#fff",
  menuHover = "rgb(64 145 247 / 15%)",
  write = false
}) {
  if (!name || !THEME_NAME_RE.test(name)) {
    throw new Error(
      `主题名 "${name ?? ""}" 无效：必须为 lowerCamelCase 标识符（如 oceanBlue、warmGray）。`
    );
  }
  if (!HEX_COLOR_RE.test(accent)) {
    throw new Error(`--accent "${accent}" 不是合法 hex 色值（如 #4091f7）。`);
  }
  const parsed = parseThemesAndTokens();
  if (parsed.themes.some(t => t.name === name)) {
    throw new Error(`主题 "${name}" 已存在于 src/style/theme.scss 中。`);
  }

  const canonicalKeys = getCanonicalThemeKeys(parsed);
  const defaults = {
    "--anta-theme-sub-menu-active-text": activeText,
    "--anta-theme-menu-bg": menuBg,
    "--anta-theme-menu-hover": menuHover,
    "--anta-theme-sub-menu-bg": subMenuBg,
    "--anta-theme-menu-text": menuText,
    "--anta-theme-sidebar-logo": sidebarLogo,
    "--anta-theme-menu-title-hover": hoverText,
    "--anta-theme-menu-active-before": accent
  };

  const lines = [
    `/* ${label ?? name} */`,
    `html[data-theme="${name}"] {`
  ];
  for (const key of canonicalKeys) {
    lines.push(`  ${key}: ${defaults[key] ?? "initial"};`);
  }
  lines.push("}");
  const scssBlock = `${lines.join("\n")}\n`;

  const themeFile = path.join(STYLE_SRC_DIR, "theme.scss");
  if (write) {
    const existing = fs.readFileSync(themeFile, "utf8");
    fs.writeFileSync(themeFile, `${existing.trimEnd()}\n\n${scssBlock}`, "utf8");
  }

  return {
    name,
    label: label ?? name,
    canonicalKeys,
    scssBlock: scssBlock.trimEnd(),
    written: write,
    targetFile: "src/style/theme.scss"
  };
}
