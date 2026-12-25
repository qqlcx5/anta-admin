<script setup lang="ts">
import { useAtVxeGrid } from "@/adapter/vxe-table";

const [Grid] = useAtVxeGrid({
  gridOptions: {
    height: 482,
    showOverflow: true,
    columnConfig: { resizable: true },
    toolbarConfig: {
      refresh: true,
      zoom: true,
      custom: true
    },
    pagerConfig: {
      pageSize: 10,
      pageSizes: [5, 10, 15, 20]
    },
    columns: [
      { type: "seq", field: "seq", title: "序号", width: 100 },
      { field: "name", title: "名称", sortable: true },
      { field: "role", title: "角色" },
      { field: "sex", title: "性别" }
    ],
    proxyConfig: {
      ajax: {
        query: async ({ page }) => {
          const items = Array.from({ length: page.pageSize }, (_, index) => ({
            id: (page.currentPage - 1) * page.pageSize + index,
            name: `Test${(page.currentPage - 1) * page.pageSize + index}`,
            role: "Developer",
            sex: "男"
          }));
          return { items, total: 20 };
        }
      }
    }
  }
});
</script>

<template>
  <Grid table-title="分页表格" />
</template>
