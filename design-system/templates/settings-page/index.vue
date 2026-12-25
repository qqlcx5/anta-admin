<script setup lang="ts">
import { reactive, ref } from "vue";
import type { FormInstance } from "element-plus";
import ReSegmented, { type OptionsType } from "@/components/ReSegmented";
import { useRenderIcon } from "@/components/ReIcon";

defineOptions({
  name: "AntaSettingsPageTemplate"
});

const tabs = [
  { key: "profile", label: "基础设置", icon: "ri:user-settings-line" },
  { key: "security", label: "安全策略", icon: "ri:shield-keyhole-line" },
  { key: "notify", label: "消息通知", icon: "ri:notification-3-line" }
];

const activeTab = ref("profile");
const saving = ref(false);
const themeMode = ref(0);
const formRef = ref<FormInstance>();

const themeOptions: OptionsType[] = [
  { label: "跟随系统", value: "system" },
  { label: "浅色", value: "light" },
  { label: "深色", value: "dark" }
];

const form = reactive({
  siteName: "Anta Admin",
  contactEmail: "admin@example.com",
  sessionTimeout: 60,
  emailNotify: true
});

async function handleSave() {
  saving.value = true;
  try {
    // 替换为实际保存请求
  } finally {
    saving.value = false;
  }
}
</script>

<template>
  <div
    class="bg-bg_color grid grid-cols-1 gap-6 rounded-md p-6 md:grid-cols-[220px_1fr]"
  >
    <nav aria-label="设置分组" class="flex flex-col gap-1">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        type="button"
        class="flex items-center gap-2 rounded-md px-3 py-2 text-left text-sm transition-colors"
        :class="
          activeTab === tab.key
            ? 'text-primary bg-(--el-color-primary-light-9) font-medium'
            : 'text-text_color_regular hover:bg-(--el-fill-color-light)'
        "
        @click="activeTab = tab.key"
      >
        <AtIcon :icon="tab.icon" :size="16" inline />
        <span>{{ tab.label }}</span>
      </button>
    </nav>

    <section class="max-w-2xl">
      <h2 class="text-text_color_primary mb-4 text-lg font-medium">
        {{ tabs.find(t => t.key === activeTab)?.label }}
      </h2>

      <el-form ref="formRef" :model="form" label-position="top">
        <template v-if="activeTab === 'profile'">
          <el-form-item label="系统名称">
            <el-input v-model="form.siteName" />
          </el-form-item>
          <el-form-item label="联系邮箱">
            <el-input v-model="form.contactEmail" />
          </el-form-item>
          <el-form-item label="界面外观">
            <ReSegmented v-model="themeMode" :options="themeOptions" />
          </el-form-item>
        </template>

        <template v-else-if="activeTab === 'security'">
          <el-form-item label="会话超时时长（分钟）">
            <el-input-number
              v-model="form.sessionTimeout"
              :min="5"
              :max="1440"
            />
          </el-form-item>
        </template>

        <template v-else>
          <el-form-item label="启用邮件通知">
            <el-switch v-model="form.emailNotify" />
          </el-form-item>
        </template>

        <el-form-item class="mt-6">
          <el-button
            type="primary"
            :loading="saving"
            :icon="useRenderIcon('ep:check')"
            @click="handleSave"
          >
            保存配置
          </el-button>
        </el-form-item>
      </el-form>
    </section>
  </div>
</template>
