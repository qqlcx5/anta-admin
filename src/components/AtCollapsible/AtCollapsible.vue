<script setup lang="ts">
import {
  CollapsibleContent,
  CollapsibleRoot,
  CollapsibleTrigger
} from "reka-ui";
import { ChevronDown } from "@/components/ReIcon";

defineOptions({
  name: "AtCollapsible"
});

withDefaults(
  defineProps<{
    title?: string;
    disabled?: boolean;
  }>(),
  {
    title: "",
    disabled: false
  }
);

const open = defineModel<boolean>({ default: false });
</script>

<template>
  <CollapsibleRoot
    v-model:open="open"
    :disabled="disabled"
    class="w-full rounded-md border border-(--el-border-color-light) bg-bg_color"
  >
    <CollapsibleTrigger
      class="flex w-full items-center justify-between px-4 py-2.5 text-left text-sm font-medium text-text_color_primary transition-colors hover:bg-(--el-fill-color-lighter)"
    >
      <slot name="title">{{ title }}</slot>
      <ChevronDown
        :class="[
          'size-4 shrink-0 text-text_color_regular transition-transform duration-200',
          open ? 'rotate-180' : ''
        ]"
      />
    </CollapsibleTrigger>
    <CollapsibleContent class="at-collapsible-content overflow-hidden">
      <div class="border-t border-(--el-border-color-lighter) px-4 py-3 text-sm">
        <slot />
      </div>
    </CollapsibleContent>
  </CollapsibleRoot>
</template>

<style scoped>
.at-collapsible-content[data-state="open"] {
  animation: at-collapse-down 0.2s ease-out;
}

.at-collapsible-content[data-state="closed"] {
  animation: at-collapse-up 0.18s ease-in;
}

@keyframes at-collapse-down {
  from { height: 0; opacity: 0; }
  to { height: var(--reka-collapsible-content-height); opacity: 1; }
}

@keyframes at-collapse-up {
  from { height: var(--reka-collapsible-content-height); opacity: 1; }
  to { height: 0; opacity: 0; }
}
</style>
