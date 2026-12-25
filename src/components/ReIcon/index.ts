import AtIcon from "./src/AtIcon.vue";
import { useRenderIcon } from "./src/hooks";
import { createIconifyIcon } from "./src/lucide";
import { loadSvgIcons } from "./src/svgLoader";

loadSvgIcons();

/** 统一图标出口：AtIcon、useRenderIcon、createIconifyIcon、loadSvgIcons 与常用 Lucide 图标 */
export { AtIcon, useRenderIcon, createIconifyIcon, loadSvgIcons };
export * from "./src/lucide";

export default AtIcon;
