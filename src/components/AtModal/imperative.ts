import { ref, type CSSProperties, type Component, type VNode } from "vue";

export interface ModalArgsType {
  command: "cancel" | "sure" | "close";
}

export interface ModalButtonProps {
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
    dialog: { options: ModalOptions; index: number };
    button: { btn: ModalButtonProps; index: number };
  }) => void;
}

export interface ModalOptions {
  _id?: number;
  visible?: boolean;
  title?: string;
  width?: string | number;
  top?: string;
  class?: string;
  draggable?: boolean;
  fullscreen?: boolean;
  fullscreenIcon?: boolean;
  center?: boolean;
  alignCenter?: boolean;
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
  footerButtons?: ModalButtonProps[];
  headerRenderer?: (params: {
    close: () => void;
    titleId: string;
    titleClass: string;
  }) => VNode | Component;
  contentRenderer?: (params: {
    options: ModalOptions;
    index: number;
  }) => VNode | Component;
  footerRenderer?: (params: {
    options: ModalOptions;
    index: number;
  }) => VNode | Component;
  beforeSure?: (
    done: () => void,
    params: { options: ModalOptions; index: number; closeLoading: () => void }
  ) => void;
  beforeCancel?: (
    done: () => void,
    params: { options: ModalOptions; index: number }
  ) => void;
  beforeReset?: (
    done: () => void,
    params: { options: ModalOptions; index: number }
  ) => void;
  open?: (params: { options: ModalOptions; index: number }) => void;
  closeCallBack?: (params: {
    options: ModalOptions;
    index: number;
    args?: ModalArgsType;
  }) => void;
  [key: string]: any;
}

let seed = 0;
export const modalStore = ref<ModalOptions[]>([]);

export function addModal(options: ModalOptions) {
  const entry = Object.assign(options, { _id: ++seed, visible: true });
  const push = () => modalStore.value.push(entry);
  if (options.openDelay) setTimeout(push, options.openDelay);
  else push();
}

export function closeModal(
  options: ModalOptions,
  index: number,
  args?: ModalArgsType
) {
  const target = modalStore.value[index];
  if (!target) return;
  target.visible = false;
  options.closeCallBack?.({ options, index, args });
  setTimeout(() => {
    const i = modalStore.value.indexOf(target);
    if (i > -1) modalStore.value.splice(i, 1);
  }, options.closeDelay ?? 200);
}

export function updateModal(value: any, key = "title", index = 0) {
  if (modalStore.value[index]) modalStore.value[index][key] = value;
}

export function closeAllModal() {
  modalStore.value = [];
}
