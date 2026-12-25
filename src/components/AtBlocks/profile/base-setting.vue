<script setup lang="ts">
import type { Recordable } from '@/core/typings';

import type { AtFormSchema } from '@/components/AtForm';

import { computed, reactive } from 'vue';

import { $t } from '@/core/locales';

import { useAtForm } from '@/components/AtForm';
import { AtButton } from '@/components/AtUI';

interface Props {
  formSchema?: AtFormSchema[];
}

const props = withDefaults(defineProps<Props>(), {
  formSchema: () => [],
});

const emit = defineEmits<{
  submit: [Recordable<any>];
}>();

const [Form, formApi] = useAtForm(
  reactive({
    commonConfig: {
      // 所有表单项
      componentProps: {
        class: 'w-full',
      },
    },
    layout: 'horizontal',
    schema: computed(() => props.formSchema),
    showDefaultActions: false,
  }),
);

async function handleSubmit() {
  const { valid } = await formApi.validate();
  const values = await formApi.getValues();
  if (valid) {
    emit('submit', values);
  }
}

defineExpose({
  getFormApi: () => formApi,
});
</script>
<template>
  <div @keydown.enter.prevent="handleSubmit">
    <Form />
    <AtButton type="submit" class="mt-4" @click="handleSubmit">
      {{ $t('profile.updateBasicProfile') }}
    </AtButton>
  </div>
</template>
