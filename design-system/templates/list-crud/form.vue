<script setup lang="ts">
import { reactive, ref } from "vue";
import type { FormInstance, FormRules } from "element-plus";

defineOptions({
  name: "AntaListCrudFormTemplate"
});

interface FormModel {
  name: string;
  code: string;
  status: 0 | 1;
}

const props = defineProps<{
  initialData: FormModel;
}>();

const formRef = ref<FormInstance>();
const formModel = reactive<FormModel>({ ...props.initialData });

const rules: FormRules<FormModel> = {
  name: [{ required: true, message: "请输入名称", trigger: "blur" }],
  code: [{ required: true, message: "请输入编码", trigger: "blur" }]
};

async function validate(): Promise<boolean> {
  if (!formRef.value) return false;
  return await formRef.value.validate().then(
    () => true,
    () => false
  );
}

function getValues(): FormModel {
  return { ...formModel };
}

defineExpose({ validate, getValues });
</script>

<template>
  <el-form ref="formRef" :model="formModel" :rules="rules" label-width="80px">
    <el-form-item label="名称" prop="name">
      <el-input v-model="formModel.name" placeholder="请输入名称" clearable />
    </el-form-item>
    <el-form-item label="编码" prop="code">
      <el-input v-model="formModel.code" placeholder="请输入编码" clearable />
    </el-form-item>
    <el-form-item label="状态" prop="status">
      <el-switch
        v-model="formModel.status"
        :active-value="1"
        :inactive-value="0"
        active-text="启用"
        inactive-text="停用"
      />
    </el-form-item>
  </el-form>
</template>
