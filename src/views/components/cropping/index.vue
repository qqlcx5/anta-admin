<script setup lang="ts">
import avatar from "./avatar.png";
import { ref } from "vue";
import { AtCropper } from "@/components/AtCropper";
import { formatBytes } from "@/utils";

defineOptions({
  name: "Cropping"
});

const refCropper = ref<InstanceType<typeof AtCropper>>();
const cropperImg = ref<string>("");
const cropSize = ref<number>(0);

async function handleCrop() {
  const base64 = (await refCropper.value?.getCropImage(
    "image/png",
    0.92,
    "base64"
  )) as string | undefined;
  const blob = (await refCropper.value?.getCropImage(
    "image/png",
    0.92,
    "blob"
  )) as Blob | undefined;
  if (base64) cropperImg.value = base64;
  if (blob) cropSize.value = blob.size;
}
</script>

<template>
  <el-card shadow="never">
    <template #header>
      <div class="card-header">
        <span class="font-medium">图片裁剪（AtCropper，零外部依赖 Canvas 裁剪）</span>
      </div>
      <el-link
        class="mt-2"
        href="https://github.com/qqlcx5/anta-admin/blob/master/src/views/components/cropping"
        target="_blank"
      >
        代码位置 src/views/components/cropping
      </el-link>
    </template>
    <div class="flex flex-wrap items-start gap-8">
      <div class="flex flex-col gap-4">
        <AtCropper
          ref="refCropper"
          :img="avatar"
          aspect-ratio="1:1"
          :width="420"
          :height="320"
        />
        <div>
          <el-button type="primary" @click="handleCrop">裁剪并预览</el-button>
        </div>
      </div>
      <div v-if="cropperImg" class="flex flex-col items-center gap-2">
        <el-image
          :src="cropperImg"
          :preview-src-list="[cropperImg]"
          fit="contain"
          class="size-48 rounded-md border border-border"
        />
        <p class="text-sm text-muted-foreground">
          文件大小：{{ formatBytes(cropSize) }}（{{ cropSize }} 字节）
        </p>
      </div>
    </div>
  </el-card>
</template>
