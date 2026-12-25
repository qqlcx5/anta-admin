import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import {
  COMPONENTS_SRC_DIR,
  listActualComponentDirs,
  listFilesRecursive,
  loadComponentDocs,
  toPosixRel
} from "./registry.mjs";

function extractPropName(node) {
  if (!node) return null;
  if (ts.isIdentifier(node)) return node.text;
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    return node.text;
  }
  return null;
}

function getScriptKind(filePath) {
  if (filePath.endsWith(".tsx")) return ts.ScriptKind.TSX;
  if (filePath.endsWith(".jsx")) return ts.ScriptKind.JSX;
  return ts.ScriptKind.TS;
}

function extractVueScripts(vueSource) {
  const blocks = [];
  const re = /<script([^>]*)>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = re.exec(vueSource)) !== null) {
    const attrs = match[1] ?? "";
    const langMatch = /lang=["']([^"']+)["']/i.exec(attrs);
    const lang = (langMatch?.[1] ?? "js").toLowerCase();
    blocks.push({
      code: match[2],
      scriptKind: lang === "tsx" ? ts.ScriptKind.TSX : ts.ScriptKind.TS
    });
  }
  return blocks;
}

function collectObjectKeys(objLiteral, targetSet) {
  for (const prop of objLiteral.properties) {
    if (ts.isPropertyAssignment(prop) || ts.isShorthandPropertyAssignment(prop)) {
      const name = extractPropName(prop.name);
      if (name) targetSet.add(name);
    }
  }
}

function collectTypeLiteralKeys(typeNode, typeMap, targetSet, seen = new Set()) {
  if (!typeNode) return;
  if (ts.isTypeLiteralNode(typeNode)) {
    for (const member of typeNode.members) {
      if (ts.isPropertySignature(member)) {
        const name = extractPropName(member.name);
        if (name) targetSet.add(name);
      }
    }
    return;
  }
  if (ts.isTypeReferenceNode(typeNode) && ts.isIdentifier(typeNode.typeName)) {
    const refName = typeNode.typeName.text;
    if (seen.has(refName)) return;
    seen.add(refName);
    const resolved = typeMap.get(refName);
    if (resolved) {
      for (const node of resolved) {
        if (ts.isInterfaceDeclaration(node)) {
          for (const member of node.members) {
            if (ts.isPropertySignature(member)) {
              const name = extractPropName(member.name);
              if (name) targetSet.add(name);
            }
          }
        } else if (ts.isTypeAliasDeclaration(node)) {
          collectTypeLiteralKeys(node.type, typeMap, targetSet, seen);
        }
      }
    }
    return;
  }
  if (ts.isIntersectionTypeNode(typeNode) || ts.isUnionTypeNode(typeNode)) {
    for (const t of typeNode.types) {
      collectTypeLiteralKeys(t, typeMap, targetSet, seen);
    }
  }
}

function extractPropsFromAst(sf, fileTypeMap, objectMap) {
  const props = new Set();
  const hasPassthroughSpread = { value: false };

  function collectPropsExpr(expr) {
    if (!expr) return;
    if (ts.isObjectLiteralExpression(expr)) {
      for (const p of expr.properties) {
        if (ts.isSpreadAssignment(p)) {
          hasPassthroughSpread.value = true;
        } else if (ts.isPropertyAssignment(p) || ts.isShorthandPropertyAssignment(p)) {
          const name = extractPropName(p.name);
          if (name) props.add(name);
        }
      }
    } else if (ts.isIdentifier(expr) && objectMap.has(expr.text)) {
      for (const obj of objectMap.get(expr.text)) {
        collectPropsExpr(obj);
      }
    } else if (ts.isArrayLiteralExpression(expr)) {
      for (const el of expr.elements) {
        if (ts.isStringLiteral(el)) props.add(el.text);
      }
    }
  }

  function visit(node) {
    // 1. defineProps(...) / withDefaults(defineProps<T>(), ...)
    if (ts.isCallExpression(node) && ts.isIdentifier(node.expression)) {
      const fn = node.expression.text;
      if (fn === "defineProps") {
        if (node.typeArguments?.length) {
          collectTypeLiteralKeys(node.typeArguments[0], fileTypeMap, props);
        }
        if (node.arguments.length > 0) {
          collectPropsExpr(node.arguments[0]);
        }
      } else if (fn === "defineModel") {
        const firstArg = node.arguments[0];
        if (firstArg && ts.isStringLiteral(firstArg)) {
          props.add(firstArg.text);
        } else {
          props.add("modelValue");
        }
      } else if (fn === "defineComponent" && node.arguments.length > 0) {
        const arg0 = node.arguments[0];
        if (ts.isObjectLiteralExpression(arg0)) {
          for (const p of arg0.properties) {
            if (ts.isPropertyAssignment(p) && extractPropName(p.name) === "props") {
              collectPropsExpr(p.initializer);
            } else if (ts.isShorthandPropertyAssignment(p) && p.name.text === "props") {
              collectPropsExpr(p.name);
            }
          }
        }
      }
    }

    // 2. Standalone prop definition objects (e.g. const props = {...}, export const tableProps = {...})
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name)) {
      const varName = node.name.text;
      if (
        node.initializer &&
        ts.isObjectLiteralExpression(node.initializer) &&
        (varName === "props" || /Props$/.test(varName))
      ) {
        for (const p of node.initializer.properties) {
          if (ts.isSpreadAssignment(p)) hasPassthroughSpread.value = true;
          else if (ts.isPropertyAssignment(p) || ts.isShorthandPropertyAssignment(p)) {
            const name = extractPropName(p.name);
            if (name) props.add(name);
          }
        }
      }
    }

    // 3. Exported/local Props or Options interfaces & type aliases (e.g. DialogOptions, AtDescriptionsProps)
    if (ts.isInterfaceDeclaration(node)) {
      if (/(Props|Options)$/.test(node.name.text)) {
        for (const member of node.members) {
          if (ts.isPropertySignature(member)) {
            const name = extractPropName(member.name);
            if (name) props.add(name);
          }
        }
      }
    } else if (ts.isTypeAliasDeclaration(node)) {
      if (/(Props|Options)$/.test(node.name.text)) {
        collectTypeLiteralKeys(node.type, fileTypeMap, props);
      }
    }

    // 4. Functional component helpers (e.g. export function useRenderFlicker(attrs?: attrsType))
    if (
      ts.isFunctionDeclaration(node) &&
      node.name &&
      /^useRender/.test(node.name.text) &&
      node.parameters.length > 0 &&
      node.parameters[0].type
    ) {
      collectTypeLiteralKeys(node.parameters[0].type, fileTypeMap, props);
    }

    ts.forEachChild(node, visit);
  }

  visit(sf);
  return { props, hasPassthroughSpread: hasPassthroughSpread.value };
}

