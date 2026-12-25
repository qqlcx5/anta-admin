<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from "vue";
import type { ECharts, EChartsCoreOption } from "echarts/core";
import echarts from "@/plugins/echarts";

defineOptions({
  name: "AtEcharts"
});

const props = withDefaults(
  defineProps<{
    option: EChartsCoreOption;
    height?: string;
    width?: string;
  }>(),
  {
    height: "300px",
    width: "100%"
  }
);

const chartRef = ref<HTMLElement>();
let instance: ECharts | null = null;
let resizeObserver: ResizeObserver | null = null;
let themeObserver: MutationObserver | null = null;

function renderChart() {
  if (!chartRef.value) return;
  const isDark = document.documentElement.classList.contains("dark");
  instance?.dispose();
  instance = echarts.init(chartRef.value, isDark ? "dark" : undefined);
  instance.setOption({
    ...(isDark ? { backgroundColor: "transparent" } : {}),
    ...props.option
  });
}

onMounted(() => {
  renderChart();
  if (chartRef.value && typeof ResizeObserver !== "undefined") {
    resizeObserver = new ResizeObserver(() => instance?.resize());
    resizeObserver.observe(chartRef.value);
  }
  themeObserver = new MutationObserver(renderChart);
  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"]
  });
});

watch(
  () => props.option,
  nextOpt => {
    if (!instance) renderChart();
    else instance.setOption(nextOpt, true);
  },
  { deep: true }
);

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  themeObserver?.disconnect();
  instance?.dispose();
  instance = null;
});

defineExpose({ getInstance: () => instance, resize: () => instance?.resize() });
</script>

<template>
  <div ref="chartRef" :style="{ width, height }" />
</template>
