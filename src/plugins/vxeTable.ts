import "vxe-pc-ui/es/style.css";
import "vxe-table/es/style.css";
import type { App } from "vue";
import { VxeUI } from "@vxe-ui/core";
import {
  VxeButton,
  VxeCheckbox,
  VxeIcon,
  VxeInput,
  VxeLoading,
  VxeModal,
  VxeNumberInput,
  VxePager,
  VxeRadioGroup,
  VxeSelect,
  VxeTooltip
} from "vxe-pc-ui";
import {
  VxeColgroup,
  VxeColumn,
  VxeGrid,
  VxeTable,
  VxeToolbar
} from "vxe-table";
import zhCN from "vxe-pc-ui/es/language/zh-CN";
import "vxe-pc-ui/es/ui";
import "vxe-table/es/ui";

function syncVxeTheme() {
  if (typeof document === "undefined") return;
  VxeUI.setTheme(
    document.documentElement.classList.contains("dark") ? "dark" : "light"
  );
}

/** 初始化 vxe-table 4.24+ 与 vxe-pc-ui（自动同步亮/暗色主题） */
export function useVxeTable(app: App) {
  VxeUI.setI18n("zh-CN", zhCN);
  VxeUI.setLanguage("zh-CN");
  [
    VxeTable,
    VxeColumn,
    VxeColgroup,
    VxeGrid,
    VxeToolbar,
    VxeButton,
    VxeCheckbox,
    VxeIcon,
    VxeInput,
    VxeLoading,
    VxeModal,
    VxeNumberInput,
    VxePager,
    VxeRadioGroup,
    VxeSelect,
    VxeTooltip
  ].forEach(comp => VxeUI.component(comp));

  syncVxeTheme();
  if (typeof MutationObserver !== "undefined") {
    const obs = new MutationObserver(syncVxeTheme);
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"]
    });
  }

  app.component("vxe-table", VxeTable);
  app.component("vxe-column", VxeColumn);
  app.component("vxe-colgroup", VxeColgroup);
  app.component("vxe-grid", VxeGrid);
  app.component("vxe-toolbar", VxeToolbar);
}
