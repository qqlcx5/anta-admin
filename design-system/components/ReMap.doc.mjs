export default {
  name: "ReMap",
  targetName: "AtMap",
  migrationStatus: "pending",
  category: "visualization",
  globalRegistered: false,
  path: "src/components/ReMap",
  exports: ["Amap"],
  summary: "基于 @amap/amap-jsapi-loader 的高德地图封装组件，含点聚合与加载态。",
  props: [],
  events: [],
  slots: [],
  tokens: [],
  a11y: "地图容器应提供明确高度与加载占位说明。",
  do: ["确认已在平台配置中注入有效高德 Key 与安全密钥"],
  dont: ["不要在未配置 Key 的离线/受限环境中阻塞主流程"],
  example: `<script setup lang="ts">
import { Amap } from "@/components/ReMap";
</script>

<template>
  <div class="h-[400px] w-full">
    <Amap />
  </div>
</template>`
};
