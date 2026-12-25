<script setup lang="ts">
import { h, ref } from "vue";
import { message } from "@/utils/message";
import { useAtForm, z } from "@/adapter/form";
import {
  addDrawer,
  addModal,
  alert,
  confirm,
  prompt,
  useAtDrawer,
  useAtModal
} from "@/components/AtPopup";
import {
  AtButton,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/AtUI";

defineOptions({
  name: "AtShowcaseFormPopup"
});

const formResult = ref<Record<string, any> | null>(null);
const lastPopupEvent = ref("尚未触发弹层操作");

async function mockFetchOptions(params?: { keyword?: string }) {
  await new Promise(resolve => setTimeout(resolve, 400));
  const all = [
    { label: "研发部", value: "rd" },
    { label: "产品部", value: "pm" },
    { label: "设计部", value: "design" },
    { label: "运营部", value: "ops" }
  ];
  return params?.keyword
    ? all.filter(item => item.label.includes(params.keyword!))
    : all;
}

async function mockFetchTreeOptions() {
  await new Promise(resolve => setTimeout(resolve, 350));
  return [
    {
      label: "总部",
      value: "hq",
      children: [
        { label: "前端组", value: "fe" },
        { label: "后端组", value: "be" }
      ]
    },
    {
      label: "华东分部",
      value: "east",
      children: [{ label: "平台组", value: "platform" }]
    }
  ];
}

const [Form, formApi] = useAtForm({
  wrapperClass: "grid-cols-1 md:grid-cols-2",
  commonConfig: {
    labelWidth: 150,
    componentProps: {
      class: "w-full"
    }
  },
  handleSubmit(values) {
    formResult.value = values;
    message("表单提交成功", { type: "success" });
  },
  schema: [
    {
      component: "Input",
      fieldName: "username",
      label: "用户名",
      rules: z.string().min(2, "用户名至少 2 个字符"),
      componentProps: { placeholder: "请输入用户名" }
    },
    {
      component: "InputNumber",
      fieldName: "age",
      label: "年龄",
      defaultValue: 26,
      rules: z.number().min(18, "需满 18 岁")
    },
    {
      component: "Select",
      fieldName: "role",
      label: "角色",
      defaultValue: "admin",
      componentProps: {
        options: [
          { label: "管理员", value: "admin" },
          { label: "编辑", value: "editor" },
          { label: "访客", value: "guest" }
        ]
      }
    },
    {
      component: "ApiSelect",
      fieldName: "dept",
      label: "所属部门（ApiSelect）",
      componentProps: {
        api: mockFetchOptions,
        labelField: "label",
        valueField: "value"
      }
    },
    {
      component: "ApiTreeSelect",
      fieldName: "team",
      label: "团队节点（ApiTreeSelect）",
      componentProps: {
        api: mockFetchTreeOptions,
        labelField: "label",
        valueField: "value"
      }
    },
    {
      component: "IconPicker",
      fieldName: "icon",
      label: "图标（IconPicker）",
      defaultValue: "ep:setting"
    },
    {
      component: "RadioGroup",
      fieldName: "gender",
      label: "性别",
      defaultValue: "M",
      componentProps: {
        options: [
          { label: "男", value: "M" },
          { label: "女", value: "F" }
        ]
      }
    },
    {
      component: "Switch",
      fieldName: "enableNotify",
      label: "启用通知（控制联动字段）",
      defaultValue: true
    },
    {
      component: "Input",
      fieldName: "notifyEmail",
      label: "通知邮箱（联动显示）",
      dependencies: {
        triggerFields: ["enableNotify"],
        show: values => Boolean(values.enableNotify)
      },
      componentProps: {
        placeholder: "开启通知时显示"
      }
    },
    {
      component: "DatePicker",
      fieldName: "joinDate",
      label: "入职日期"
    },
    {
      component: "CheckboxGroup",
      fieldName: "skills",
      label: "技术栈",
      defaultValue: ["vue"],
      formItemClass: "md:col-span-2",
      componentProps: {
        options: [
          { label: "Vue 3", value: "vue" },
          { label: "TypeScript", value: "ts" },
          { label: "Tailwind v4", value: "tw" }
        ]
      }
    }
  ]
});

async function handlePresetValues() {
  await formApi.setValues({
    username: "AntaAgent",
    age: 30,
    role: "editor",
    enableNotify: true,
    notifyEmail: "agent@anta.dev",
    skills: ["vue", "ts"]
  });
  message("已填充示例值");
}

// 声明式 useAtModal
const [HookModal, hookModalApi] = useAtModal({
  title: "useAtModal 声明式弹窗",
  draggable: true,
  fullscreenButton: true,
  onConfirm() {
    hookModalApi.setState({ confirmLoading: true });
    setTimeout(() => {
      hookModalApi.setState({ confirmLoading: false });
      lastPopupEvent.value = "useAtModal：点击确认并完成异步关闭";
      hookModalApi.close();
    }, 600);
  },
  onCancel() {
    lastPopupEvent.value = "useAtModal：已取消";
    hookModalApi.close();
  }
});

// 声明式 useAtDrawer
const [HookDrawer, hookDrawerApi] = useAtDrawer({
  title: "useAtDrawer 声明式抽屉",
  placement: "right",
  onConfirm() {
    lastPopupEvent.value = "useAtDrawer：点击确认";
    hookDrawerApi.close();
  }
});

function openImperativeModal() {
  addModal({
    title: "addModal 命令式弹窗（基于 AtModal）",
    width: "480px",
    draggable: true,
    fullscreenIcon: true,
    sureBtnLoading: true,
    contentRenderer: () =>
      h("div", { class: "space-y-2 text-sm" }, [
        h("p", "底层使用统一的 AtModal 渲染，已彻底替代旧版 ReDialog。"),
        h("p", { class: "text-muted-foreground" }, "点击确定会模拟异步 loading 600ms。")
      ]),
    beforeSure(done) {
      setTimeout(() => {
        lastPopupEvent.value = "addModal：异步确认完成";
        done();
      }, 600);
    }
  });
}

function openImperativeDrawer(placement: "left" | "right" | "top" | "bottom") {
  addDrawer({
    title: `addDrawer（${placement}）`,
    placement,
    size: placement === "top" || placement === "bottom" ? "32%" : "420px",
    contentRenderer: () =>
      h("div", { class: "text-sm" }, `方向 ${placement} 的命令式抽屉，底层基于 AtDrawer。`),
    beforeSure(done) {
      lastPopupEvent.value = `addDrawer(${placement})：已确认`;
      done();
    }
  });
}

async function openAlertDemo(icon: "info" | "success" | "warning" | "error") {
  await alert({
    title: `Alert - ${icon}`,
    content: `这是一条 ${icon} 类型的 AtPopup Alert 提示消息。`,
    icon
  });
  lastPopupEvent.value = `alert(${icon})：已关闭`;
}

async function openConfirmDemo() {
  try {
    await confirm("确认执行当前测试操作吗？", "Confirm 确认对话框");
    lastPopupEvent.value = "confirm：用户点击了确认";
    message("已确认", { type: "success" });
  } catch {
    lastPopupEvent.value = "confirm：用户取消了操作";
  }
}

async function openPromptDemo() {
  try {
    const val = await prompt({
      title: "Prompt 输入对话框",
      content: "请输入测试备注：",
      defaultValue: "来自 AtPopup prompt",
      componentProps: { placeholder: "请输入..." }
    });
    lastPopupEvent.value = `prompt：输入内容 = ${JSON.stringify(val)}`;
    message(`输入：${val}`, { type: "success" });
  } catch {
    lastPopupEvent.value = "prompt：用户取消输入";
  }
}
</script>

<template>
  <div class="space-y-4 p-2">
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          AtForm 声明式表单（@tanstack/vue-form + Zod + Element Plus 适配器）
          <Badge>useAtForm</Badge>
        </CardTitle>
        <CardDescription>
          支持异步 ApiSelect / ApiTreeSelect、IconPicker、字段联动（dependencies）与 Zod 校验
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <Form />
        <div class="flex flex-wrap gap-2">
          <AtButton size="sm" variant="outline" @click="handlePresetValues">
            填充示例值
          </AtButton>
          <AtButton size="sm" variant="outline" @click="formApi.validate()">
            触发表单校验
          </AtButton>
          <AtButton size="sm" variant="outline" @click="formApi.resetForm()">
            重置表单
          </AtButton>
        </div>
        <pre
          v-if="formResult"
          class="overflow-x-auto rounded-md bg-muted p-3 text-xs"
        >{{ JSON.stringify(formResult, null, 2) }}</pre>
      </CardContent>
    </Card>

    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          AtPopup 统一弹层套件
          <Badge variant="secondary">单引擎替代 ReDialog / ReDrawer</Badge>
        </CardTitle>
        <CardDescription>
          最近事件：{{ lastPopupEvent }}
        </CardDescription>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="space-y-2">
          <div class="text-xs font-medium text-muted-foreground">Hook 声明式</div>
          <div class="flex flex-wrap gap-2">
            <AtButton @click="hookModalApi.open()">打开 useAtModal</AtButton>
            <AtButton variant="secondary" @click="hookDrawerApi.open()">
              打开 useAtDrawer
            </AtButton>
          </div>
        </div>
        <div class="space-y-2">
          <div class="text-xs font-medium text-muted-foreground">命令式宿主</div>
          <div class="flex flex-wrap gap-2">
            <AtButton variant="outline" @click="openImperativeModal">
              addModal（异步 loading）
            </AtButton>
            <AtButton variant="outline" @click="openImperativeDrawer('right')">
              addDrawer（右侧）
            </AtButton>
            <AtButton variant="outline" @click="openImperativeDrawer('left')">
              addDrawer（左侧）
            </AtButton>
            <AtButton variant="outline" @click="openImperativeDrawer('top')">
              addDrawer（顶部）
            </AtButton>
            <AtButton variant="outline" @click="openImperativeDrawer('bottom')">
              addDrawer（底部）
            </AtButton>
          </div>
        </div>
        <div class="space-y-2">
          <div class="text-xs font-medium text-muted-foreground">
            Alert / Confirm / Prompt
          </div>
          <div class="flex flex-wrap gap-2">
            <AtButton size="sm" variant="outline" @click="openAlertDemo('info')">
              Alert Info
            </AtButton>
            <AtButton size="sm" variant="outline" @click="openAlertDemo('success')">
              Alert Success
            </AtButton>
            <AtButton size="sm" variant="outline" @click="openAlertDemo('warning')">
              Alert Warning
            </AtButton>
            <AtButton size="sm" variant="outline" @click="openAlertDemo('error')">
              Alert Error
            </AtButton>
            <AtButton size="sm" @click="openConfirmDemo">Confirm</AtButton>
            <AtButton size="sm" variant="secondary" @click="openPromptDemo">
              Prompt
            </AtButton>
          </div>
        </div>
      </CardContent>
    </Card>

    <HookModal>
      <div class="space-y-2 text-sm">
        <p>这是通过 <code>useAtModal()</code> 创建的声明式弹窗。</p>
        <p class="text-muted-foreground">支持拖拽标题栏、右上角全屏切换、异步确认 loading。</p>
      </div>
    </HookModal>

    <HookDrawer>
      <div class="space-y-2 text-sm">
        <p>这是通过 <code>useAtDrawer()</code> 创建的声明式抽屉。</p>
        <p class="text-muted-foreground">可用于详情展示或侧边表单。</p>
      </div>
    </HookDrawer>
  </div>
</template>
