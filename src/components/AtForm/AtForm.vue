<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch, type Component } from "vue";
import type { FormInstance, FormItemRule } from "element-plus";

defineOptions({
  name: "AtForm"
});

export interface AtFormOption {
  label: string;
  value: any;
  disabled?: boolean;
  children?: AtFormOption[];
  [key: string]: any;
}

export type AtFormFieldType =
  | "input"
  | "textarea"
  | "password"
  | "number"
  | "select"
  | "radio"
  | "checkbox"
  | "switch"
  | "date"
  | "time"
  | "tree-select"
  | "slot";

export interface AtFormField {
  /** 字段名 */
  field: string;
  /** 标签文案 */
  label: string;
  /** 内置组件类型或自定义 Vue 组件 */
  component?: AtFormFieldType | Component;
  /** 静态选项 */
  options?: AtFormOption[];
  /** 异步加载选项 */
  api?: () => Promise<AtFormOption[]>;
  /** 校验规则 */
  rules?: FormItemRule | FormItemRule[];
  /** 占位文案 */
  placeholder?: string;
  /** 栅格列宽（1-24，默认 12） */
  span?: number;
  /** 透传给底层表单控件的属性 */
  props?: Record<string, any>;
  /** 动态控制显示 */
  show?: (model: Record<string, any>) => boolean;
  /** 插槽名（component 为 slot 时使用） */
  slot?: string;
}

const props = withDefaults(
  defineProps<{
    schema: AtFormField[];
    labelWidth?: string | number;
    inline?: boolean;
    gutter?: number;
    showActions?: boolean;
    submitText?: string;
    resetText?: string;
    collapsible?: boolean;
    defaultCollapsedCount?: number;
    disabled?: boolean;
  }>(),
  {
    labelWidth: "100px",
    inline: false,
    gutter: 16,
    showActions: true,
    submitText: "提交",
    resetText: "重置",
    collapsible: false,
    defaultCollapsedCount: 3,
    disabled: false
  }
);

const emit = defineEmits<{
  submit: [values: Record<string, any>];
  reset: [];
}>();

const model = defineModel<Record<string, any>>({
  default: () => ({})
});

const formRef = ref<FormInstance>();
const collapsed = ref(props.collapsible);
const asyncOptions = reactive<Record<string, AtFormOption[]>>({});

const visibleFields = computed(() => {
  const list = props.schema.filter(f => (f.show ? f.show(model.value) : true));
  if (props.collapsible && collapsed.value) {
    return list.slice(0, props.defaultCollapsedCount);
  }
  return list;
});

async function loadAsyncOptions() {
  await Promise.all(
    props.schema
      .filter(f => typeof f.api === "function")
      .map(async f => {
        asyncOptions[f.field] = await f.api!();
      })
  );
}

function getOptions(field: AtFormField): AtFormOption[] {
  return asyncOptions[field.field] ?? field.options ?? [];
}

async function handleSubmit() {
  if (!formRef.value) return;
  await formRef.value.validate(valid => {
    if (valid) emit("submit", { ...model.value });
  });
}

function handleReset() {
  formRef.value?.resetFields();
  emit("reset");
}

onMounted(loadAsyncOptions);
watch(
  () => props.schema,
  () => {
    void loadAsyncOptions();
  }
);

defineExpose({
  validate: () => formRef.value?.validate(),
  resetFields: () => formRef.value?.resetFields(),
  clearValidate: () => formRef.value?.clearValidate(),
  getValues: () => ({ ...model.value }),
  setValues: (vals: Record<string, any>) => {
    Object.assign(model.value, vals);
  },
  getRef: () => formRef.value
});
</script>

