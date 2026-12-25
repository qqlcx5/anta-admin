import type { Ref } from "vue";
import { i18n } from "@/plugins/i18n";
import { antaMessages } from "./messages";

type LocaleKey = "en" | "zh";

function getCurrentLocaleKey(): LocaleKey {
  const raw =
    typeof i18n.global.locale === "object"
      ? (i18n.global.locale as Ref<string>).value
      : String(i18n.global.locale);
  return raw?.startsWith("en") ? "en" : "zh";
}

function resolveMessage(
  obj: Record<string, any>,
  path: string
): string | undefined {
  const parts = path.split(".");
  let cur: any = obj;
  for (const part of parts) {
    if (cur && typeof cur === "object" && part in cur) {
      cur = cur[part];
    } else {
      return undefined;
    }
  }
  return typeof cur === "string" ? cur : undefined;
}

function interpolate(
  template: string,
  args?: Record<string, any> | any[]
): string {
  if (!args) return template;
  if (Array.isArray(args)) {
    return template.replace(/\{(\d+)\}/g, (_, idx) =>
      args[Number(idx)] !== undefined ? String(args[Number(idx)]) : `{${idx}}`
    );
  }
  return template.replace(/\{(\w+)\}/g, (_, key) =>
    args[key] !== undefined ? String(args[key]) : `{${key}}`
  );
}

/**
 * 统一 UI 国际化翻译函数：优先读取主项目 vue-i18n，回退至内置 UI 文案字典
 */
export function $t(key: string, args?: Record<string, any> | any[]): string {
  if (!key) return "";
  const t = i18n.global.t as (...params: any[]) => string;
  if (i18n.global.te(key)) {
    return args !== undefined ? t(key, args) : t(key);
  }
  const localeKey = getCurrentLocaleKey();
  const hit =
    resolveMessage(antaMessages[localeKey] as Record<string, any>, key) ??
    resolveMessage(antaMessages.zh as Record<string, any>, key);
  if (hit !== undefined) {
    return interpolate(hit, args);
  }
  return key;
}

export interface LocaleAdapter<TModule = any, TSelection = any> {
  get: () => TSelection | undefined;
  set: (selection: TSelection) => void;
  map: (mod: TModule, lang: string) => TSelection;
  load?: (loader: () => Promise<TModule>, lang: string) => Promise<TSelection>;
}

export function defineLocaleAdapter<TModule, TSelection>(
  get: () => TSelection | undefined,
  set: (selection: TSelection) => void,
  map: (mod: TModule, lang: string) => TSelection
): LocaleAdapter<TModule, TSelection> {
  return {
    get,
    set,
    map,
    async load(loader, lang) {
      const mod = await loader();
      const selection = map(mod, lang);
      set(selection);
      return selection;
    }
  };
}

export { antaMessages };
