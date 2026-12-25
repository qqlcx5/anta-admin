<script setup lang="ts">
import { h } from "vue";
import { addDrawer } from "@/components/ReDrawer";
import { AntaDescriptions } from "@/components/ReDescriptions";
import { ReText } from "@/components/ReText";
import { useRenderIcon } from "@/components/ReIcon";

defineOptions({
  name: "AntaDetailDrawerTemplate"
});

const record = {
  id: "ANTA-2026-0001",
  title: "示例业务记录",
  owner: "系统管理员",
  status: "运行中",
  description: "使用 addDrawer + AntaDescriptions 构建标准化只读详情面板。"
};

const detailColumns = [
  { label: "记录编号", prop: "id", copy: true },
  { label: "标题", prop: "title" },
  { label: "负责人", prop: "owner" },
  { label: "状态", prop: "status" },
  { label: "说明", prop: "description", span: 2 }
];

function openDetailDrawer() {
  addDrawer({
    title: "记录详情",
    size: "42%",
    contentRenderer: () =>
      h("div", { class: "p-2" }, [
        h(AntaDescriptions, {
          data: [record],
          columns: detailColumns,
          border: true,
          column: 2
        })
      ])
  });
}
</script>

<template>
  <el-card shadow="never" class="bg-bg_color">
    <div class="flex-bc gap-4">
      <div class="min-w-0">
        <ReText class="text-text_color_primary text-base font-medium">
          {{ record.title }}
        </ReText>
        <p class="text-text_color_regular mt-1 text-sm">
          {{ record.description }}
        </p>
      </div>
      <el-button
        type="primary"
        :icon="useRenderIcon('ri:file-list-3-line')"
        @click="openDetailDrawer"
      >
        查看详情
      </el-button>
    </div>
  </el-card>
</template>
