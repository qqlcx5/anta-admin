<script setup lang="ts">
import type { OptionsType, SegmentedItem } from "./types";
import { computed, ref, watch } from "vue";
import { TabsTrigger } from "reka-ui";
import { isFunction } from "@/core/shared/utils";
import { useRenderIcon } from "@/components/ReIcon";
import { Tabs, TabsContent, TabsList } from "../../ui";
import { AtTooltip } from "../tooltip";
import TabsIndicator from "./tabs-indicator.vue";

defineOptions({
  name: "AtSegmented"
});

interface Props {
  defaultValue?: string | number;
  tabs?: SegmentedItem[];
  options?: OptionsType[];
  size?: "small" | "default" | "large";
  block?: boolean;
  resize?: boolean;
  disabled?: boolean;
  vertical?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  defaultValue: "",
  tabs: () => [],
  options: () => [],
  size: "default",
  block: false,
  resize: false,
  disabled: false,
  vertical: false
});

const emit = defineEmits<{
  change: [payload: { index: number; option: OptionsType }];
}>();

const modelValue = defineModel<string | number | boolean>();

const isOptionsMode = computed(() => props.options.length > 0);

const normalizedItems = computed(() => {
  if (isOptionsMode.value) {
    return props.options.map((opt, idx) => ({
      key: String(idx),
      index: idx,
      label: opt.label,
      icon: opt.icon,
      tip: opt.tip,
      disabled: Boolean(props.disabled || opt.disabled),
      raw: opt
    }));
  }
  return props.tabs.map((tab, idx) => ({
    key: tab.value,
    index: idx,
    label: tab.label,
    icon: undefined,
    tip: undefined,
    disabled: Boolean(props.disabled),
    raw: tab as OptionsType
  }));
});

const innerTabValue = ref<string>("");

watch(
  [modelValue, () => props.defaultValue, normalizedItems],
  ([val, def, items]) => {
    if (isOptionsMode.value) {
      if (typeof val === "number" && items[val]) {
        innerTabValue.value = String(val);
        return;
      }
      const matchedIdx = items.findIndex(item => item.raw.value === val);
      if (matchedIdx >= 0) {
        innerTabValue.value = String(matchedIdx);
        return;
      }
      innerTabValue.value = items[0]?.key ?? "0";
    } else {
      innerTabValue.value =
        (typeof val === "string" && val) ||
        (typeof def === "string" && def) ||
        items[0]?.key ||
        "";
    }
  },
  { immediate: true }
);

function handleUpdate(nextKey: string | number) {
  const key = String(nextKey);
  innerTabValue.value = key;
  if (isOptionsMode.value) {
    const idx = Number(key);
    const opt = props.options[idx];
    if (opt) {
      modelValue.value = opt.value !== undefined && typeof modelValue.value !== "number"
        ? opt.value
        : idx;
      emit("change", { index: idx, option: opt });
    }
  } else {
    modelValue.value = key;
    const idx = props.tabs.findIndex(t => t.value === key);
    if (idx >= 0) {
      emit("change", { index: idx, option: props.tabs[idx] });
    }
  }
}

const tabsStyle = computed(() => {
  const count = Math.max(normalizedItems.value.length, 1);
  return props.vertical
    ? { "grid-template-rows": `repeat(${count}, minmax(0, 1fr))` }
    : { "grid-template-columns": `repeat(${count}, minmax(0, 1fr))` };
});

const tabsIndicatorStyle = computed(() => {
  const count = Math.max(normalizedItems.value.length, 1);
  return props.vertical
    ? { height: `${100 / count}%` }
    : { width: `${100 / count}%` };
});

const sizeClass = computed(() => {
  if (props.size === "small") return "h-7 text-xs";
  if (props.size === "large") return "h-10 text-sm";
  return "h-8 text-sm";
});
</script>

<template>
  <Tabs
    :model-value="innerTabValue"
    :class="[block ? 'w-full' : 'inline-block']"
    @update:model-value="handleUpdate"
  >
    <TabsList
      :style="tabsStyle"
      :class="[
        'bg-accent outline-heavy! relative grid outline-1! p-0.5 rounded-md',
        block || resize ? 'w-full' : 'w-auto',
        sizeClass
      ]"
    >
      <TabsIndicator v-if="!vertical" :style="tabsIndicatorStyle" />
      <template v-for="item in normalizedItems" :key="item.key">
        <TabsTrigger
          :value="item.key"
          :disabled="item.disabled"
          :class="[
            item.key === innerTabValue
              ? 'font-semibold! text-primary bg-background shadow-xs'
              : 'text-muted-foreground',
            'hover:text-primary z-20 size-full inline-flex items-center justify-center rounded-sm px-2.5 font-medium whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50'
          ]"
        >
          <AtTooltip
            v-if="item.tip || !isOptionsMode"
            :delay-duration="300"
            side="bottom"
          >
            <template #trigger>
              <div class="inline-flex items-center gap-1 whitespace-nowrap overflow-hidden text-ellipsis">
                <component :is="useRenderIcon(item.icon)" v-if="item.icon" class="size-3.5 shrink-0" />
                <component :is="item.label()" v-if="isFunction(item.label)" />
                <span v-else-if="item.label">{{ item.label }}</span>
              </div>
            </template>
            {{ item.tip || (typeof item.label === "string" ? item.label : "") }}
          </AtTooltip>
          <div
            v-else
            class="inline-flex items-center gap-1 whitespace-nowrap overflow-hidden text-ellipsis"
          >
            <component :is="useRenderIcon(item.icon)" v-if="item.icon" class="size-3.5 shrink-0" />
            <component :is="item.label()" v-if="isFunction(item.label)" />
            <span v-else-if="item.label">{{ item.label }}</span>
          </div>
        </TabsTrigger>
      </template>
    </TabsList>
    <template v-if="!isOptionsMode">
      <template v-for="tab in tabs" :key="tab.value">
        <TabsContent :value="tab.value">
          <slot :name="tab.value" />
        </TabsContent>
      </template>
    </template>
  </Tabs>
</template>
