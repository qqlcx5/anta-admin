import "vxe-pc-ui/es/style.css";
import "vxe-table/es/style.css";
import "@/components/AtVxeGrid/style.css";
import type { App } from "vue";
import {
  VxeColgroup,
  VxeColumn,
  VxeGrid,
  VxeTable,
  VxeToolbar
} from "vxe-table";
import { initVxeTable } from "@/components/AtVxeGrid/init";
import "@/adapter/vxe-table";

/**
 * 统一初始化 vxe-table 4.24+、vxe-pc-ui 与 AtVxeGrid 适配器
 */
export function useVxeTable(app: App) {
  initVxeTable();
  app.component("vxe-table", VxeTable);
  app.component("vxe-column", VxeColumn);
  app.component("vxe-colgroup", VxeColgroup);
  app.component("vxe-grid", VxeGrid);
  app.component("vxe-toolbar", VxeToolbar);
}
