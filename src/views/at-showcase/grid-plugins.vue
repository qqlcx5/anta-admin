<script setup lang="ts">
import { onMounted, ref } from "vue";
import { ElSelectV2 } from "element-plus";
import { message } from "@/utils/message";
import { useAtVxeGrid } from "@/adapter/vxe-table";
import { AtTiptap, AtTiptapPreview } from "@/components/AtTiptap";
import { EchartsUI, useEcharts, type EchartsUIType } from "@/components/AtEcharts";
import { Motion } from "@/components/AtMotion";
import {
  AtButton,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/AtUI";

defineOptions({
  name: "AtShowcaseGridPlugins"
});

const allRows = Array.from({ length: 45 }, (_, i) => ({
  id: i + 1,
  name: `模块 #${i + 1}`,
  category: ["基础组件", "表单引擎", "数据表格", "页面块"][i % 4],
  status: i % 3 === 0 ? "已对齐" : "运行中",
  coverage: 72 + (i % 28),
  updatedAt: `2026-12-${String((i % 26) + 1).padStart(2, "0")} 10:30:00`
}));

const [Grid] = useAtVxeGrid({
  formOptions: {
    collapsed: false,
    schema: [
      {
        component: "Input",
        fieldName: "keyword",
        label: "关键词",
        componentProps: { placeholder: "按名称检索..." }
      },
      {
        component: "Select",
        fieldName: "category",
        label: "分类",
        componentProps: {
          clearable: true,
          options: [
            { label: "基础组件", value: "基础组件" },
            { label: "表单引擎", value: "表单引擎" },
            { label: "数据表格", value: "数据表格" },
            { label: "页面块", value: "页面块" }
          ]
        }
      }
    ],
    showCollapseButton: true,
    submitOnChange: false
  },
  gridOptions: {
    height: 360,
    showOverflow: true,
    pagerConfig: {
      pageSize: 8,
      pageSizes: [8, 15, 30]
    },
    toolbarConfig: {
      refresh: true,
      zoom: true,
      custom: true
    },
    columns: [
      { type: "seq", title: "序号", width: 64 },
      { field: "name", title: "组件模块", minWidth: 140 },
      { field: "category", title: "分类", width: 120 },
      { field: "status", title: "状态", width: 100 },
      {
        field: "coverage",
        title: "评分",
        width: 100,
        formatter: ({ cellValue }) => `${cellValue} / 100`
      },
      { field: "updatedAt", title: "更新时间", width: 180 },
      {
        field: "action",
        title: "操作",
        width: 100,
        cellRender: {
          name: "CellLink",
          props: { text: "查看" },
          events: {
            click: ({ row }) => {
              message(`点击查看：${row.name}`);
            }
          }
        }
      }
    ],
    proxyConfig: {
      ajax: {
        query: async ({ page }, formValues) => {
          await new Promise(resolve => setTimeout(resolve, 200));
          const kw = String(formValues?.keyword ?? "").trim();
          const cat = formValues?.category;
          const filtered = allRows.filter(item => {
            if (kw && !item.name.includes(kw)) return false;
            if (cat && item.category !== cat) return false;
            return true;
          });
          const start = (page.currentPage - 1) * page.pageSize;
          return {
            items: filtered.slice(start, start + page.pageSize),
            total: filtered.length
          };
        }
      }
    }
  }
});

// Tiptap 富文本
const htmlContent = ref(
  "<h3>AtTiptap 富文本编辑器</h3><p>支持<strong>加粗</strong>、<em>斜体</em>、<u>下划线</u>、<mark>高亮</mark>、对齐、链接与图片上传。</p>"
);

// Echarts
const barChartRef = ref<EchartsUIType>();
const pieChartRef = ref<EchartsUIType>();
const { renderEcharts: renderBar } = useEcharts(barChartRef);
const { renderEcharts: renderPie } = useEcharts(pieChartRef);

onMounted(() => {
  renderBar({
    tooltip: { trigger: "axis" },
    xAxis: {
      type: "category",
      data: ["AtUI", "AtForm", "AtPopup", "AtVxeGrid", "AtTiptap", "AtBlocks"]
    },
    yAxis: { type: "value" },
    series: [
      {
        name: "模块评分",
        type: "bar",
        barWidth: "45%",
        data: [78, 89, 85, 84, 90, 82],
        itemStyle: { borderRadius: [6, 6, 0, 0] }
      }
    ]
  });

  renderPie({
    tooltip: { trigger: "item" },
    legend: { bottom: 0 },
    series: [
      {
        name: "组件占比",
        type: "pie",
        radius: ["45%", "70%"],
        data: [
          { value: 60, name: "AtUI 原语与复合" },
          { value: 14, name: "通用业务组件" },
          { value: 5, name: "AtBlocks 页面块" },
          { value: 4, name: "插件封装" }
        ]
      }
    ]
  });
});

// Motion 重放
const motionKey = ref(0);
// 防止未使用提醒
void ElSelectV2;
</script>

<template>
  <div class="space-y-4 p-2">
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          AtVxeGrid 增强表格（vxe-table 4.24+ 与 AtForm 联动）
          <Badge>useAtVxeGrid</Badge>
        </CardTitle>
        <CardDescription>
          内置搜索表单联动、proxy 代理分页、工具栏刷新/缩放/列配置及 CellLink 渲染器
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Grid table-title="组件模块健康度清单" />
      </CardContent>
    </Card>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>AtEcharts - 柱状图（自动适配亮/暗色与 Resize）</CardTitle>
        </CardHeader>
        <CardContent>
          <EchartsUI ref="barChartRef" class="h-72 w-full" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle>AtEcharts - 环形图</CardTitle>
        </CardHeader>
        <CardContent>
          <EchartsUI ref="pieChartRef" class="h-72 w-full" />
        </CardContent>
      </Card>
    </div>

    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          AtTiptap 富文本编辑器与只读预览
          <Badge variant="secondary">Tiptap v3</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <AtTiptap v-model="htmlContent" class="min-h-60" />
        <div class="rounded-md border border-border p-4">
          <div class="mb-2 text-xs font-medium text-muted-foreground">
            AtTiptapPreview 实时预览：
          </div>
          <AtTiptapPreview :content="htmlContent" />
        </div>
      </CardContent>
    </Card>

    <Card>
      <CardHeader class="flex flex-row items-center justify-between">
        <div>
          <CardTitle>AtMotion 动效封装</CardTitle>
          <CardDescription>基于 @vueuse/motion 的统一导出组件</CardDescription>
        </div>
        <AtButton size="sm" variant="outline" @click="motionKey++">
          重播动画
        </AtButton>
      </CardHeader>
      <CardContent>
        <div :key="motionKey" class="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <Motion
            v-for="idx in 3"
            :key="idx"
            :initial="{ opacity: 0, y: 24 }"
            :enter="{ opacity: 1, y: 0, transition: { delay: idx * 100 } }"
            class="rounded-md border border-border bg-muted/40 p-4 text-center text-sm font-medium"
          >
            动画卡片 #{{ idx }}
          </Motion>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
