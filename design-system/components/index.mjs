import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function loadAllComponentDocs() {
  const files = fs
    .readdirSync(__dirname)
    .filter(f => f.endsWith(".doc.mjs"))
    .sort();
  const docs = [];
  for (const file of files) {
    const abs = path.join(__dirname, file);
    const stat = fs.statSync(abs);
    const mod = await import(`${pathToFileURL(abs).href}?t=${stat.mtimeMs}`);
    if (mod.default) docs.push(mod.default);
  }
  return docs;
}
