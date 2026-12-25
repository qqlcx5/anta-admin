import type { Component } from 'vue';

import type {
  BaseFormComponentType,
  FormCommonConfig,
  AtFormAdapterOptions,
} from './types';

import { h } from 'vue';

import {
  AtButton,
  AtCheckbox,
  Input as AtInput,
  AtInputPassword,
  AtPinInput,
  AtSelect,
} from '@/components/AtUI';
import { globalShareState } from '@/core/shared/global-state';

import AtFormFieldArray from './components/form-field-array.vue';
import { warnDeprecatedOnce } from './deprecation';
import { registerFormRules } from './rule-registry';

const DEFAULT_MODEL_PROP_NAME = 'modelValue';

export const DEFAULT_FORM_COMMON_CONFIG: FormCommonConfig = {};

const BUILT_IN_COMPONENT_MAP: Record<BaseFormComponentType, Component> = {
  DefaultButton: h(AtButton, { size: 'sm', variant: 'outline' }),
  PrimaryButton: h(AtButton, { size: 'sm', variant: 'default' }),
  AtCheckbox,
  AtFormFieldArray,
  AtInput,
  AtInputPassword,
  AtPinInput,
  AtSelect,
};

const BUILT_IN_COMPONENT_BIND_EVENT_MAP: Partial<
  Record<BaseFormComponentType, string>
> = {};

export const COMPONENT_MAP: Record<BaseFormComponentType, Component> = {
  ...BUILT_IN_COMPONENT_MAP,
};

export const COMPONENT_BIND_EVENT_MAP: Partial<
  Record<BaseFormComponentType, string>
> = {
  ...BUILT_IN_COMPONENT_BIND_EVENT_MAP,
};

function replaceRecord<T extends object>(target: T, source: T) {
  for (const key of Object.keys(target)) {
    Reflect.deleteProperty(target, key);
  }
  Object.assign(target, source);
}

export function setupAtForm<
  T extends BaseFormComponentType = BaseFormComponentType,
>(options: AtFormAdapterOptions<T>) {
  const { config, defineRules, rules } = options;

  const { changeEventFallback = false, emptyStateValue } = (config ||
    {}) as FormCommonConfig;

  Object.assign(DEFAULT_FORM_COMMON_CONFIG, {
    changeEventFallback,
    emptyStateValue,
  });

  if (defineRules) {
    warnDeprecatedOnce(
      'setup-anta-form-define-rules',
      '[At Form] `setupAtForm({ defineRules })` is deprecated. Use `setupAtForm({ rules })` instead.',
    );
    registerFormRules(defineRules);
  }
  if (rules) {
    registerFormRules(rules);
  }

  const baseModelPropName =
    config?.baseModelPropName ?? DEFAULT_MODEL_PROP_NAME;
  const modelPropNameMap = config?.modelPropNameMap as
    | Record<BaseFormComponentType, string>
    | undefined;

  const components = globalShareState.getComponents();
  const nextComponentMap = {
    ...BUILT_IN_COMPONENT_MAP,
    ...components,
  } as Record<BaseFormComponentType, Component>;
  const nextBindEventMap = {
    ...BUILT_IN_COMPONENT_BIND_EVENT_MAP,
  } as Partial<Record<BaseFormComponentType, string>>;

  for (const component of Object.keys(components)) {
    const key = component;

    if (baseModelPropName !== DEFAULT_MODEL_PROP_NAME) {
      nextBindEventMap[key] = baseModelPropName;
    }

    // 覆盖特殊组件的modelPropName
    if (modelPropNameMap && modelPropNameMap[key]) {
      nextBindEventMap[key] = modelPropNameMap[key];
    }
  }

  replaceRecord(COMPONENT_MAP, nextComponentMap);
  replaceRecord(COMPONENT_BIND_EVENT_MAP, nextBindEventMap);
}
