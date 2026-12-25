<script setup lang="ts">
import treeList from "./tree.json";
import { AtVxeGrid } from "@/components/AtVxeGrid";

const columns = [
  { type: "seq" as const, field: "seq", title: "序号", width: 200, treeNode: true },
  { field: "id", title: "Id" },
  { field: "name", title: "地点" }
];
</script>

<template>
  <AtVxeGrid
    title="虚拟树形表格"
    :columns="columns"
    :data="treeList"
    :height="500"
    :tree-config="{ transform: true }"
    :scroll-y="{ enabled: true, gt: 20 }"
  />
</template>
