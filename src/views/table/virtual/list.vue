<script setup lang="ts">
import { useAtVxeGrid } from "@/adapter/vxe-table";

const [Grid] = useAtVxeGrid({
  gridOptions: {
    height: 500,
    showOverflow: true,
    rowConfig: { isHover: true },
    scrollY: { enabled: true },
    toolbarConfig: {
      refresh: true,
      zoom: true,
      custom: true
    },
    columns: [
      { type: "seq", field: "seq", title: "序号", width: 100 },
      { field: "name", title: "名称", sortable: true },
      { field: "role", title: "角色" },
      { field: "sex", title: "性别" }
    ],
    proxyConfig: {
      ajax: {
        query: async () => {
          const items = Array.from({ length: 500 }, (_, index) => ({
            id: index,
            name: `Test${index}`,
            role: "Developer",
            sex: "男"
          }));
          return { items, total: items.length };
        }
      }
    }
  }
});
</script>

<template>
  <Grid table-title="虚拟表格" />
</template>
