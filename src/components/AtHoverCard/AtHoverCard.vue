<script setup lang="ts">
import {
  HoverCardContent,
  HoverCardPortal,
  HoverCardRoot,
  HoverCardTrigger
} from "reka-ui";

defineOptions({
  name: "AtHoverCard"
});

withDefaults(
  defineProps<{
    openDelay?: number;
    closeDelay?: number;
    side?: "top" | "right" | "bottom" | "left";
    align?: "start" | "center" | "end";
  }>(),
  {
    openDelay: 200,
    closeDelay: 150,
    side: "top",
    align: "center"
  }
);
</script>

<template>
  <HoverCardRoot :open-delay="openDelay" :close-delay="closeDelay">
    <HoverCardTrigger as-child>
      <slot name="trigger" />
    </HoverCardTrigger>
    <HoverCardPortal>
      <HoverCardContent
        :side="side"
        :align="align"
        :side-offset="8"
        class="z-2200 w-64 rounded-md border border-(--el-border-color-light) bg-(--el-bg-color-overlay) p-3 text-sm text-text_color_primary shadow-md outline-none"
      >
        <slot />
      </HoverCardContent>
    </HoverCardPortal>
  </HoverCardRoot>
</template>