<template>
  <el-form
    ref="formRef"
    :model="model"
    :label-width="labelWidth"
    :inline="inline"
    :disabled="disabled"
    @submit.prevent="handleSubmit"
  >
    <el-row :gutter="gutter">
      <el-col
        v-for="item in visibleFields"
        :key="item.field"
        :xs="24"
        :span="item.span ?? (inline ? undefined : 12)"
      >
        <el-form-item :label="item.label" :prop="item.field" :rules="item.rules">
          <slot
            v-if="item.component === 'slot'"
            :name="item.slot || item.field"
            :model="model"
            :field="item"
          />
          <el-input
            v-else-if="!item.component || item.component === 'input'"
            v-model="model[item.field]"
            :placeholder="item.placeholder || `请输入${item.label}`"
            clearable
            v-bind="item.props"
          />
          <el-input
            v-else-if="item.component === 'textarea'"
            v-model="model[item.field]"
            type="textarea"
            :placeholder="item.placeholder || `请输入${item.label}`"
            v-bind="item.props"
          />
          <el-input
            v-else-if="item.component === 'password'"
            v-model="model[item.field]"
            type="password"
            show-password
            :placeholder="item.placeholder || `请输入${item.label}`"
            v-bind="item.props"
          />
          <el-input-number
            v-else-if="item.component === 'number'"
            v-model="model[item.field]"
            class="w-full!"
            v-bind="item.props"
          />
          <el-select
            v-else-if="item.component === 'select'"
            v-model="model[item.field]"
            class="w-full!"
            clearable
            :placeholder="item.placeholder || `请选择${item.label}`"
            v-bind="item.props"
          >
            <el-option
              v-for="opt in getOptions(item)"
              :key="String(opt.value)"
              :label="opt.label"
              :value="opt.value"
              :disabled="opt.disabled"
            />
          </el-select>
          <el-tree-select
            v-else-if="item.component === 'tree-select'"
            v-model="model[item.field]"
            :data="getOptions(item)"
            class="w-full!"
            clearable
            :placeholder="item.placeholder || `请选择${item.label}`"
            v-bind="item.props"
          />
          <el-radio-group
            v-else-if="item.component === 'radio'"
            v-model="model[item.field]"
            v-bind="item.props"
          >
            <el-radio
              v-for="opt in getOptions(item)"
              :key="String(opt.value)"
              :value="opt.value"
              :disabled="opt.disabled"
            >
              {{ opt.label }}
            </el-radio>
          </el-radio-group>
          <el-checkbox-group
            v-else-if="item.component === 'checkbox'"
            v-model="model[item.field]"
            v-bind="item.props"
          >
            <el-checkbox
              v-for="opt in getOptions(item)"
              :key="String(opt.value)"
              :value="opt.value"
              :disabled="opt.disabled"
            >
              {{ opt.label }}
            </el-checkbox>
          </el-checkbox-group>
          <el-switch
            v-else-if="item.component === 'switch'"
            v-model="model[item.field]"
            v-bind="item.props"
          />
          <el-date-picker
            v-else-if="item.component === 'date'"
            v-model="model[item.field]"
            class="w-full!"
            :placeholder="item.placeholder || `请选择${item.label}`"
            v-bind="item.props"
          />
          <el-time-picker
            v-else-if="item.component === 'time'"
            v-model="model[item.field]"
            class="w-full!"
            :placeholder="item.placeholder || `请选择${item.label}`"
            v-bind="item.props"
          />
          <component
            :is="item.component"
            v-else
            v-model="model[item.field]"
            class="w-full!"
            v-bind="item.props"
          />
        </el-form-item>
      </el-col>
      <el-col
        v-if="showActions"
        :span="inline ? undefined : 24"
        class="flex items-center justify-end gap-2"
      >
        <slot name="actions" :submit="handleSubmit" :reset="handleReset">
          <el-button @click="handleReset">{{ resetText }}</el-button>
          <el-button type="primary" native-type="submit">{{ submitText }}</el-button>
          <el-button
            v-if="collapsible && schema.length > defaultCollapsedCount"
            link
            type="primary"
            @click="collapsed = !collapsed"
          >
            {{ collapsed ? "展开" : "收起" }}
          </el-button>
        </slot>
      </el-col>
    </el-row>
  </el-form>
</template>
