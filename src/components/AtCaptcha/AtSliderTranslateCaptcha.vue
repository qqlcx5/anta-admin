<script setup lang="ts">
import { onMounted, ref, watch } from "vue";
import { RotateCw } from "@/components/ReIcon";
import AtSliderCaptcha from "./AtSliderCaptcha.vue";

defineOptions({
  name: "AtSliderTranslateCaptcha"
});

const props = withDefaults(
  defineProps<{
    src: string;
    width?: number;
    height?: number;
    pieceSize?: number;
    tolerance?: number;
  }>(),
  {
    width: 320,
    height: 170,
    pieceSize: 42,
    tolerance: 6
  }
);

const emit = defineEmits<{
  success: [];
}>();

const bgCanvas = ref<HTMLCanvasElement>();
const pieceCanvas = ref<HTMLCanvasElement>();
const sliderRef = ref<InstanceType<typeof AtSliderCaptcha>>();
const targetX = ref(160);
const targetY = ref(60);
const pieceX = ref(0);
const tip = ref("拖动滑块完成拼图对齐");

function drawPiecePath(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.beginPath();
  ctx.rect(x, y, s, s);
  ctx.closePath();
}

function renderPuzzle() {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => {
    targetX.value = Math.floor(
      props.width * 0.4 + Math.random() * (props.width * 0.42 - props.pieceSize)
    );
    targetY.value = Math.floor(24 + Math.random() * (props.height - props.pieceSize - 48));

    const bCtx = bgCanvas.value?.getContext("2d");
    const pCtx = pieceCanvas.value?.getContext("2d");
    if (!bCtx || !pCtx) return;

    bCtx.clearRect(0, 0, props.width, props.height);
    bCtx.drawImage(img, 0, 0, props.width, props.height);
    drawPiecePath(bCtx, targetX.value, targetY.value, props.pieceSize);
    bCtx.fillStyle = "rgba(0,0,0,0.45)";
    bCtx.fill();
    bCtx.strokeStyle = "rgba(255,255,255,0.85)";
    bCtx.lineWidth = 1.5;
    bCtx.stroke();

    pCtx.clearRect(0, 0, props.pieceSize, props.height);
    pCtx.save();
    drawPiecePath(pCtx, 0, targetY.value, props.pieceSize);
    pCtx.clip();
    pCtx.drawImage(img, -targetX.value, 0, props.width, props.height);
    pCtx.restore();
    pCtx.strokeStyle = "rgba(255,255,255,0.9)";
    pCtx.lineWidth = 2;
    pCtx.strokeRect(0, targetY.value, props.pieceSize, props.pieceSize);
  };
  img.src = props.src;
}

function onMove({ moveDistance, maxDistance }: { moveDistance: number; maxDistance: number }) {
  if (!maxDistance) return;
  pieceX.value = (moveDistance / maxDistance) * (props.width - props.pieceSize);
}

function onEnd() {
  if (Math.abs(pieceX.value - targetX.value) <= props.tolerance) {
    tip.value = "拼图验证通过";
    sliderRef.value?.setPassed(true);
    emit("success");
  } else {
    tip.value = "位置未对齐，请重试";
    setTimeout(reset, 500);
  }
}

function reset() {
  pieceX.value = 0;
  tip.value = "拖动滑块完成拼图对齐";
  sliderRef.value?.reset();
  renderPuzzle();
}

onMounted(renderPuzzle);
watch(() => props.src, renderPuzzle);
defineExpose({ reset });
</script>

<template>
  <div class="flex flex-col gap-3" :style="{ width: `${width}px`, maxWidth: '100%' }">
    <div class="relative overflow-hidden rounded-md border border-(--el-border-color-light)">
      <canvas ref="bgCanvas" :width="width" :height="height" class="block w-full" />
      <canvas
        ref="pieceCanvas"
        :width="pieceSize"
        :height="height"
        class="pointer-events-none absolute top-0 left-0 h-full"
        :style="{ transform: `translateX(${pieceX}px)` }"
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
      success-text="拼图验证通过"
      @move="onMove"
      @end="onEnd"
    />
  </div>
</template>
