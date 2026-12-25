import { ref } from "vue";

export type AlertIconType = "info" | "success" | "warning" | "error" | "question";

export interface AlertItem {
  id: number;
  title: string;
  content: string;
  icon: AlertIconType;
  mode: "alert" | "confirm" | "prompt";
  confirmText: string;
  cancelText: string;
  placeholder?: string;
  inputValue: string;
  resolve: (value: any) => void;
  reject: (reason?: any) => void;
}

let seed = 0;
export const alertStore = ref<AlertItem[]>([]);

function openItem(options: Partial<AlertItem> & { mode: AlertItem["mode"] }) {
  return new Promise<any>((resolve, reject) => {
    alertStore.value.push({
      id: ++seed,
      title: options.title ?? "提示",
      content: options.content ?? "",
      icon: options.icon ?? (options.mode === "confirm" ? "question" : "info"),
      mode: options.mode,
      confirmText: options.confirmText ?? "确定",
      cancelText: options.cancelText ?? "取消",
      placeholder: options.placeholder ?? "请输入...",
      inputValue: options.inputValue ?? "",
      resolve,
      reject
    });
  });
}

export function atAlert(content: string, title = "提示", icon: AlertIconType = "info") {
  return openItem({ mode: "alert", content, title, icon });
}

export function atConfirm(content: string, title = "请确认", icon: AlertIconType = "question") {
  return openItem({ mode: "confirm", content, title, icon });
}

export function atPrompt(
  content: string,
  title = "请输入",
  defaultValue = "",
  placeholder = "请输入..."
): Promise<string> {
  return openItem({
    mode: "prompt",
    content,
    title,
    icon: "question",
    inputValue: defaultValue,
    placeholder
  });
}

export { default as AtAlertHost } from "./AtAlertHost.vue";
