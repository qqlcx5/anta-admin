<script setup lang="ts">
import { useColumns } from "./columns";

const { columns, dataList, showMouseMenu } = useColumns();
</script>

<template>
  <AtTable
    row-key="id"
    border
    :data="dataList"
    :columns="columns"
    @row-contextmenu="showMouseMenu"
  />
</template>
