import type {
  BaseFormComponentType,
  ExtendedFormApi,
  FormValues,
  AtFormComponent,
  AtFormProps,
} from './types';

import { defineComponent, h, isReactive, onBeforeUnmount, watch } from 'vue';

import { useSelector } from '@/core/shared/store';

import { FormApi } from './form-api';
import AtUseForm from './at-use-form.vue';

type UseAtFormReturn<
  TValues extends FormValues,
  T extends BaseFormComponentType,
  P extends Record<string, any>,
  TSubmitValues extends FormValues = TValues,
> = readonly [
  AtFormComponent<TValues, T, P, TSubmitValues>,
  ExtendedFormApi<TValues, T, P, TSubmitValues>,
];

export function useAtForm<
  T extends BaseFormComponentType = BaseFormComponentType,
  P extends Record<string, any> = Record<string, never>,
>(options: AtFormProps<T, P>): UseAtFormReturn<FormValues, T, P>;

export function useAtForm<
  TValues extends FormValues,
  T extends BaseFormComponentType = BaseFormComponentType,
  P extends Record<string, any> = Record<string, never>,
  TSubmitValues extends FormValues = TValues,
>(
  options: AtFormProps<T, P, TValues, TSubmitValues>,
): UseAtFormReturn<TValues, T, P, TSubmitValues>;

export function useAtForm(
  options: AtFormProps<any, any, any, any>,
): UseAtFormReturn<any, any, any, any> {
  const IS_REACTIVE = isReactive(options);
  const api = new FormApi<any, any, any, any>(options);
  const extendedApi = api as ExtendedFormApi<any, any, any, any>;
  extendedApi.useStore = (selector: any) => {
    return useSelector(api.store, selector);
  };

  const Form = defineComponent(
    (props: AtFormProps, { attrs, slots }) => {
      onBeforeUnmount(() => {
        api.unmount();
      });
      api.setState({ ...props, ...attrs });
      return () =>
        h(AtUseForm, { ...props, ...attrs, formApi: extendedApi }, slots);
    },
    {
      name: 'AtUseForm',
      inheritAttrs: false,
    },
  );
  // Add reactivity support
  if (IS_REACTIVE) {
    watch(
      () => options.schema,
      () => {
        api.setState({ schema: options.schema });
      },
      { immediate: true },
    );
  }

  return [Form, extendedApi] as unknown as UseAtFormReturn<
    any,
    any,
    any,
    any
  >;
}
