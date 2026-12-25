<script setup lang="ts">
import { ref } from "vue";
import { message } from "@/utils/message";
import {
  About,
  AnalysisChartCard,
  AnalysisChartsTabs,
  AnalysisOverview,
  AuthenticationCodeLogin,
  AuthenticationForgetPassword,
  AuthenticationLogin,
  AuthenticationQrCodeLogin,
  AuthenticationRegister,
  Fallback,
  ProfileBaseSetting,
  ProfileNotificationSetting,
  ProfilePasswordSetting,
  ProfileSecuritySetting,
  WorkbenchHeader,
  WorkbenchProject,
  WorkbenchQuickNav,
  WorkbenchTodo,
  WorkbenchTrends,
  type AnalysisOverviewItem,
  type WorkbenchProjectItem,
  type WorkbenchQuickNavItem,
  type WorkbenchTodoItem,
  type WorkbenchTrendItem
} from "@/components/AtBlocks";
import {
  AtSegmented,
  Card,
  CardContent,
  CardHeader,
  CardTitle
} from "@/components/AtUI";
import { Bell, BookOpenText, Palette, Settings } from "@/core/icons";

defineOptions({
  name: "AtShowcaseBlocks"
});

const activeGroup = ref("dashboard");
const authTab = ref("login");
const fallbackStatus = ref<"403" | "404" | "500" | "offline" | "coming-soon">(
  "404"
);

const overviewItems: AnalysisOverviewItem[] = [
  { icon: BookOpenText, title: "用户量", totalTitle: "总用户量", totalValue: 120000, value: 2480 },
  { icon: Bell, title: "访问量", totalTitle: "总访问量", totalValue: 500000, value: 19200 },
  { icon: Palette, title: "组件数", totalTitle: "总组件数", totalValue: 42, value: 24 },
  { icon: Settings, title: "平均分", totalTitle: "审计均分", totalValue: 100, value: 82 }
];

const projectItems: WorkbenchProjectItem[] = [
  {
    color: "#3b82f6",
    content: "Reka UI 原语与 Tailwind v4 语义组件",
    date: "2026-12-26",
    group: "基础库",
    icon: "ep:grid",
    title: "AtUI"
  },
  {
    color: "#6366f1",
    content: "TanStack Form + Zod + Element Plus 适配器",
    date: "2026-12-26",
    group: "表单引擎",
    icon: "ep:document",
    title: "AtForm"
  },
  {
    color: "#14b8a6",
    content: "vxe-table 4.24+ 增强表格引擎",
    date: "2026-12-26",
    group: "数据展示",
    icon: "ep:data-analysis",
    title: "AtVxeGrid"
  }
];

const quickNavItems: WorkbenchQuickNavItem[] = [
  { color: "#3b82f6", icon: "ep:home-filled", title: "首页", url: "/" },
  { color: "#6366f1", icon: "ep:grid", title: "AtUI", url: "/at-showcase/ui" },
  { color: "#f59e0b", icon: "ep:edit", title: "表单弹层", url: "/at-showcase/form-popup" }
];

const todoItems: WorkbenchTodoItem[] = [
  {
    completed: true,
    content: "完成全部组件库迁移与单轨替换",
    date: "2026-12-26",
    title: "整合 At 组件套件"
  },
  {
    completed: false,
    content: "在浏览器中逐页抽检交互与暗色模式",
    date: "2026-12-26",
    title: "视觉回归验收"
  }
];

const trendItems: WorkbenchTrendItem[] = [
  {
    avatar: "",
    content: "完成了 AtUI / AtForm / AtPopup / AtVxeGrid / AtBlocks 集成",
    date: "刚刚",
    title: "Anta Admin"
  },
  {
    avatar: "",
    content: "升级 vxe-table 至 4.24.17 并同步设计系统审计台账",
    date: "10 分钟前",
    title: "工程构建"
  }
];

const profileFormSchema = [
  {
    component: "Input",
    fieldName: "realName",
    label: "昵称"
  },
  {
    component: "Input",
    fieldName: "introduction",
    label: "个人简介"
  }
];

const securityItems = [
  { fieldName: "accountPassword", label: "账户密码", description: "当前密码强度：强", value: true },
  { fieldName: "securityQuestion", label: "密保问题", description: "尚未设置密保问题", value: false }
];

const notifyItems = [
  { fieldName: "systemMessage", label: "系统消息", description: "系统消息将以站内信形式通知", value: true },
  { fieldName: "todoTask", label: "待办任务", description: "待办任务将以站内信形式通知", value: true }
];
</script>

