<script setup lang="ts">
import { computed, ref } from "vue";
import { RotateCw } from "@/components/ReIcon";
import AtSliderCaptcha from "./AtSliderCaptcha.vue";

defineOptions({
  name: "AtSliderRotateCaptcha"
});

const props = withDefaults(
  defineProps<{
    src: string;
    imageSize?: number;
    minDegree?: number;
    maxDegree?: number;
    diffDegree?: number;
  }>(),
  {
    imageSize: 180,
    minDegree: 90,
    maxDegree: 270,
    diffDegree: 15
  }
);

const emit = defineEmits<{
  success: [];
}>();

const sliderRef = ref<InstanceType<typeof AtSliderCaptcha>>();
const targetDegree = ref(randomDegree());
const currentRotate = ref(0);
const passed = ref(false);
const tip = ref("拖动滑块将图片旋转至正位");

function randomDegree() {
  return Math.floor(
    props.minDegree + Math.random() * (props.maxDegree - props.minDegree)
  );
}

const imgStyle = computed(() => ({
  width: `${props.imageSize}px`,
  height: `${props.imageSize}px`,
  transform: `rotateZ(${currentRotate.value - targetDegree.value}deg)`
}));

function onMove({ moveDistance, maxDistance }: { moveDistance: number; maxDistance: number }) {
  if (!maxDistance) return;
  currentRotate.value = (moveDistance / maxDistance) * 360;
}

function onEnd() {
  const diff = Math.abs(currentRotate.value - targetDegree.value);
  if (diff <= props.diffDegree || Math.abs(diff - 360) <= props.diffDegree) {
    passed.value = true;
    tip.value = "验证通过";
    sliderRef.value?.setPassed(true);
    emit("success");
  } else {
    tip.value = "角度未对齐，请重试";
    setTimeout(reset, 500);
  }
}

function reset() {
  passed.value = false;
  currentRotate.value = 0;
  targetDegree.value = randomDegree();
  tip.value = "拖动滑块将图片旋转至正位";
  sliderRef.value?.reset();
}

defineExpose({ reset });
</script>

<template>
  <div class="flex flex-col items-center gap-3">
    <div
      class="relative overflow-hidden rounded-full border border-(--el-border-color-light) shadow-sm"
      :style="{ width: `${imageSize}px`, height: `${imageSize}px` }"
    >
      <img
        :src="src"
        alt="旋转验证"
        class="h-full w-full object-cover transition-transform duration-75"
        :style="imgStyle"
      />
      <button
        type="button"
        title="刷新"
        class="flex-c absolute top-2 right-2 size-7 rounded-full bg-black/45 text-white hover:bg-black/65"
        @click="reset"
      >
        <RotateCw class="size-3.5" />
      </button>
    </div>
    <AtSliderCaptcha
      ref="sliderRef"
      is-slot
      :text="tip"
      success-text="验证通过"
      @move="onMove"
      @end="onEnd"
    />
  </div>
</template>
