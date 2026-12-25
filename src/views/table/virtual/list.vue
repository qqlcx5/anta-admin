<script setup lang="ts">
import { AtVxeGrid } from "@/components/AtVxeGrid";

const columns = [
  { type: "seq" as const, field: "seq", title: "序号", width: 100 },
  { field: "name", title: "名称", sortable: true },
  { field: "role", title: "角色" },
  { field: "sex", title: "性别" }
];

const data = Array.from({ length: 500 }, (_, index) => ({
  id: index,
  name: `Test${index}`,
  role: "Developer",
  sex: "男"
}));
</script>

<template>
  <AtVxeGrid
    title="虚拟表格"
    :columns="columns"
    :data="data"
    :height="500"
    :scroll-y="{ enabled: true }"
  />
</template>
