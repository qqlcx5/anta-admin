import { computed, reactive, readonly, ref } from "vue";
import { useMediaQuery } from "@vueuse/core";
import { i18n } from "@/plugins/i18n";
import {
  convertToHslCssVar,
  generatorColorVariables
} from "@/core/shared/color";
import { updateCSSVariables } from "@/core/shared/utils";
import type { BuiltinThemeType, SupportedLanguagesType } from "@/core/typings";

export interface BuiltinThemePreset {
  color: string;
  darkPrimaryColor?: string;
  primaryColor?: string;
  type: BuiltinThemeType;
}

export const BUILT_IN_THEME_PRESETS: BuiltinThemePreset[] = [
  { color: "hsl(212 100% 45%)", type: "default" },
  { color: "hsl(245 82% 67%)", type: "violet" },
  { color: "hsl(347 77% 60%)", type: "pink" },
  { color: "hsl(42 84% 61%)", type: "yellow" },
  { color: "hsl(231 98% 65%)", type: "sky-blue" },
  { color: "hsl(161 90% 43%)", type: "green" },
  {
    color: "hsl(240 5% 26%)",
    darkPrimaryColor: "hsl(0 0% 98%)",
    primaryColor: "hsl(240 5.9% 10%)",
    type: "zinc"
  },
  { color: "hsl(181 84% 32%)", type: "deep-green" },
  { color: "hsl(211 91% 39%)", type: "deep-blue" },
  { color: "hsl(18 89% 40%)", type: "orange" },
  { color: "hsl(0 75% 42%)", type: "rose" },
  {
    color: "hsl(0 0% 25%)",
    darkPrimaryColor: "hsl(0 0% 98%)",
    primaryColor: "hsl(240 5.9% 10%)",
    type: "neutral"
  },
  {
    color: "hsl(215 25% 27%)",
    darkPrimaryColor: "hsl(0 0% 98%)",
    primaryColor: "hsl(240 5.9% 10%)",
    type: "slate"
  },
  {
    color: "hsl(217 19% 27%)",
    darkPrimaryColor: "hsl(0 0% 98%)",
    primaryColor: "hsl(240 5.9% 10%)",
    type: "gray"
  },
  { color: "", type: "custom" }
];

export const COLOR_PRESETS = [...BUILT_IN_THEME_PRESETS].slice(0, 7);

export const DEFAULT_TIME_ZONE_OPTIONS = [
  {
    offset: -5,
    timezone: "America/New_York",
    label: "America/New_York(GMT-5)"
  },
  { offset: 0, timezone: "Europe/London", label: "Europe/London(GMT0)" },
  { offset: 8, timezone: "Asia/Shanghai", label: "Asia/Shanghai(GMT+8)" },
  { offset: 9, timezone: "Asia/Tokyo", label: "Asia/Tokyo(GMT+9)" },
  { offset: 9, timezone: "Asia/Seoul", label: "Asia/Seoul(GMT+9)" }
];

const isDarkRef = ref<boolean>(
  typeof document !== "undefined"
    ? document.documentElement.classList.contains("dark")
    : false
);
const dataThemeRef = ref<string>(
  typeof document !== "undefined"
    ? document.documentElement.getAttribute("data-theme") || "default"
    : "default"
);
const primaryColorRef = ref<string>("#4091f7");
const contentMaximizeRef = ref<boolean>(false);

let observerStarted = false;

function syncColorShades() {
  if (typeof document === "undefined") return;
  const el = document.documentElement;
  const rawPrimary =
    getComputedStyle(el).getPropertyValue("--el-color-primary").trim() ||
    primaryColorRef.value ||
    "#4091f7";
  primaryColorRef.value = rawPrimary;
  try {
    const vars = generatorColorVariables([
      { alias: "primary", color: rawPrimary, name: "primary" },
      { alias: "warning", color: "#e6a23c", name: "warning" },
      { alias: "success", color: "#67c23a", name: "success" },
      { alias: "destructive", color: "#f56c6c", name: "destructive" }
    ]);
    vars["--primary"] = convertToHslCssVar(rawPrimary);
    updateCSSVariables(vars, "__anta-theme-vars__");
  } catch {
    // 忽略非标准颜色字符串
  }
}

