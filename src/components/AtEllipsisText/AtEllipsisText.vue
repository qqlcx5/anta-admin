<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, onUpdated, ref } from "vue";

defineOptions({
  name: "AtEllipsisText"
});

const props = withDefaults(
  defineProps<{
    line?: number;
    maxWidth?: number | string;
    expand?: boolean;
    tooltip?: boolean;
    tooltipWhenEllipsis?: boolean;
    placement?: "top" | "bottom" | "left" | "right";
  }>(),
  {
    line: 1,
    maxWidth: "100%",
    expand: false,
    tooltip: true,
    tooltipWhenEllipsis: false,
    placement: "top"
  }
);

const textRef = ref<HTMLElement>();
const isExpanded = ref(false);
const isOverflow = ref(false);
const tooltipContent = ref("");

const widthStyle = computed(() =>
  typeof props.maxWidth === "number" ? `${props.maxWidth}px` : props.maxWidth
);

function checkOverflow() {
  const el = textRef.value;
  if (!el) return;
  tooltipContent.value = (el.textContent ?? "").trim();
  isOverflow.value =
    props.line === 1
      ? el.scrollWidth - el.clientWidth > 2
      : el.scrollHeight - el.clientHeight > 2;
}

let observer: ResizeObserver | null = null;
onMounted(() => {
  checkOverflow();
  if (typeof ResizeObserver !== "undefined" && textRef.value) {
    observer = new ResizeObserver(checkOverflow);
    observer.observe(textRef.value);
  }
});
onUpdated(checkOverflow);
onBeforeUnmount(() => observer?.disconnect());

const tooltipDisabled = computed(
  () =>
    !props.tooltip ||
    isExpanded.value ||
    (props.tooltipWhenEllipsis && !isOverflow.value)
);
</script>

<template>
  <el-tooltip
    :disabled="tooltipDisabled"
    :placement="placement"
    :content="tooltipContent"
  >
    <template v-if="$slots.tooltip" #content>
      <slot name="tooltip" />
    </template>
    <div
      ref="textRef"
      :class="[
        'overflow-hidden',
        expand ? 'cursor-pointer' : '',
        line === 1 && !isExpanded ? 'truncate block' : '',
        line > 1 && !isExpanded ? 'line-clamp-box' : ''
      ]"
      :style="{
        maxWidth: widthStyle,
        WebkitLineClamp: isExpanded || line <= 1 ? undefined : line
      }"
      @click="expand && (isExpanded = !isExpanded)"
    >
      <slot />
    </div>
  </el-tooltip>
</template>

<style scoped>
.line-clamp-box {
  display: -webkit-box;
  -webkit-box-orient: vertical;
}
</style>