<template>
  <div class="space-y-4 p-2">
    <Card>
      <CardHeader class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle>AtBlocks 开箱即用业务页面块</CardTitle>
        <AtSegmented
          v-model="activeGroup"
          :tabs="[
            { label: '仪表盘', value: 'dashboard' },
            { label: '认证页', value: 'auth' },
            { label: '异常缺省', value: 'fallback' },
            { label: '个人中心', value: 'profile' },
            { label: '关于', value: 'about' }
          ]"
        />
      </CardHeader>
    </Card>

    <!-- Dashboard -->
    <div v-if="activeGroup === 'dashboard'" class="space-y-4">
      <AnalysisOverview :items="overviewItems" />
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <AnalysisChartCard title="AnalysisChartCard 示例">
          <div class="flex h-36 items-center justify-center text-sm text-muted-foreground">
            此处可放入 AtEcharts 图表组件
          </div>
        </AnalysisChartCard>
        <AnalysisChartsTabs
          :tabs="[
            { label: '流量趋势', value: 'trends' },
            { label: '访问量', value: 'visits' }
          ]"
        >
          <template #trends>
            <div class="flex h-36 items-center justify-center text-sm text-muted-foreground">
              流量趋势插槽内容
            </div>
          </template>
          <template #visits>
            <div class="flex h-36 items-center justify-center text-sm text-muted-foreground">
              访问量插槽内容
            </div>
          </template>
        </AnalysisChartsTabs>
      </div>
      <WorkbenchHeader>
        <template #title>早安，Anta 开发者！</template>
        <template #description>当前已整合全部组件库与页面块。</template>
      </WorkbenchHeader>
      <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <WorkbenchProject :items="projectItems" title="项目" />
        <WorkbenchQuickNav :items="quickNavItems" title="快捷导航" />
        <WorkbenchTodo :items="todoItems" title="待办事项" />
        <WorkbenchTrends :items="trendItems" title="最新动态" />
      </div>
    </div>

    <!-- Auth -->
    <Card v-else-if="activeGroup === 'auth'">
      <CardHeader>
        <AtSegmented
          v-model="authTab"
          :tabs="[
            { label: '账号登录', value: 'login' },
            { label: '注册', value: 'register' },
            { label: '短信登录', value: 'code' },
            { label: '忘记密码', value: 'forget' },
            { label: '扫码登录', value: 'qr' }
          ]"
        />
      </CardHeader>
      <CardContent class="mx-auto max-w-md py-6">
        <AuthenticationLogin
          v-if="authTab === 'login'"
          :form-schema="[
            { component: 'Input', fieldName: 'username', label: '账号', componentProps: { placeholder: 'admin' } },
            { component: 'Input', fieldName: 'password', label: '密码', componentProps: { type: 'password', placeholder: '******' } }
          ]"
          @submit="vals => message(`模拟登录：${JSON.stringify(vals)}`)"
        />
        <AuthenticationRegister
          v-else-if="authTab === 'register'"
          :form-schema="[
            { component: 'Input', fieldName: 'username', label: '账号' },
            { component: 'Input', fieldName: 'password', label: '密码', componentProps: { type: 'password' } }
          ]"
          @submit="vals => message(`模拟注册：${JSON.stringify(vals)}`)"
        />
        <AuthenticationCodeLogin
          v-else-if="authTab === 'code'"
          :form-schema="[
            { component: 'Input', fieldName: 'phone', label: '手机号' },
            { component: 'Input', fieldName: 'code', label: '验证码' }
          ]"
          @submit="vals => message(`短信登录：${JSON.stringify(vals)}`)"
        />
        <AuthenticationForgetPassword
          v-else-if="authTab === 'forget'"
          :form-schema="[
            { component: 'Input', fieldName: 'email', label: '邮箱' }
          ]"
          @submit="vals => message(`重置请求：${JSON.stringify(vals)}`)"
        />
        <AuthenticationQrCodeLogin v-else />
      </CardContent>
    </Card>

    <!-- Fallback -->
    <Card v-else-if="activeGroup === 'fallback'">
      <CardHeader>
        <AtSegmented
          v-model="fallbackStatus"
          :tabs="[
            { label: '403', value: '403' },
            { label: '404', value: '404' },
            { label: '500', value: '500' },
            { label: 'offline', value: 'offline' },
            { label: 'coming-soon', value: 'coming-soon' }
          ]"
        />
      </CardHeader>
      <CardContent>
        <Fallback :status="fallbackStatus" home-path="/" />
      </CardContent>
    </Card>

    <!-- Profile -->
    <div v-else-if="activeGroup === 'profile'" class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Card>
        <CardHeader><CardTitle>基础设置</CardTitle></CardHeader>
        <CardContent>
          <ProfileBaseSetting
            :form-schema="profileFormSchema"
            @submit="vals => message(`保存资料：${JSON.stringify(vals)}`)"
          />
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>修改密码</CardTitle></CardHeader>
        <CardContent>
          <ProfilePasswordSetting
            :form-schema="[
              { component: 'Input', fieldName: 'oldPassword', label: '原密码', componentProps: { type: 'password' } },
              { component: 'Input', fieldName: 'newPassword', label: '新密码', componentProps: { type: 'password' } }
            ]"
            @submit="() => message('密码修改提交示例')"
          />
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>安全设置</CardTitle></CardHeader>
        <CardContent>
          <ProfileSecuritySetting :form-schema="securityItems" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader><CardTitle>通知设置</CardTitle></CardHeader>
        <CardContent>
          <ProfileNotificationSetting :form-schema="notifyItems" />
        </CardContent>
      </Card>
    </div>

    <!-- About -->
    <div v-else class="overflow-hidden rounded-md border border-border">
      <About />
    </div>
  </div>
</template>
