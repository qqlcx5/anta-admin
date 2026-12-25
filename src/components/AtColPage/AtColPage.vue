<script setup lang="ts">
import { SplitterGroup, SplitterPanel, SplitterResizeHandle } from "reka-ui";

defineOptions({
  name: "AtColPage"
});

withDefaults(
  defineProps<{
    leftWidth?: number;
    leftMinWidth?: number;
    leftMaxWidth?: number;
    rightWidth?: number;
    resizable?: boolean;
    direction?: "horizontal" | "vertical";
  }>(),
  {
    leftWidth: 28,
    leftMinWidth: 15,
    leftMaxWidth: 50,
    rightWidth: 72,
    resizable: true,
    direction: "horizontal"
  }
);
</script>

<template>
  <SplitterGroup
    :direction="direction"
    class="h-full w-full overflow-hidden rounded-md border border-(--el-border-color-light) bg-bg_color"
  >
    <SplitterPanel
      :default-size="leftWidth"
      :min-size="leftMinWidth"
      :max-size="leftMaxWidth"
      class="overflow-auto p-3"
    >
      <slot name="left" />
    </SplitterPanel>
    <SplitterResizeHandle
      v-if="resizable"
      :class="[
        'bg-(--el-border-color-lighter) transition-colors hover:bg-primary/40 active:bg-primary',
        direction === 'horizontal' ? 'w-1 cursor-col-resize' : 'h-1 cursor-row-resize'
      ]"
    />
    <SplitterPanel :default-size="rightWidth" class="min-w-0 overflow-auto p-3">
      <slot />
    </SplitterPanel>
  </SplitterGroup>
</template>
