import { ref, type CSSProperties, type Component, type VNode } from "vue";
import { useTimeoutFn } from "@vueuse/core";

export type ModalEventType =
  "open" | "close" | "openAutoFocus" | "closeAutoFocus" | "fullscreenCallBack";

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
  /** 内部唯一标识，由 addModal 自动生成 */
  _id?: number;
  visible?: boolean;
  title?: string;
  description?: string;
  width?: string | number;
  top?: string;
  class?: string;
  style?: CSSProperties;
  headerClass?: string;
  contentClass?: string;
  footerClass?: string;
  modal?: boolean;
  draggable?: boolean;
  overflow?: boolean;
  fullscreen?: boolean;
  fullscreenIcon?: boolean;
  center?: boolean;
  alignCenter?: boolean;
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
  footerButtons?: Array<ModalButtonProps>;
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
    params: {
      options: ModalOptions;
      index: number;
      closeLoading: () => void;
    }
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
export const modalStore = ref<Array<ModalOptions>>([]);

/** 命令式打开弹窗（底层基于 AtModal） */
export function addModal(options: ModalOptions) {
  const entry: ModalOptions = Object.assign(options, {
    _id: ++seed,
    visible: true
  });
  const open = () => {
    modalStore.value.push(entry);
  };
  if (options?.openDelay) {
    useTimeoutFn(open, options.openDelay);
  } else {
    open();
  }
}

/** 命令式关闭弹窗 */
export function closeModal(
  options: ModalOptions,
  index: number,
  args?: ModalArgsType
) {
  const target = modalStore.value[index];
  if (!target) return;
  target.visible = false;
  options.closeCallBack?.({ options, index, args });
  const closeDelay = options?.closeDelay ?? 200;
  useTimeoutFn(() => {
    const curIdx = modalStore.value.indexOf(target);
    if (curIdx > -1) {
      modalStore.value.splice(curIdx, 1);
    }
  }, closeDelay);
}

/** 更新指定弹窗的属性 */
export function updateModal(value: any, key = "title", index = 0) {
  if (modalStore.value[index]) {
    modalStore.value[index][key] = value;
  }
}

/** 关闭全部命令式弹窗 */
export function closeAllModal() {
  modalStore.value = [];
}
