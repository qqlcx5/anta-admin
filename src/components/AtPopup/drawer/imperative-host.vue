<script setup lang="tsx">
import { computed, defineComponent, ref, watch } from "vue";
import { ElButton } from "element-plus";
import { useAtDrawer } from "./use-drawer";
import type { DrawerPlacement } from "./drawer";
import {
  closeDrawer,
  drawerStore,
  type DrawerButtonProps,
  type DrawerOptions
} from "./imperative";

defineOptions({
  name: "AtDrawerHost"
});

const DIRECTION_MAP: Record<string, DrawerPlacement> = {
  rtl: "right",
  ltr: "left",
  ttb: "top",
  btt: "bottom"
};

const AtDrawerHostItem = defineComponent({
  name: "AtDrawerHostItem",
  props: {
    options: {
      type: Object as () => DrawerOptions,
      required: true
    },
    index: {
      type: Number,
      required: true
    }
  },
  setup(props) {
    const loading = ref(false);

    const placement = computed<DrawerPlacement>(() => {
      if (props.options.placement) return props.options.placement;
      if (props.options.direction) {
        return DIRECTION_MAP[props.options.direction] ?? "right";
      }
      return "right";
    });

    const footerButtons = computed<DrawerButtonProps[]>(() => {
      return props.options.footerButtons ?? [];
    });

    const [Drawer, drawerApi] = useAtDrawer({
      title: props.options.title,
      description: props.options.description,
      placement: placement.value,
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
      contentStyle: (() => {
        const s = props.options.size;
        if (s === undefined || s === null || s === "") return undefined;
        const val = typeof s === "number" ? `${s}px` : s;
        return placement.value === "top" || placement.value === "bottom"
          ? { height: val }
          : { width: val };
      })(),
      footerClass: props.options.footerClass,
      class: props.options.class,
      onOpened() {
        props.options.open?.({ options: props.options, index: props.index });
      },
      onCancel() {
        const done = () => {
          closeDrawer(props.options, props.index, { command: "cancel" });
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
          drawerApi.setState({ confirmLoading: false });
        };
        const done = () => {
          closeLoading();
          closeDrawer(props.options, props.index, { command: "sure" });
        };
        if (props.options.sureBtnLoading) {
          loading.value = true;
          drawerApi.setState({ confirmLoading: true });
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
          closeDrawer(props.options, props.index, { command: "close" });
        }
      }
    });

    watch(
      () => [
        props.options.title,
        props.options.visible,
        props.options.hideFooter,
        props.options.hideHeader
      ],
      ([title, visible, hideFooter, hideHeader]) => {
        drawerApi.setState({
          title: title as string,
          footer: !hideFooter,
          header: !hideHeader
        });
        if (!visible) {
          drawerApi.close();
        }
      }
    );

    if (props.options.visible !== false) {
      drawerApi.open();
    }

    const handleCustomBtn = (btn: DrawerButtonProps, btnIdx: number) => {
      if (btn.btnClick) {
        btn.btnClick({
          drawer: { options: props.options, index: props.index },
          button: { btn, index: btnIdx }
        });
      }
    };

    return () => (
      <Drawer>
        {{
          ...(props.options.headerRenderer
            ? {
                title: () =>
                  props.options.headerRenderer!({
                    close: () =>
                      closeDrawer(props.options, props.index, {
                        command: "close"
                      }),
                    titleId: `anta-drawer-title-${props.options._id}`,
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
      </Drawer>
    );
  }
});
</script>

<template>
  <AtDrawerHostItem
    v-for="(options, index) in drawerStore"
    :key="options._id ?? index"
    :options="options"
    :index="index"
  />
</template>
