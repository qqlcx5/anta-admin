<script setup lang="ts">
import type { CustomRenderType } from '../types';

import { useForwardExpose } from '@/core/composables';
import {
  FormLabel,
  AtHelpTooltip,
  AtRenderContent,
} from '@/components/AtUI';
import { cn } from '@/core/shared/utils';

interface Props {
  class?: string;
  colon?: boolean;
  help?: CustomRenderType;
  label?: CustomRenderType;
  required?: boolean;
}

const props = defineProps<Props>();

const { forwardRef } = useForwardExpose();
</script>

<template>
  <FormLabel :ref="forwardRef" :class="cn('flex items-center', props.class)">
    <span v-if="required" class="mr-0.5 text-destructive">*</span>
    <slot></slot>
    <AtHelpTooltip v-if="help" trigger-class="size-3.5 ml-1">
      <AtRenderContent :content="help" />
    </AtHelpTooltip>
    <slot name="extra"></slot>
    <span v-if="colon && label" class="ml-0.5">:</span>
  </FormLabel>
</template>
