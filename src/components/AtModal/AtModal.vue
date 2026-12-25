<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from "vue";
import {
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogRoot,
  DialogTitle
} from "reka-ui";
import { LoaderCircle, Maximize, Minimize, X } from "@/components/ReIcon";

defineOptions({
  name: "AtModal",
  inheritAttrs: false
});

const props = withDefaults(
  defineProps<{
    title?: string;
    description?: string;
    width?: string | number;
    draggable?: boolean;
    fullscreen?: boolean;
    fullscreenIcon?: boolean;
    centered?: boolean;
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
    width: "560px",
    draggable: false,
    fullscreen: false,
    fullscreenIcon: false,
    centered: true,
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
const isFullscreen = ref(props.fullscreen);
const offsetX = ref(0);
const offsetY = ref(0);
const dragging = ref(false);

let startX = 0;
let startY = 0;
let originX = 0;
let originY = 0;

watch(
  () => props.fullscreen,
  val => {
    isFullscreen.value = val;
    if (val) {
      offsetX.value = 0;
      offsetY.value = 0;
    }
  }
);

watch(visible, val => {
  if (val) {
    offsetX.value = 0;
    offsetY.value = 0;
    emit("open");
  } else {
    emit("closed");
  }
});

function onHeaderMouseDown(e: MouseEvent) {
  if (!props.draggable || isFullscreen.value) return;
  if ((e.target as HTMLElement)?.closest("button")) return;
  dragging.value = true;
  startX = e.clientX;
  startY = e.clientY;
  originX = offsetX.value;
  originY = offsetY.value;
  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("mouseup", onMouseUp);
}

function onMouseMove(e: MouseEvent) {
  if (!dragging.value) return;
  offsetX.value = originX + (e.clientX - startX);
  offsetY.value = originY + (e.clientY - startY);
}

function onMouseUp() {
  dragging.value = false;
  window.removeEventListener("mousemove", onMouseMove);
  window.removeEventListener("mouseup", onMouseUp);
}

onBeforeUnmount(onMouseUp);

const resolvedWidth = computed(() =>
  typeof props.width === "number" ? `${props.width}px` : props.width
);

const contentStyle = computed(() => {
  if (isFullscreen.value) return undefined;
  return {
    width: resolvedWidth.value,
    maxWidth: "calc(100vw - 32px)",
    transform: `translate(calc(-50% + ${offsetX.value}px), ${props.centered ? `calc(-50% + ${offsetY.value}px)` : `${offsetY.value}px`})`
  };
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
        class="at-modal-overlay fixed inset-0 z-2000 bg-black/45"
        :style="overlayBlur ? { backdropFilter: `blur(${overlayBlur}px)` } : undefined"
      />
      <DialogContent
        v-bind="$attrs"
        :class="[
          'at-modal-content fixed left-1/2 z-2001 flex max-h-[85vh] flex-col rounded-lg border border-(--el-border-color-light) bg-(--el-bg-color-overlay) text-text_color_primary shadow-xl outline-none',
          isFullscreen
            ? 'inset-0! top-0! left-0! h-screen! max-h-screen! w-screen! max-w-screen! translate-none! rounded-none!'
            : centered
              ? 'top-1/2'
              : 'top-[10vh]'
        ]"
        :style="contentStyle"
        @escape-key-down="onEscape"
        @interact-outside="onOutside"
      >
        <div
          v-if="!hideHeader"
          :class="[
            'flex items-center justify-between gap-2 border-b border-(--el-border-color-lighter) px-5 py-3.5',
            draggable && !isFullscreen ? 'cursor-move select-none' : ''
          ]"
          @mousedown="onHeaderMouseDown"
        >
          <div class="min-w-0 flex-1">
            <slot name="header" :close="handleCancel">
              <DialogTitle class="truncate text-base font-semibold leading-snug text-text_color_primary">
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
          <div class="flex shrink-0 items-center gap-1">
            <button
              v-if="fullscreenIcon"
              type="button"
              class="flex-c size-7 rounded-md text-text_color_regular transition-colors hover:bg-(--el-fill-color) hover:text-text_color_primary"
              @click="isFullscreen = !isFullscreen"
            >
              <Minimize v-if="isFullscreen" class="size-4" />
              <Maximize v-else class="size-4" />
            </button>
            <DialogClose
              v-if="showClose"
              class="flex-c size-7 rounded-md text-text_color_regular transition-colors hover:bg-(--el-fill-color) hover:text-text_color_primary"
              @click="handleCancel"
            >
              <X class="size-4" />
            </DialogClose>
          </div>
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
.at-modal-overlay[data-state="open"] {
  animation: at-fade-in 0.18s ease-out;
}

.at-modal-overlay[data-state="closed"] {
  animation: at-fade-out 0.15s ease-in;
}

.at-modal-content[data-state="open"] {
  animation: at-fade-in 0.2s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes at-fade-in {
  from {
    opacity: 0;
  }

  to {
    opacity: 1;
  }
}

@keyframes at-fade-out {
  from {
    opacity: 1;
  }

  to {
    opacity: 0;
  }
}
</style>
