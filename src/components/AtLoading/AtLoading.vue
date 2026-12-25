<script setup lang="ts">
defineOptions({
  name: "AtLoading"
});

withDefaults(
  defineProps<{
    spinning?: boolean;
    text?: string;
    variant?: "dots" | "cube";
  }>(),
  {
    spinning: false,
    text: "",
    variant: "dots"
  }
);
</script>

<template>
  <div
    :class="[
      'flex-c absolute inset-0 z-100 flex-col bg-bg_color/75 backdrop-blur-[1px] transition-opacity duration-200',
      spinning ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
    ]"
  >
    <div v-if="variant === 'cube'" class="at-cube-loader relative size-10" />
    <span v-else class="at-dot-loader relative inline-block size-8">
      <i v-for="i in 4" :key="i" class="absolute block size-3.5 rounded-full bg-primary opacity-30" />
    </span>
    <span v-if="text" class="mt-3 text-xs font-medium text-primary">{{ text }}</span>
  </div>
</template>

<style scoped>
.at-dot-loader {
  transform: rotate(45deg);
  animation: at-dot-rotate 1.2s infinite linear;
}

.at-dot-loader i {
  animation: at-dot-fade 1s infinite linear alternate;
}

.at-dot-loader i:nth-child(1) { top: 0; left: 0; }
.at-dot-loader i:nth-child(2) { top: 0; right: 0; animation-delay: 0.4s; }
.at-dot-loader i:nth-child(3) { right: 0; bottom: 0; animation-delay: 0.8s; }
.at-dot-loader i:nth-child(4) { bottom: 0; left: 0; animation-delay: 1.2s; }

@keyframes at-dot-rotate {
  to { transform: rotate(405deg); }
}

@keyframes at-dot-fade {
  to { opacity: 1; }
}

.at-cube-loader::before {
  position: absolute;
  top: 48px;
  left: 0;
  width: 40px;
  height: 5px;
  content: "";
  background: color-mix(in srgb, var(--el-color-primary) 40%, transparent);
  border-radius: 50%;
  animation: at-cube-shadow 0.5s linear infinite;
}

.at-cube-loader::after {
  position: absolute;
  inset: 0;
  content: "";
  background: var(--el-color-primary);
  border-radius: 4px;
  animation: at-cube-jump 0.5s linear infinite;
}

@keyframes at-cube-jump {
  15% { border-bottom-right-radius: 3px; }
  25% { transform: translateY(8px) rotate(22.5deg); }
  50% { border-bottom-right-radius: 32px; transform: translateY(16px) scale(1, 0.9) rotate(45deg); }
  75% { transform: translateY(8px) rotate(67.5deg); }
  100% { transform: translateY(0) rotate(90deg); }
}

@keyframes at-cube-shadow {
  0%, 100% { transform: scale(1, 1); }
  50% { transform: scale(1.2, 1); }
}
</style>
