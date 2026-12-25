<script setup lang="tsx">
import { computed, defineComponent, ref, watch } from "vue";
import { ElButton } from "element-plus";
import AtModal from "./modal.vue";
import { useAtModal } from "./use-modal";
import {
  closeModal,
  modalStore,
  type ModalButtonProps,
  type ModalOptions
} from "./imperative";

defineOptions({
  name: "AtModalHost"
});

const AtModalHostItem = defineComponent({
  name: "AtModalHostItem",
  props: {
    options: {
      type: Object as () => ModalOptions,
      required: true
    },
    index: {
      type: Number,
      required: true
    }
  },
  setup(props) {
    const loading = ref(false);

    const resolveWidth = computed(() => {
      const w = props.options.width;
      if (w === undefined || w === null || w === "") return undefined;
      return typeof w === "number" ? `${w}px` : w;
    });

    const footerButtons = computed<ModalButtonProps[]>(() => {
      if (props.options.footerButtons?.length) {
        return props.options.footerButtons;
      }
      return [];
    });

    const [Modal, modalApi] = useAtModal({
      title: props.options.title,
      description: props.options.description,
      draggable: props.options.draggable ?? false,
      overflow: props.options.overflow ?? false,
      fullscreen: props.options.fullscreen ?? false,
      fullscreenButton: props.options.fullscreenIcon ?? false,
      centered: props.options.center ?? props.options.alignCenter ?? true,
      closable: props.options.showClose ?? true,
      closeOnClickModal: props.options.closeOnClickModal ?? true,
      closeOnPressEscape: props.options.closeOnPressEscape ?? true,
      openAutoFocus: props.options.openAutoFocus ?? false,
      modal: props.options.modal ?? true,
      header: !props.options.hideHeader,
      footer: !props.options.hideFooter,
      cancelText: props.options.cancelText ?? "取消",
      confirmText: props.options.confirmText ?? "确定",
      confirmLoading: loading.value,
      headerClass: props.options.headerClass,
      contentClass: props.options.contentClass,
      contentStyle: resolveWidth.value
        ? { width: resolveWidth.value, maxWidth: "95vw", ...props.options.style }
        : props.options.style,
      footerClass: props.options.footerClass,
      class: [
        "w-[640px] max-w-[95vw]",
        props.options.class
      ]
        .filter(Boolean)
        .join(" "),
      onOpened() {
        props.options.open?.({ options: props.options, index: props.index });
      },
      onCancel() {
        const done = () => {
          closeModal(props.options, props.index, { command: "cancel" });
        };
        if (props.options.beforeCancel) {
          props.options.beforeCancel(done, {
            options: props.options,
            index: props.index
          });
        } else {
          done();
        }
      },
      onConfirm() {
        const closeLoading = () => {
          loading.value = false;
          modalApi.setState({ confirmLoading: false });
        };
        const done = () => {
          closeLoading();
          closeModal(props.options, props.index, { command: "sure" });
        };
        if (props.options.sureBtnLoading) {
          loading.value = true;
          modalApi.setState({ confirmLoading: true });
        }
        if (props.options.beforeSure) {
          props.options.beforeSure(done, {
            options: props.options,
            index: props.index,
            closeLoading
          });
        } else {
          done();
        }
      },
      onOpenChange(isOpen) {
        if (!isOpen && props.options.visible) {
          closeModal(props.options, props.index, { command: "close" });
        }
      }
    });

    watch(
      () => [
        props.options.title,
        props.options.fullscreen,
        props.options.visible,
        props.options.hideFooter,
        props.options.hideHeader
      ],
      ([title, fullscreen, visible, hideFooter, hideHeader]) => {
        modalApi.setState({
          title: title as string,
          fullscreen: Boolean(fullscreen),
          footer: !hideFooter,
          header: !hideHeader
        });
        if (!visible) {
          modalApi.close();
        }
      }
    );

    if (props.options.visible !== false) {
      modalApi.open();
    }

    const handleCustomBtn = (btn: ModalButtonProps, btnIdx: number) => {
      if (btn.btnClick) {
        btn.btnClick({
          dialog: { options: props.options, index: props.index },
          button: { btn, index: btnIdx }
        });
      }
    };

    return () => (
      <Modal>
        {{
          ...(props.options.headerRenderer
            ? {
                title: () =>
                  props.options.headerRenderer!({
                    close: () =>
                      closeModal(props.options, props.index, {
                        command: "close"
                      }),
                    titleId: `anta-modal-title-${props.options._id}`,
                    titleClass: "text-base font-semibold"
                  })
              }
            : {}),
          default: () =>
            props.options.contentRenderer
              ? props.options.contentRenderer({
                  options: props.options,
                  index: props.index
                })
              : null,
          ...(props.options.footerRenderer
            ? {
                footer: () =>
                  props.options.footerRenderer!({
                    options: props.options,
                    index: props.index
                  })
              }
            : footerButtons.value.length > 0
              ? {
                  footer: () => (
                    <div class="flex items-center justify-end gap-2">
                      {footerButtons.value.map((btn, btnIdx) => (
                        <ElButton
                          key={btnIdx}
                          type={btn.type}
                          size={btn.size}
                          plain={btn.plain}
                          text={btn.text}
                          bg={btn.bg}
                          link={btn.link}
                          round={btn.round}
                          circle={btn.circle}
                          disabled={btn.disabled}
                          loading={btn.loading}
                          icon={btn.icon}
                          class={btn.class}
                          style={btn.style}
                          onClick={() => handleCustomBtn(btn, btnIdx)}
                        >
                          {btn.label}
                        </ElButton>
                      ))}
                    </div>
                  )
                }
              : {})
        }}
      </Modal>
    );
  }
});
</script>

<template>
  <AtModalHostItem
    v-for="(options, index) in modalStore"
    :key="options._id ?? index"
    :options="options"
    :index="index"
  />
</template>
