<script setup lang="ts">
import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogOverlay,
  AlertDialogPortal,
  AlertDialogRoot,
  AlertDialogTitle
} from "reka-ui";
import {
  CircleAlert,
  CircleCheckBig,
  CircleHelp,
  CircleX,
  Info
} from "@/components/ReIcon";
import { alertStore, type AlertItem } from "./index";

defineOptions({
  name: "AtAlertHost"
});

const iconMeta = {
  info: { comp: Info, cls: "text-primary" },
  success: { comp: CircleCheckBig, cls: "text-(--el-color-success)" },
  warning: { comp: CircleAlert, cls: "text-(--el-color-warning)" },
  error: { comp: CircleX, cls: "text-(--el-color-danger)" },
  question: { comp: CircleHelp, cls: "text-primary" }
};

function remove(item: AlertItem) {
  const idx = alertStore.value.indexOf(item);
  if (idx > -1) alertStore.value.splice(idx, 1);
}

function handleConfirm(item: AlertItem) {
  remove(item);
  item.resolve(item.mode === "prompt" ? item.inputValue : true);
}

function handleCancel(item: AlertItem) {
  remove(item);
  if (item.mode === "alert") item.resolve(true);
  else item.reject(new Error("cancelled"));
}
</script>

<template>
  <AlertDialogRoot
    v-for="item in alertStore"
    :key="item.id"
    :open="true"
  >
    <AlertDialogPortal>
      <AlertDialogOverlay class="fixed inset-0 z-2100 bg-black/45 backdrop-blur-[2px]" />
      <AlertDialogContent
        class="fixed top-1/2 left-1/2 z-2101 w-[420px] max-w-[92vw] -translate-1/2 rounded-lg border border-(--el-border-color-light) bg-(--el-bg-color-overlay) p-5 text-text_color_primary shadow-xl outline-none"
      >
        <AlertDialogTitle class="flex items-center gap-2 text-base font-semibold">
          <component :is="iconMeta[item.icon].comp" :class="['size-5 shrink-0', iconMeta[item.icon].cls]" />
          <span>{{ item.title }}</span>
        </AlertDialogTitle>
        <AlertDialogDescription class="mt-3 text-sm text-text_color_regular">
          <p>{{ item.content }}</p>
          <el-input
            v-if="item.mode === 'prompt'"
            v-model="item.inputValue"
            :placeholder="item.placeholder"
            class="mt-3"
            @keyup.enter="handleConfirm(item)"
          />
        </AlertDialogDescription>
        <div class="mt-5 flex justify-end gap-2">
          <AlertDialogCancel v-if="item.mode !== 'alert'" as-child>
            <el-button @click="handleCancel(item)">{{ item.cancelText }}</el-button>
          </AlertDialogCancel>
          <AlertDialogAction as-child>
            <el-button type="primary" @click="handleConfirm(item)">
              {{ item.confirmText }}
            </el-button>
          </AlertDialogAction>
        </div>
      </AlertDialogContent>
    </AlertDialogPortal>
  </AlertDialogRoot>
</template>
