import { addIcon, type IconifyIcon } from "@iconify/vue";

let loaded = false;

function parseSvg(svgData: string): IconifyIcon {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(svgData, "image/svg+xml");
  const svgEl = xmlDoc.documentElement;
  const attrs = ["fill", "stroke", "fill-rule", "stroke-width"]
    .map(a => (svgEl.hasAttribute(a) ? `${a}="${svgEl.getAttribute(a)}"` : ""))
    .filter(Boolean)
    .join(" ");
  const content = [...svgEl.childNodes]
    .filter(n => n.nodeType === Node.ELEMENT_NODE)
    .map(n => new XMLSerializer().serializeToString(n))
    .join("");
  const body = attrs ? `<g ${attrs}>${content}</g>` : content;
  const [left, top, width, height] = (svgEl.getAttribute("viewBox") || "")
    .split(/\s+/)
    .map(v => {
      const n = Number(v);
      return Number.isNaN(n) ? undefined : n;
    });
  return { body, left, top, width, height };
}

/** 自动扫描并注册 src/assets/svg 下全部本地 SVG 为 `svg:<name>` 图标 */
export function loadSvgIcons(): string[] {
  if (typeof DOMParser === "undefined" || typeof XMLSerializer === "undefined") {
    return [];
  }
  const svgModules = import.meta.glob("/src/assets/svg/*.svg", {
    eager: true,
    query: "?raw"
  });
  const names: string[] = [];
  Object.entries(svgModules).forEach(([filePath, raw]) => {
    const start = filePath.lastIndexOf("/") + 1;
    const end = filePath.lastIndexOf(".");
    const name = `svg:${filePath.slice(start, end)}`;
    names.push(name);
    if (!loaded) {
      const content = typeof raw === "string" ? raw : (raw as { default: string }).default;
      addIcon(name, parseSvg(content));
    }
  });
  loaded = true;
  return names;
}
