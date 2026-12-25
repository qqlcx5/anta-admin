<script setup lang="ts">
import treeList from "./tree.json";
import { useAtVxeGrid } from "@/adapter/vxe-table";

const [Grid] = useAtVxeGrid({
  gridOptions: {
    height: 500,
    showOverflow: true,
    treeConfig: { transform: true },
    scrollY: { enabled: true, gt: 20 },
    toolbarConfig: {
      refresh: true,
      zoom: true,
      custom: true
    },
    pagerConfig: { enabled: false },
    columns: [
      { type: "seq", field: "seq", title: "序号", width: 200, treeNode: true },
      { field: "id", title: "Id" },
      { field: "name", title: "地点" }
    ],
    proxyConfig: {
      ajax: {
        query: async () => ({
          items: treeList,
          total: treeList.length
        })
      }
    }
  }
});
</script>

<template>
  <Grid table-title="虚拟树形表格" />
</template>
