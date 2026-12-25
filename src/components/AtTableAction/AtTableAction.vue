<script setup lang="ts">
import { computed, ref, type Component } from "vue";
import {
  PopoverContent,
  PopoverPortal,
  PopoverRoot,
  PopoverTrigger
} from "reka-ui";
import { AtDropdownMenu, type AtDropdownItem } from "@/components/AtDropdownMenu";
import { CircleAlert, Ellipsis, useRenderIcon } from "@/components/ReIcon";

defineOptions({
  name: "AtTableAction"
});

export interface AtTableActionItem {
  key?: string | number;
  text?: string;
  icon?: string | Component;
  danger?: boolean;
  disabled?: boolean;
  ifShow?: boolean | (() => boolean);
  auth?: string | string[];
  onClick?: () => void;
  popConfirm?: {
    title: string;
    confirmText?: string;
    cancelText?: string;
    confirm?: () => void;
  };
}

const props = withDefaults(
  defineProps<{
    actions?: AtTableActionItem[];
    dropdownActions?: AtTableActionItem[];
    divider?: boolean;
    moreText?: string;
    align?: "start" | "center" | "end";
    hasPermission?: (auth?: string | string[]) => boolean;
  }>(),
  {
    actions: () => [],
    dropdownActions: () => [],
    divider: true,
    moreText: "",
    align: "end",
    hasPermission: undefined
  }
);

const popOpen = ref<Record<string | number, boolean>>({});

function isVisible(item: AtTableActionItem) {
  if (item.ifShow !== undefined) {
    const show = typeof item.ifShow === "function" ? item.ifShow() : item.ifShow;
    if (!show) return false;
  }
  if (item.auth && props.hasPermission && !props.hasPermission(item.auth)) {
    return false;
  }
  return true;
}

const visibleActions = computed(() => props.actions.filter(isVisible));
const visibleDropdowns = computed<AtDropdownItem[]>(() =>
  props.dropdownActions.filter(isVisible).map((item, idx) => ({
    value: String(item.key ?? idx),
    label: item.text,
    icon: item.icon,
    disabled: item.disabled,
    danger: item.danger,
    handler: item.onClick
  }))
);

const alignClass = computed(() => {
  if (props.align === "start") return "justify-start";
  if (props.align === "center") return "justify-center";
  return "justify-end";
});

function handleConfirm(item: AtTableActionItem, key: string | number) {
  popOpen.value[key] = false;
  (item.popConfirm?.confirm ?? item.onClick)?.();
}
</script>

<template>
  <div :class="['flex items-center gap-1', alignClass]">
    <template v-for="(item, idx) in visibleActions" :key="item.key ?? idx">
      <span
        v-if="divider && idx > 0"
        class="mx-1 h-3.5 w-px bg-(--el-border-color-light)"
      />
      <PopoverRoot
        v-if="item.popConfirm"
        v-model:open="popOpen[item.key ?? idx]"
      >
        <PopoverTrigger as-child>
          <button
            type="button"
            :disabled="item.disabled"
            :class="[
              'inline-flex items-center gap-1 rounded-sm px-1.5 py-0.5 text-xs font-medium transition-colors',
              item.disabled
                ? 'cursor-not-allowed opacity-45'
                : item.danger
                  ? 'text-(--el-color-danger) hover:bg-(--el-color-danger-light-9)'
                  : 'text-primary hover:bg-(--el-color-primary-light-9)'
            ]"
          >
            <component :is="useRenderIcon(item.icon)" v-if="item.icon" class="size-3.5" />
            <span>{{ item.text }}</span>
          </button>
        </PopoverTrigger>
        <PopoverPortal>
          <PopoverContent
            side="top"
            :side-offset="6"
            class="z-2200 w-52 rounded-md border border-(--el-border-color-light) bg-(--el-bg-color-overlay) p-3 text-xs text-text_color_primary shadow-md outline-none"
          >
            <div class="flex items-start gap-2">
              <CircleAlert class="mt-0.5 size-4 shrink-0 text-(--el-color-warning)" />
              <span class="leading-relaxed">{{ item.popConfirm.title }}</span>
            </div>
            <div class="mt-3 flex justify-end gap-1.5">
              <el-button size="small" @click="popOpen[item.key ?? idx] = false">
                {{ item.popConfirm.cancelText ?? "取消" }}
              </el-button>
              <el-button
                size="small"
                :type="item.danger ? 'danger' : 'primary'"
                @click="handleConfirm(item, item.key ?? idx)"
              >
                {{ item.popConfirm.confirmText ?? "确定" }}
              </el-button>
            </div>
          </PopoverContent>
        </PopoverPortal>
      </PopoverRoot>

      <button
        v-else
        type="button"
        :disabled="item.disabled"
        :class="[
          'inline-flex items-center gap-1 rounded-sm px-1.5 py-0.5 text-xs font-medium transition-colors',
          item.disabled
            ? 'cursor-not-allowed opacity-45'
            : item.danger
              ? 'text-(--el-color-danger) hover:bg-(--el-color-danger-light-9)'
              : 'text-primary hover:bg-(--el-color-primary-light-9)'
        ]"
        @click="item.onClick?.()"
      >
        <component :is="useRenderIcon(item.icon)" v-if="item.icon" class="size-3.5" />
        <span>{{ item.text }}</span>
      </button>
    </template>

    <template v-if="visibleDropdowns.length">
      <span
        v-if="divider && visibleActions.length"
        class="mx-1 h-3.5 w-px bg-(--el-border-color-light)"
      />
      <AtDropdownMenu :menus="visibleDropdowns" align="end">
        <button
          type="button"
          class="inline-flex items-center gap-1 rounded-sm px-1.5 py-0.5 text-xs font-medium text-primary transition-colors hover:bg-(--el-color-primary-light-9)"
        >
          <Ellipsis class="size-3.5" />
          <span v-if="moreText">{{ moreText }}</span>
        </button>
      </AtDropdownMenu>
    </template>
  </div>
</template>
