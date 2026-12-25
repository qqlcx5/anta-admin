import { ref, type CSSProperties, type Component, type VNode } from "vue";
import { useTimeoutFn } from "@vueuse/core";
import type { DrawerPlacement } from "./drawer";

export interface DrawerArgsType {
  command: "cancel" | "sure" | "close";
}

export interface DrawerButtonProps {
  label: string;
  size?: "large" | "default" | "small";
  disabled?: boolean;
  type?: "primary" | "success" | "warning" | "danger" | "info" | "";
  plain?: boolean;
  text?: boolean;
  bg?: boolean;
  link?: boolean;
  round?: boolean;
  circle?: boolean;
  loading?: boolean;
  icon?: Component;
  class?: string;
  style?: CSSProperties;
  btnClick?: (payload: {
    drawer: { options: DrawerOptions; index: number };
    button: { btn: DrawerButtonProps; index: number };
  }) => void;
}

export interface DrawerOptions {
  _id?: number;
  visible?: boolean;
  title?: string;
  description?: string;
  size?: string | number;
  direction?: "rtl" | "ltr" | "ttb" | "btt";
  placement?: DrawerPlacement;
  class?: string;
  headerClass?: string;
  contentClass?: string;
  footerClass?: string;
  modal?: boolean;
  showClose?: boolean;
  closeOnClickModal?: boolean;
  closeOnPressEscape?: boolean;
  openAutoFocus?: boolean;
  hideHeader?: boolean;
  hideFooter?: boolean;
  sureBtnLoading?: boolean;
  cancelText?: string;
  confirmText?: string;
  openDelay?: number;
  closeDelay?: number;
  props?: any;
  footerButtons?: Array<DrawerButtonProps>;
  headerRenderer?: (params: {
    close: () => void;
    titleId: string;
    titleClass: string;
  }) => VNode | Component;
  contentRenderer?: (params: {
    options: DrawerOptions;
    index: number;
  }) => VNode | Component;
  footerRenderer?: (params: {
    options: DrawerOptions;
    index: number;
  }) => VNode | Component;
  beforeSure?: (
    done: () => void,
    params: {
      options: DrawerOptions;
      index: number;
      closeLoading: () => void;
    }
  ) => void;
  beforeCancel?: (
    done: () => void,
    params: { options: DrawerOptions; index: number }
  ) => void;
  open?: (params: { options: DrawerOptions; index: number }) => void;
  closeCallBack?: (params: {
    options: DrawerOptions;
    index: number;
    args?: DrawerArgsType;
  }) => void;
  [key: string]: any;
}

let seed = 0;
export const drawerStore = ref<Array<DrawerOptions>>([]);

/** 命令式打开抽屉（底层基于 AtDrawer） */
export function addDrawer(options: DrawerOptions) {
  const entry: DrawerOptions = Object.assign(options, {
    _id: ++seed,
    visible: true
  });
  const open = () => {
    drawerStore.value.push(entry);
  };
  if (options?.openDelay) {
    useTimeoutFn(open, options.openDelay);
  } else {
    open();
  }
}

/** 命令式关闭抽屉 */
export function closeDrawer(
  options: DrawerOptions,
  index: number,
  args?: DrawerArgsType
) {
  const target = drawerStore.value[index];
  if (!target) return;
  target.visible = false;
  options.closeCallBack?.({ options, index, args });
  const closeDelay = options?.closeDelay ?? 200;
  useTimeoutFn(() => {
    const curIdx = drawerStore.value.indexOf(target);
    if (curIdx > -1) {
      drawerStore.value.splice(curIdx, 1);
    }
  }, closeDelay);
}

/** 更新指定抽屉属性 */
export function updateDrawer(value: any, key = "title", index = 0) {
  if (drawerStore.value[index]) {
    drawerStore.value[index][key] = value;
  }
}

/** 关闭全部命令式抽屉 */
export function closeAllDrawer() {
  drawerStore.value = [];
}