function parseComponentSourceProps(compName) {
  const compDir = path.join(COMPONENTS_SRC_DIR, compName);
  const files = listFilesRecursive(compDir, [".vue", ".tsx", ".ts"]).filter(
    f => !/\.(test|spec)\.(ts|tsx)$/.test(f) && !f.endsWith("animate.ts") && !f.endsWith("data.ts")
  );

  const sourceFiles = [];
  const typeMap = new Map();
  const objectMap = new Map();

  for (const file of files) {
    const raw = fs.readFileSync(file, "utf8");
    const chunks = file.endsWith(".vue")
      ? extractVueScripts(raw)
      : [{ code: raw, scriptKind: getScriptKind(file) }];

    for (let i = 0; i < chunks.length; i += 1) {
      const sf = ts.createSourceFile(
        `${file}#${i}`,
        chunks[i].code,
        ts.ScriptTarget.ESNext,
        true,
        chunks[i].scriptKind
      );
      sourceFiles.push({ file: toPosixRel(file), sf });

      const indexDecl = node => {
        if (ts.isInterfaceDeclaration(node) || ts.isTypeAliasDeclaration(node)) {
          const name = node.name.text;
          if (!typeMap.has(name)) typeMap.set(name, []);
          typeMap.get(name).push(node);
        }
        if (
          ts.isVariableDeclaration(node) &&
          ts.isIdentifier(node.name) &&
          node.initializer &&
          ts.isObjectLiteralExpression(node.initializer)
        ) {
          const name = node.name.text;
          if (!objectMap.has(name)) objectMap.set(name, []);
          objectMap.get(name).push(node.initializer);
        }
        ts.forEachChild(node, indexDecl);
      };
      indexDecl(sf);
    }
  }

  const allProps = new Set();
  let hasPassthroughSpread = false;

  for (const { sf } of sourceFiles) {
    const extracted = extractPropsFromAst(sf, typeMap, objectMap);
    for (const p of extracted.props) allProps.add(p);
    if (extracted.hasPassthroughSpread) hasPassthroughSpread = true;
  }

  // Fallback: collect keys from nested options/config objects only when no explicit props were found
  if (allProps.size === 0) {
    for (const [, objs] of objectMap) {
      for (const obj of objs) {
        if (obj.properties.length > 0 && allProps.size === 0) {
          // Leave empty when component truly has no props (e.g., ReFlop, ReMap)
          void collectObjectKeys;
        }
      }
    }
  }

  return {
    props: [...allProps].sort(),
    hasPassthroughSpread,
    scannedFiles: files.map(toPosixRel)
  };
}

export async function checkPropsDrift({ component = null } = {}) {
  const docs = await loadComponentDocs();
  const docMap = new Map(docs.map(d => [d.name, d]));
  const dirs = listActualComponentDirs();
  const targets = component
    ? dirs.filter(d => d.toLowerCase() === component.toLowerCase())
    : dirs;

  const components = [];
  let staleDocPropCount = 0;
  let undocumentedPropCount = 0;

  for (const name of targets) {
    const doc = docMap.get(name);
    if (!doc) continue;

    const extracted = parseComponentSourceProps(name);
    const sourceSet = new Set(extracted.props);
    const docProps = (doc.props ?? []).map(p => p.name);
    const docSet = new Set(docProps);

    // Props listed in doc that do NOT exist in extracted source declarations
    const unknownInSource = docProps.filter(p => !sourceSet.has(p));
    // Source props not yet listed in doc (informational for Options/passthrough wrappers)
    const undocumentedInDoc = extracted.props.filter(p => !docSet.has(p));

    staleDocPropCount += unknownInSource.length;
    undocumentedPropCount += undocumentedInDoc.length;

    components.push({
      name,
      sourcePropCount: extracted.props.length,
      docPropCount: docProps.length,
      hasPassthroughSpread: extracted.hasPassthroughSpread,
      unknownInSource,
      undocumentedInDoc,
      status: unknownInSource.length > 0 ? "drift" : "ok"
    });
  }

  return {
    summary: {
      checkedCount: components.length,
      driftedComponents: components.filter(c => c.status === "drift").length,
      staleDocPropCount,
      undocumentedPropCount
    },
    components
  };
}
