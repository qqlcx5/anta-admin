<script setup lang="ts">
import { computed, type Component } from "vue";
import { TabsIndicator, TabsList, TabsRoot, TabsTrigger } from "reka-ui";
import { useRenderIcon } from "@/components/ReIcon";

defineOptions({
  name: "AtSegmented"
});

export interface OptionsType {
  label?: string | (() => any);
  icon?: string | Component;
  value?: any;
  disabled?: boolean;
  tip?: string;
  [key: string]: any;
}

const props = withDefaults(
  defineProps<{
    options: OptionsType[];
    size?: "small" | "default" | "large";
    block?: boolean;
    resize?: boolean;
    disabled?: boolean;
  }>(),
  {
    options: () => [],
    size: "default",
    block: false,
    resize: false,
    disabled: false
  }
);

const emit = defineEmits<{
  change: [payload: { index: number; option: OptionsType }];
}>();

const modelValue = defineModel<string | number | boolean>();

const activeIndex = computed(() => {
  const val = modelValue.value;
  if (typeof val === "number" && props.options[val]) return val;
  const idx = props.options.findIndex(o => o.value === val);
  return idx >= 0 ? idx : 0;
});

function handleUpdate(key: string | number) {
  const index = Number(key);
  const option = props.options[index];
  if (!option || props.disabled || option.disabled) return;
  modelValue.value =
    option.value !== undefined && typeof modelValue.value !== "number"
      ? option.value
      : index;
  emit("change", { index, option });
}

const sizeClass = computed(() => {
  if (props.size === "small") return "h-6 text-xs px-2";
  if (props.size === "large") return "h-9 text-sm px-4";
  return "h-7 text-xs px-3";
});
</script>

<template>
  <TabsRoot
    :model-value="String(activeIndex)"
    :class="[block || resize ? 'w-full' : 'inline-block']"
    @update:model-value="handleUpdate"
  >
    <TabsList
      :class="[
        'relative inline-grid items-center rounded-md bg-(--el-fill-color-light) p-0.5 select-none',
        block || resize ? 'w-full' : ''
      ]"
      :style="{ gridTemplateColumns: `repeat(${Math.max(options.length, 1)}, minmax(0, 1fr))` }"
    >
      <TabsIndicator
        class="pointer-events-none absolute top-0.5 bottom-0.5 left-0 rounded-sm bg-bg_color shadow-xs transition-all duration-200 ease-out"
        :style="{
          width: 'var(--reka-tabs-indicator-size)',
          transform: 'translateX(var(--reka-tabs-indicator-position))'
        }"
      />
      <el-tooltip
        v-for="(option, index) in options"
        :key="index"
        :disabled="!option.tip"
        :content="option.tip"
        placement="bottom"
      >
        <TabsTrigger
          :value="String(index)"
          :disabled="disabled || option.disabled"
          :class="[
            'relative z-10 inline-flex items-center justify-center gap-1 rounded-sm whitespace-nowrap transition-colors',
            sizeClass,
            disabled || option.disabled
              ? 'cursor-not-allowed opacity-50'
              : 'cursor-pointer hover:text-primary',
            activeIndex === index
              ? 'font-medium text-primary'
              : 'text-text_color_regular'
          ]"
        >
          <component
            :is="useRenderIcon(option.icon)"
            v-if="option.icon"
            class="size-3.5 shrink-0"
          />
          <component :is="option.label()" v-if="typeof option.label === 'function'" />
          <span v-else-if="option.label">{{ option.label }}</span>
        </TabsTrigger>
      </el-tooltip>
    </TabsList>
  </TabsRoot>
</template>
