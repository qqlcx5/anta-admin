<script setup lang="ts">
import { AtVxeGrid } from "@/components/AtVxeGrid";

const columns = [
  { type: "seq" as const, field: "seq", title: "序号", width: 100 },
  { field: "name", title: "名称", sortable: true },
  { field: "role", title: "角色" },
  { field: "sex", title: "性别" }
];

async function proxyQuery({ page }: { page: { currentPage: number; pageSize: number } }) {
  const items = Array.from({ length: page.pageSize }, (_, index) => ({
    id: (page.currentPage - 1) * page.pageSize + index,
    name: `Test${(page.currentPage - 1) * page.pageSize + index}`,
    role: "Developer",
    sex: "男"
  }));
  return { items, total: 20 };
}
</script>

<template>
  <AtVxeGrid
    title="分页表格"
    :columns="columns"
    :proxy-query="proxyQuery"
    pager
    :page-size="10"
    :page-sizes="[5, 10, 15, 20]"
    :height="482"
  />
</template>
