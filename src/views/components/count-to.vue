<script setup lang="ts">
import { AtCountTo } from "@/components/AtCountTo";

defineOptions({
  name: "CountTo"
});
</script>

<template>
  <el-card shadow="never">
    <template #header>
      <div class="card-header">
        <p class="font-medium">数字动画（AtCountTo）</p>
        <el-link
          class="mt-2"
          href="https://github.com/qqlcx5/anta-admin/blob/master/src/views/components/count-to.vue"
          target="_blank"
        >
          代码位置 src/views/components/count-to.vue
        </el-link>
      </div>
    </template>
    <div class="flex flex-col gap-6">
      <AtCountTo
        prefix="$"
        :duration="1000"
        :start-val="1"
        :end-val="1000"
        :main-style="{ fontSize: '40px', color: 'var(--el-color-primary)' }"
        :prefix-style="{ fontSize: '28px', color: 'var(--el-color-primary)' }"
      />
      <AtCountTo
        :duration="1800"
        :start-val="0"
        :end-val="2026.88"
        :decimals="2"
        suffix=" 元"
        separator=","
        transition="easeOutCubic"
        :main-style="{ fontSize: '36px', fontWeight: 600 }"
      />
    </div>
  </el-card>
</template>
