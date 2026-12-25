<script setup lang="ts">
import { reactive, ref } from "vue";
import type { FormInstance, FormRules } from "element-plus";
import { ReImageVerify } from "@/components/ReImageVerify";
import { useRenderIcon } from "@/components/ReIcon";

defineOptions({
  name: "AntaLoginPageTemplate"
});

const formRef = ref<FormInstance>();
const loading = ref(false);
const imgCode = ref("");

const form = reactive({
  username: "",
  password: "",
  verifyCode: ""
});

const rules: FormRules = {
  username: [{ required: true, message: "请输入账号", trigger: "blur" }],
  password: [{ required: true, message: "请输入密码", trigger: "blur" }],
  verifyCode: [{ required: true, message: "请输入验证码", trigger: "blur" }]
};

async function handleSubmit() {
  if (!formRef.value) return;
  const ok = await formRef.value.validate().then(
    () => true,
    () => false
  );
  if (!ok) return;
  loading.value = true;
  try {
    // 替换为实际登录流程
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <main class="flex-c min-h-screen bg-(--el-bg-color-page) p-4">
    <section
      aria-labelledby="login-heading"
      class="bg-bg_color w-full max-w-md rounded-xl border border-(--anta-border-color) p-8 shadow-sm"
    >
      <header class="mb-6 text-center">
        <AtIcon
          icon="ri:shield-star-line"
          :size="32"
          class="text-primary mx-auto mb-2"
        />
        <h1
          id="login-heading"
          class="text-text_color_primary text-xl font-semibold"
        >
          Anta Admin
        </h1>
        <p class="text-text_color_regular mt-1 text-sm">
          请登录以继续访问工作台
        </p>
      </header>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        size="large"
        @submit.prevent="handleSubmit"
      >
        <el-form-item prop="username">
          <el-input
            v-model="form.username"
            placeholder="账号"
            :prefix-icon="useRenderIcon('ri:user-3-line')"
            clearable
          />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="form.password"
            type="password"
            show-password
            placeholder="密码"
            :prefix-icon="useRenderIcon('ri:lock-password-line')"
          />
        </el-form-item>
        <el-form-item prop="verifyCode">
          <div class="flex w-full items-center gap-2">
            <el-input
              v-model="form.verifyCode"
              placeholder="验证码"
              clearable
            />
            <ReImageVerify
              v-model:code="imgCode"
              class="shrink-0 rounded border border-(--anta-border-color)"
            />
          </div>
        </el-form-item>
        <el-button
          type="primary"
          native-type="submit"
          class="w-full"
          :loading="loading"
        >
          登录
        </el-button>
      </el-form>
    </section>
  </main>
</template>
