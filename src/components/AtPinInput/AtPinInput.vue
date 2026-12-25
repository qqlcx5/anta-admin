<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from "vue";
import { PinInputInput, PinInputRoot } from "reka-ui";

defineOptions({
  name: "AtPinInput"
});

const props = withDefaults(
  defineProps<{
    codeLength?: number;
    disabled?: boolean;
    showSendButton?: boolean;
    maxTime?: number;
    createText?: (countdown: number) => string;
    handleSendCode?: () => Promise<void>;
  }>(),
  {
    codeLength: 6,
    disabled: false,
    showSendButton: true,
    maxTime: 60,
    createText: (countdown: number) =>
      countdown > 0 ? `${countdown}s 后重试` : "发送验证码",
    handleSendCode: async () => {}
  }
);

const emit = defineEmits<{
  complete: [code: string];
}>();

const modelValue = defineModel<string>({ default: "" });
const arrValue = ref<string[]>([]);
const countdown = ref(0);
const sending = ref(false);
let timer: ReturnType<typeof setTimeout> | undefined;

watch(
  modelValue,
  val => {
    arrValue.value = val ? val.split("") : [];
  },
  { immediate: true }
);

function onUpdate(val: string[]) {
  arrValue.value = val;
  modelValue.value = val.join("");
}

function tick() {
  if (countdown.value <= 0) return;
  timer = setTimeout(() => {
    countdown.value -= 1;
    tick();
  }, 1000);
}

async function onSend() {
  if (countdown.value > 0 || sending.value) return;
  sending.value = true;
  try {
    await props.handleSendCode();
    countdown.value = props.maxTime;
    tick();
  } finally {
    sending.value = false;
  }
}

const btnLabel = computed(() => props.createText(countdown.value));

onBeforeUnmount(() => clearTimeout(timer));
</script>

<template>
  <div class="flex flex-wrap items-center gap-2">
    <PinInputRoot
      :model-value="arrValue"
      :disabled="disabled"
      placeholder="○"
      otp
      class="flex items-center"
      @update:model-value="onUpdate"
      @complete="val => emit('complete', val.join(''))"
    >
      <PinInputInput
        v-for="idx in codeLength"
        :key="idx"
        :index="idx - 1"
        class="flex-c -ml-px size-9 border border-(--el-border-color) bg-bg_color text-center text-sm font-medium text-text_color_primary outline-none first:ml-0 first:rounded-l-md last:rounded-r-md focus:z-10 focus:border-primary"
      />
    </PinInputRoot>

    <el-button
      v-if="showSendButton"
      :disabled="disabled || countdown > 0"
      :loading="sending"
      @click="onSend"
    >
      {{ btnLabel }}
    </el-button>
  </div>
</template>
