<script setup lang="ts">
import type { Component } from "vue";
import {
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuPortal,
  ContextMenuRoot,
  ContextMenuSeparator,
  ContextMenuTrigger
} from "reka-ui";
import { useRenderIcon } from "@/components/ReIcon";

defineOptions({
  name: "AtContextMenu"
});

export interface AtContextMenuItem {
  label?: string;
  key?: string;
  icon?: string | Component;
  shortcut?: string;
  disabled?: boolean;
  danger?: boolean;
  separator?: boolean;
  handler?: () => void;
}

defineProps<{
  menus: AtContextMenuItem[];
}>();

const emit = defineEmits<{
  select: [item: AtContextMenuItem];
}>();

function onSelect(item: AtContextMenuItem) {
  if (item.disabled) return;
  item.handler?.();
  emit("select", item);
}
</script>

<template>
  <ContextMenuRoot>
    <ContextMenuTrigger as-child>
      <slot />
    </ContextMenuTrigger>
    <ContextMenuPortal>
      <ContextMenuContent
        class="z-2200 min-w-40 rounded-md border border-(--el-border-color-light) bg-(--el-bg-color-overlay) p-1 text-text_color_primary shadow-md outline-none"
      >
        <template v-for="(item, idx) in menus" :key="item.key ?? idx">
          <ContextMenuSeparator
            v-if="item.separator"
            class="my-1 h-px bg-(--el-border-color-lighter)"
          />
          <ContextMenuItem
            v-else
            :disabled="item.disabled"
            :class="[
              'flex cursor-pointer items-center gap-2 rounded-sm px-2.5 py-1.5 text-sm outline-none transition-colors',
              item.disabled
                ? 'cursor-not-allowed opacity-45'
                : item.danger
                  ? 'text-(--el-color-danger) data-highlighted:bg-(--el-color-danger-light-9)'
                  : 'data-highlighted:bg-(--el-fill-color-light) data-highlighted:text-primary'
            ]"
            @select="onSelect(item)"
          >
            <component
              :is="useRenderIcon(item.icon)"
              v-if="item.icon"
              class="size-4 shrink-0"
            />
            <span class="flex-1">{{ item.label }}</span>
            <span
              v-if="item.shortcut"
              class="text-xs text-(--el-text-color-secondary)"
            >
              {{ item.shortcut }}
            </span>
          </ContextMenuItem>
        </template>
      </ContextMenuContent>
    </ContextMenuPortal>
  </ContextMenuRoot>
</template>
