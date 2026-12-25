<script setup lang="ts">
import { computed, ref } from "vue";
import { Eye, EyeOff } from "@/components/ReIcon";

defineOptions({
  name: "AtInputPassword",
  inheritAttrs: false
});

const props = withDefaults(
  defineProps<{
    passwordStrength?: boolean;
    placeholder?: string;
    disabled?: boolean;
  }>(),
  {
    passwordStrength: false,
    placeholder: "请输入密码",
    disabled: false
  }
);

const modelValue = defineModel<string>({ default: "" });
const visible = ref(false);

const strengthColors = [
  "",
  "#e74242",
  "#ed6f6f",
  "#efbd47",
  "#55d18780",
  "#55d187"
];

const strengthLabels = ["", "极弱", "较弱", "一般", "较强", "很强"];

const strength = computed(() => {
  const pwd = modelValue.value ?? "";
  let s = 0;
  if (pwd.length >= 8) s++;
  if (/[a-z]/.test(pwd)) s++;
  if (/[A-Z]/.test(pwd)) s++;
  if (/\d/.test(pwd)) s++;
  if (/[^\da-z]/i.test(pwd)) s++;
  return s;
});
</script>

<template>
  <div class="w-full">
    <div class="relative flex items-center">
      <input
        v-bind="$attrs"
        v-model="modelValue"
        :type="visible ? 'text' : 'password'"
        :placeholder="placeholder"
        :disabled="disabled"
        class="h-8 w-full rounded-md border border-(--el-border-color) bg-bg_color pr-9 pl-3 text-sm text-text_color_primary transition-colors outline-none placeholder:text-(--el-text-color-placeholder) focus:border-primary disabled:cursor-not-allowed disabled:opacity-60"
      />
      <button
        type="button"
        class="flex-c absolute right-2 text-text_color_regular hover:text-text_color_primary"
        @click="visible = !visible"
      >
        <Eye v-if="visible" class="size-4" />
        <EyeOff v-else class="size-4" />
      </button>
    </div>

    <div v-if="props.passwordStrength" class="mt-2 space-y-1">
      <div class="flex items-center gap-1">
        <div
          v-for="idx in 5"
          :key="idx"
          class="relative h-1.5 flex-1 overflow-hidden rounded-sm bg-(--el-fill-color)"
        >
          <span
            class="absolute inset-y-0 left-0 rounded-sm transition-all duration-300"
            :style="{
              width: strength >= idx ? '100%' : '0%',
              backgroundColor: strengthColors[strength]
            }"
          />
        </div>
      </div>
      <div v-if="modelValue" class="text-xs text-(--el-text-color-secondary)">
        密码强度：{{ strengthLabels[strength] }}
      </div>
    </div>
  </div>
</template>
