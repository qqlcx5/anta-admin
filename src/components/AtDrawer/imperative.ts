import { ref, type CSSProperties, type Component, type VNode } from "vue";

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
  size?: string | number;
  direction?: "rtl" | "ltr" | "ttb" | "btt";
  class?: string;
  modal?: boolean;
  showClose?: boolean;
  closeOnClickModal?: boolean;
  closeOnPressEscape?: boolean;
  hideHeader?: boolean;
  hideFooter?: boolean;
  sureBtnLoading?: boolean;
  cancelText?: string;
  confirmText?: string;
  openDelay?: number;
  closeDelay?: number;
  props?: any;
  footerButtons?: DrawerButtonProps[];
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
    params: { options: DrawerOptions; index: number; closeLoading: () => void }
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
export const drawerStore = ref<DrawerOptions[]>([]);

export function addDrawer(options: DrawerOptions) {
  const entry = Object.assign(options, { _id: ++seed, visible: true });
  const push = () => drawerStore.value.push(entry);
  if (options.openDelay) setTimeout(push, options.openDelay);
  else push();
}

export function closeDrawer(
  options: DrawerOptions,
  index: number,
  args?: DrawerArgsType
) {
  const target = drawerStore.value[index];
  if (!target) return;
  target.visible = false;
  options.closeCallBack?.({ options, index, args });
  setTimeout(() => {
    const i = drawerStore.value.indexOf(target);
    if (i > -1) drawerStore.value.splice(i, 1);
  }, options.closeDelay ?? 200);
}

export function updateDrawer(value: any, key = "title", index = 0) {
  if (drawerStore.value[index]) drawerStore.value[index][key] = value;
}

export function closeAllDrawer() {
  drawerStore.value = [];
}
