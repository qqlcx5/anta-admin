<script setup lang="ts">
import { computed, watch } from "vue";
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle
} from "reka-ui";
import { LoaderCircle, X } from "@/components/ReIcon";

defineOptions({
  name: "AtDrawer",
  inheritAttrs: false
});

const props = withDefaults(
  defineProps<{
    title?: string;
    description?: string;
    size?: string | number;
    direction?: "rtl" | "ltr" | "ttb" | "btt";
    overlayBlur?: number;
    confirmText?: string;
    cancelText?: string;
    confirmLoading?: boolean;
    hideHeader?: boolean;
    hideFooter?: boolean;
    closeOnClickModal?: boolean;
    closeOnPressEscape?: boolean;
    showClose?: boolean;
    modal?: boolean;
  }>(),
  {
    title: "",
    size: "440px",
    direction: "rtl",
    overlayBlur: 2,
    confirmText: "确定",
    cancelText: "取消",
    confirmLoading: false,
    hideHeader: false,
    hideFooter: false,
    closeOnClickModal: true,
    closeOnPressEscape: true,
    showClose: true,
    modal: true
  }
);

const emit = defineEmits<{
  confirm: [];
  cancel: [];
  open: [];
  closed: [];
}>();

const visible = defineModel<boolean>({ default: false });

watch(visible, val => {
  if (val) emit("open");
  else emit("closed");
});

const sideClass = computed(() => {
  switch (props.direction) {
    case "ltr":
      return "inset-y-0 left-0 h-full border-r";
    case "ttb":
      return "inset-x-0 top-0 w-full border-b";
    case "btt":
      return "inset-x-0 bottom-0 w-full border-t";
    default:
      return "inset-y-0 right-0 h-full border-l";
  }
});

const sizeStyle = computed(() => {
  const s = typeof props.size === "number" ? `${props.size}px` : props.size;
  return props.direction === "ttb" || props.direction === "btt"
    ? { height: s, maxHeight: "95vh" }
    : { width: s, maxWidth: "95vw" };
});

function handleCancel() {
  emit("cancel");
  visible.value = false;
}

function onEscape(e: Event) {
  if (!props.closeOnPressEscape || props.confirmLoading) e.preventDefault();
}

function onOutside(e: Event) {
  if (!props.closeOnClickModal || props.confirmLoading) e.preventDefault();
}
</script>

<template>
  <DialogRoot v-model:open="visible" :modal="modal">
    <DialogPortal>
      <DialogOverlay
        v-if="modal"
        class="at-drawer-overlay fixed inset-0 z-2000 bg-black/45"
        :style="overlayBlur ? { backdropFilter: `blur(${overlayBlur}px)` } : undefined"
      />
      <DialogContent
        v-bind="$attrs"
        :data-side="direction"
        :class="[
          'at-drawer-content fixed z-2001 flex flex-col border-(--el-border-color-light) bg-(--el-bg-color-overlay) text-text_color_primary shadow-xl outline-none',
          sideClass
        ]"
        :style="sizeStyle"
        @escape-key-down="onEscape"
        @interact-outside="onOutside"
      >
        <div
          v-if="!hideHeader"
          class="flex items-center justify-between gap-2 border-b border-(--el-border-color-lighter) px-5 py-3.5"
        >
          <div class="min-w-0 flex-1">
            <slot name="header" :close="handleCancel">
              <DialogTitle class="truncate text-base font-semibold text-text_color_primary">
                {{ title }}
              </DialogTitle>
              <DialogDescription
                v-if="description"
                class="mt-0.5 text-xs text-(--el-text-color-secondary)"
              >
                {{ description }}
              </DialogDescription>
            </slot>
          </div>
          <DialogClose
            v-if="showClose"
            class="flex-c size-7 shrink-0 rounded-md text-text_color_regular transition-colors hover:bg-(--el-fill-color) hover:text-text_color_primary"
            @click="handleCancel"
          >
            <X class="size-4" />
          </DialogClose>
        </div>

        <div class="min-h-0 flex-1 overflow-y-auto px-5 py-4 text-sm">
          <slot />
        </div>

        <div
          v-if="!hideFooter"
          class="flex items-center justify-end gap-2 border-t border-(--el-border-color-lighter) px-5 py-3"
        >
          <slot name="footer" :confirm="() => emit('confirm')" :cancel="handleCancel">
            <el-button :disabled="confirmLoading" @click="handleCancel">
              {{ cancelText }}
            </el-button>
            <el-button type="primary" :disabled="confirmLoading" @click="emit('confirm')">
              <LoaderCircle v-if="confirmLoading" class="mr-1.5 size-4 animate-spin" />
              {{ confirmText }}
            </el-button>
          </slot>
        </div>
      </DialogContent>
    </DialogPortal>
  </DialogRoot>
</template>

<style scoped>
.at-drawer-overlay[data-state="open"] {
  animation: at-d-fade 0.2s ease-out;
}

.at-drawer-content[data-side="rtl"][data-state="open"] {
  animation: at-slide-rtl 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.at-drawer-content[data-side="ltr"][data-state="open"] {
  animation: at-slide-ltr 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.at-drawer-content[data-side="ttb"][data-state="open"] {
  animation: at-slide-ttb 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

.at-drawer-content[data-side="btt"][data-state="open"] {
  animation: at-slide-btt 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes at-d-fade {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes at-slide-rtl {
  from { transform: translateX(100%); }
  to { transform: translateX(0); }
}

@keyframes at-slide-ltr {
  from { transform: translateX(-100%); }
  to { transform: translateX(0); }
}

@keyframes at-slide-ttb {
  from { transform: translateY(-100%); }
  to { transform: translateY(0); }
}

@keyframes at-slide-btt {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}
</style>
