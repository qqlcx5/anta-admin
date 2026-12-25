<script setup lang="ts">
import { ref } from "vue";
import { AtIconPicker } from "@/components/AtIconPicker";

defineOptions({
  name: "IconSelect"
});

const icon = ref("ep:add-location");
</script>

<template>
  <el-card shadow="never">
    <template #header>
      <div class="card-header">
        <span class="font-medium">图标选择器（AtIconPicker）</span>
      </div>
      <el-link
        class="mt-2"
        href="https://github.com/qqlcx5/anta-admin/blob/master/src/views/components/icon-select.vue"
        target="_blank"
      >
        代码位置 src/views/components/icon-select.vue
      </el-link>
    </template>
    <AtIconPicker v-model="icon" prefix="ep" class="w-60" />
  </el-card>
</template>
