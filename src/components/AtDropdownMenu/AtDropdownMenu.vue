<script setup lang="ts">
import { computed, type Component } from "vue";
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuRoot,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "reka-ui";
import { useRenderIcon } from "@/components/ReIcon";

defineOptions({
  name: "AtDropdownMenu"
});

export interface AtDropdownItem {
  label?: string;
  value?: string;
  icon?: string | Component;
  disabled?: boolean;
  danger?: boolean;
  separator?: boolean;
  handler?: () => void;
}

defineProps<{
  menus: AtDropdownItem[];
  align?: "start" | "center" | "end";
}>();

const emit = defineEmits<{
  select: [item: AtDropdownItem];
}>();

function onSelect(item: AtDropdownItem) {
  if (item.disabled) return;
  item.handler?.();
  emit("select", item);
}
</script>

<template>
  <DropdownMenuRoot>
    <DropdownMenuTrigger as-child>
      <slot />
    </DropdownMenuTrigger>
    <DropdownMenuPortal>
      <DropdownMenuContent
        :align="align ?? 'start'"
        :side-offset="6"
        class="z-2200 min-w-36 rounded-md border border-(--el-border-color-light) bg-(--el-bg-color-overlay) p-1 text-text_color_primary shadow-md outline-none"
      >
        <template v-for="(item, idx) in menus" :key="item.value ?? idx">
          <DropdownMenuSeparator
            v-if="item.separator"
            class="my-1 h-px bg-(--el-border-color-lighter)"
          />
          <DropdownMenuItem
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
            <span>{{ item.label }}</span>
          </DropdownMenuItem>
        </template>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>
