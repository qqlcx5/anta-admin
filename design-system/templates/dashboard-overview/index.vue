<script setup lang="ts">
import { ReNormalCountTo } from "@/components/ReCountTo";
import { ReText } from "@/components/ReText";

defineOptions({
  name: "AntaDashboardOverviewTemplate"
});

const kpis = [
  {
    label: "活跃用户",
    value: 12860,
    prefix: "",
    suffix: "",
    icon: "ri:group-line",
    trend: "+12.4%"
  },
  {
    label: "今日订单",
    value: 342,
    prefix: "",
    suffix: "",
    icon: "ri:shopping-bag-3-line",
    trend: "+6.2%"
  },
  {
    label: "本月营收",
    value: 98420,
    prefix: "¥",
    suffix: "",
    icon: "ri:funds-line",
    trend: "+18.1%"
  },
  {
    label: "系统可用率",
    value: 99.98,
    prefix: "",
    suffix: "%",
    icon: "ri:pulse-line",
    decimals: 2,
    trend: "稳定"
  }
];

const activities = [
  { id: 1, title: "完成组件设计规范盘点", time: "刚刚" },
  { id: 2, title: "发布 v7.0.0 工程健康检查基线", time: "2 小时前" },
  { id: 3, title: "更新多主题 CSS 变量映射", time: "昨天" }
];
</script>

<template>
  <div class="flex flex-col gap-4">
    <section
      aria-label="核心指标"
      class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    >
      <el-card
        v-for="item in kpis"
        :key="item.label"
        shadow="never"
        class="bg-bg_color"
      >
        <div class="flex-bc">
          <span class="text-text_color_regular text-sm">{{ item.label }}</span>
          <AtIcon :icon="item.icon" :size="20" class="text-primary" />
        </div>
        <div class="text-text_color_primary mt-3 text-2xl font-semibold">
          <ReNormalCountTo
            :start-val="0"
            :end-val="item.value"
            :decimals="item.decimals ?? 0"
            :prefix="item.prefix"
            :suffix="item.suffix"
          />
        </div>
        <p class="text-text_color_regular mt-2 text-xs">
          较上周期：{{ item.trend }}
        </p>
      </el-card>
    </section>

    <section class="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <el-card shadow="never" class="bg-bg_color lg:col-span-2">
        <template #header>
          <span class="text-text_color_primary font-medium">趋势分析</span>
        </template>
        <div
          class="flex-c text-text_color_regular h-72 rounded-md border border-dashed border-(--anta-border-color) text-sm"
        >
          在此挂载 ECharts 图表组件
        </div>
      </el-card>

      <el-card shadow="never" class="bg-bg_color">
        <template #header>
          <span class="text-text_color_primary font-medium">最近动态</span>
        </template>
        <ul class="flex flex-col gap-3">
          <li
            v-for="act in activities"
            :key="act.id"
            class="flex-bc gap-3 border-b border-(--anta-border-color) pb-2 last:border-b-0"
          >
            <ReText class="text-text_color_primary text-sm">{{
              act.title
            }}</ReText>
            <span class="text-text_color_regular shrink-0 text-xs">{{
              act.time
            }}</span>
          </li>
        </ul>
      </el-card>
    </section>
  </div>
</template>