function startThemeObserver() {
  if (
    observerStarted ||
    typeof document === "undefined" ||
    typeof MutationObserver === "undefined"
  ) {
    return;
  }
  observerStarted = true;
  const syncFromDom = () => {
    isDarkRef.value = document.documentElement.classList.contains("dark");
    dataThemeRef.value =
      document.documentElement.getAttribute("data-theme") || "default";
    syncColorShades();
  };
  syncFromDom();
  const observer = new MutationObserver(syncFromDom);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class", "data-theme", "style"]
  });
}

startThemeObserver();

const isMobileQuery = useMediaQuery("(max-width: 768px)");

const localeComputed = computed<SupportedLanguagesType>(() => {
  const cur = (i18n.global.locale as any)?.value ?? i18n.global.locale;
  return cur === "en" ? "en-US" : "zh-CN";
});

const preferencesState = reactive({
  app: {
    get name() {
      return "Anta Admin";
    },
    get locale(): SupportedLanguagesType {
      return localeComputed.value;
    },
    defaultAvatar: "",
    enablePreferences: true,
    authPageLayout: "panel-right" as
      "panel-center" | "panel-left" | "panel-right",
    layout: "sidebar-nav"
  },
  theme: {
    get mode() {
      return isDarkRef.value ? ("dark" as const) : ("light" as const);
    },
    get builtinType(): BuiltinThemeType {
      return (dataThemeRef.value || "default") as BuiltinThemeType;
    },
    get colorPrimary() {
      return primaryColorRef.value;
    },
    get colorSuccess() {
      return "#67c23a";
    },
    get colorWarning() {
      return "#e6a23c";
    },
    get colorDestructive() {
      return "#f56c6c";
    },
    radius: "0.5",
    fontSize: 16
  },
  sidebar: {
    collapsed: false,
    hidden: false,
    expandOnHover: true
  },
  header: {
    hidden: false
  },
  copyright: {
    companyName: "Anta Admin",
    companySiteLink: "https://github.com/qqlcx5/anta-admin",
    date: String(new Date().getFullYear()),
    icp: "",
    icpLink: ""
  }
});

export const preferences = readonly(preferencesState);

export function updatePreferences(partial: Record<string, any>) {
  if (typeof document === "undefined") return;
  if (partial?.theme?.mode === "dark") {
    document.documentElement.classList.add("dark");
    isDarkRef.value = true;
  } else if (partial?.theme?.mode === "light") {
    document.documentElement.classList.remove("dark");
    isDarkRef.value = false;
  }
  if (partial?.theme?.colorPrimary) {
    document.documentElement.style.setProperty(
      "--el-color-primary",
      partial.theme.colorPrimary
    );
    primaryColorRef.value = partial.theme.colorPrimary;
    syncColorShades();
  }
  if (partial?.app?.locale) {
    const next = String(partial.app.locale).startsWith("en") ? "en" : "zh";
    if (typeof (i18n.global.locale as any) === "object") {
      (i18n.global.locale as any).value = next;
    }
  }
  if (typeof partial?.sidebar?.hidden === "boolean") {
    preferencesState.sidebar.hidden = partial.sidebar.hidden;
  }
  if (typeof partial?.header?.hidden === "boolean") {
    preferencesState.header.hidden = partial.header.hidden;
  }
}

export function usePreferences() {
  startThemeObserver();
  const isDark = computed(() => isDarkRef.value);
  const locale = localeComputed;
  const isMobile = computed(() => isMobileQuery.value);
  const contentIsMaximize = computed(() => contentMaximizeRef.value);
  const theme = computed(() => (isDarkRef.value ? "dark" : "light"));
  const globalEscapeShortcutKey = computed(() => true);

  return {
    isDark,
    locale,
    isMobile,
    contentIsMaximize,
    globalEscapeShortcutKey,
    theme,
    preferences,
    updatePreferences
  };
}

export { syncColorShades };
