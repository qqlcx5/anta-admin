<script setup lang="ts">
defineOptions({
  name: "AtPage"
});

withDefaults(
  defineProps<{
    title?: string;
    description?: string;
    autoContentHeight?: boolean;
  }>(),
  {
    title: "",
    description: "",
    autoContentHeight: false
  }
);
</script>

<template>
  <div
    :class="[
      'flex flex-col rounded-md border border-(--el-border-color-light) bg-bg_color',
      autoContentHeight ? 'h-full min-h-0' : ''
    ]"
  >
    <div
      v-if="title || description || $slots.title || $slots.description || $slots.extra"
      class="flex flex-wrap items-end justify-between gap-3 border-b border-(--el-border-color-lighter) px-5 py-4"
    >
      <div class="min-w-0 flex-1 space-y-1">
        <slot name="title">
          <div v-if="title" class="text-base font-semibold text-text_color_primary">
            {{ title }}
          </div>
        </slot>
        <slot name="description">
          <p v-if="description" class="text-xs text-(--el-text-color-secondary)">
            {{ description }}
          </p>
        </slot>
      </div>
      <div v-if="$slots.extra" class="shrink-0">
        <slot name="extra" />
      </div>
    </div>

    <div :class="['p-4', autoContentHeight ? 'min-h-0 flex-1 overflow-auto' : '']">
      <slot />
    </div>

    <div
      v-if="$slots.footer"
      class="flex items-center justify-end gap-2 border-t border-(--el-border-color-lighter) px-5 py-3"
    >
      <slot name="footer" />
    </div>
  </div>
</template>
