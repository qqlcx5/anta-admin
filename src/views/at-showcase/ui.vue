<script setup lang="ts">
import { ref } from "vue";
import { message } from "@/utils/message";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  AtAvatar,
  AtBreadcrumbView,
  AtButton,
  AtButtonGroup,
  AtCheckButtonGroup,
  AtCheckbox,
  AtCollapsible,
  AtCollapsibleParams,
  AtContextMenu,
  AtCountToAnimator,
  AtDropdownMenu,
  AtExpandableArrow,
  AtFullScreen,
  AtHelpTooltip,
  AtHoverCard,
  AtIconButton,
  AtInputPassword,
  AtLogo,
  AtPinInput,
  AtPopover,
  AtScrollbar,
  AtSegmented,
  AtSelect,
  AtSpineText,
  AtSpinner,
  AtTableAction,
  AtTooltip,
  AtUIDescriptions,
  AtUIDescriptionsItem,
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
  NumberField,
  NumberFieldContent,
  NumberFieldDecrement,
  NumberFieldIncrement,
  NumberFieldInput,
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationNext,
  PaginationPrevious,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Separator,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  Toggle,
  ToggleGroup,
  ToggleGroupItem,
  type ActionItem,
  type CollapsibleParamSchema
} from "@/components/AtUI";
import { Bell, Copy, Plus, Search, Settings, SunMoon } from "@/core/icons";
import { useDataThemeChange } from "@/layout/hooks/useDataThemeChange";

defineOptions({
  name: "AtShowcaseUI"
});

const checked = ref(true);
const switchVal = ref(true);
const radioVal = ref("default");
const progressVal = ref(68);
const numberVal = ref(42);
const passwordVal = ref("Anta@2026");
const pinVal = ref("1234");
const selectVal = ref("vue");
const checkBtnVal = ref("week");
const checkBtnMulti = ref<string[]>(["read", "write"]);
const segmentedTab = ref("overview");
const segmentedOpt = ref(0);
const collapsibleOpen = ref(false);
const arrowExpanded = ref(false);
const countEnd = ref(9527);
const spinnerVisible = ref(true);
const pageNum = ref(2);
const toggleBold = ref(false);
const toggleGroupVal = ref("center");

const selectOptions = [
  { label: "Vue 3", value: "vue" },
  { label: "TypeScript", value: "ts" },
  { label: "Tailwind v4", value: "tw" },
  { label: "Element Plus", value: "ep" }
];

const checkBtnOptions = [
  { label: "按日", value: "day" },
  { label: "按周", value: "week" },
  { label: "按月", value: "month" }
];

const checkBtnMultiOptions = [
  { label: "读取", value: "read" },
  { label: "写入", value: "write" },
  { label: "删除", value: "delete" }
];

const breadcrumbs = [
  { title: "首页", path: "/", icon: "ep:home-filled" },
  { title: "At 组件套件", path: "/at-showcase", icon: "ri:apps-2-line" },
  { title: "AtUI 总览", path: "/at-showcase/ui" }
];

const dropdownMenus = [
  {
    value: "copy",
    label: "复制链接",
    icon: Copy,
    handler: () => message("已点击：复制链接", { type: "success" })
  },
  {
    value: "settings",
    label: "偏好设置",
    icon: Settings,
    handler: () => message("已点击：偏好设置")
  },
  {
    value: "notify",
    label: "通知中心",
    icon: Bell,
    disabled: true
  }
];

const getContextMenus = () => [
  {
    key: "create",
    text: "新建项",
    icon: Plus,
    handler: () => message("右键菜单：新建项", { type: "success" })
  },
  {
    key: "search",
    text: "检索内容",
    icon: Search,
    handler: () => message("右键菜单：检索内容")
  }
];

const tableActions: ActionItem[] = [
  {
    text: "编辑",
    onClick: () => message("点击了表格操作：编辑")
  },
  {
    text: "删除",
    danger: true,
    popConfirm: {
      title: "确认删除该记录吗？",
      confirm: () => message("已确认删除", { type: "warning" })
    }
  }
];

const tableDropdownActions: ActionItem[] = [
  {
    text: "复制 ID",
    onClick: () => message("已复制 ID", { type: "success" })
  },
  {
    text: "停用账号",
    disabled: true
  }
];

const collapsibleParams: CollapsibleParamSchema[] = [
  {
    key: "temperature",
    description: "采样温度",
    defaultValue: 0.7,
    option: { type: "number", min: 0, max: 2, step: 0.1 }
  },
  {
    key: "maxTokens",
    description: "最大 Token 数",
    defaultValue: 2048,
    option: { type: "number", min: 128, max: 8192, step: 128 }
  },
  {
    key: "mode",
    description: "运行模式",
    defaultValue: "balanced",
    option: { type: "select" }
  }
];

const { dataTheme, dataThemeChange } = useDataThemeChange();
function toggleDarkQuick() {
  dataTheme.value = !dataTheme.value;
  dataThemeChange(dataTheme.value ? "dark" : "light");
}
</script>

<template>
  <div class="space-y-4 p-2">
    <Card>
      <CardHeader class="flex flex-row items-center justify-between">
        <div>
          <CardTitle class="flex items-center gap-2">
            AtUI 基础与复合组件总览
            <Badge>Reka UI + Tailwind v4</Badge>
          </CardTitle>
          <CardDescription>
            验证 AtUI 全部原语与复合组件在亮色、暗色模式及语义化 Token 下的表现
          </CardDescription>
        </div>
        <div class="flex items-center gap-2">
          <AtButton variant="outline" size="sm" @click="toggleDarkQuick">
            <SunMoon class="mr-1 size-4" />
            切换亮/暗色
          </AtButton>
          <AtFullScreen />
        </div>
      </CardHeader>
    </Card>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <!-- 按钮与分组 -->
      <Card>
        <CardHeader>
          <CardTitle>按钮 / 按钮组 / 勾选按钮组</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="flex flex-wrap items-center gap-2">
            <AtButton>默认</AtButton>
            <AtButton variant="secondary">Secondary</AtButton>
            <AtButton variant="outline">Outline</AtButton>
            <AtButton variant="destructive">Destructive</AtButton>
            <AtButton variant="ghost">Ghost</AtButton>
            <AtButton variant="link">Link</AtButton>
            <AtButton loading>加载中</AtButton>
            <AtIconButton tooltip="搜索">
              <Search class="size-4" />
            </AtIconButton>
          </div>
          <AtButtonGroup>
            <AtButton variant="outline" size="sm">左</AtButton>
            <AtButton variant="outline" size="sm">中</AtButton>
            <AtButton variant="outline" size="sm">右</AtButton>
          </AtButtonGroup>
          <div class="space-y-2">
            <div class="text-xs text-muted-foreground">
              单选 CheckButtonGroup：{{ checkBtnVal }}
            </div>
            <AtCheckButtonGroup
              v-model="checkBtnVal"
              :options="checkBtnOptions"
            />
            <div class="text-xs text-muted-foreground">
              多选 CheckButtonGroup：{{ checkBtnMulti.join(", ") }}
            </div>
            <AtCheckButtonGroup
              v-model="checkBtnMulti"
              multiple
              :options="checkBtnMultiOptions"
            />
          </div>
        </CardContent>
      </Card>

      <!-- 输入与选择 -->
      <Card>
        <CardHeader>
          <CardTitle>输入 / 密码 / 验证码 PIN / 选择器</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div class="space-y-1">
              <Label for="demo-input">Input</Label>
              <Input id="demo-input" placeholder="请输入文本" />
            </div>
            <div class="space-y-1">
              <Label>AtInputPassword</Label>
              <AtInputPassword v-model="passwordVal" placeholder="输入密码" />
            </div>
          </div>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div class="space-y-1">
              <Label>AtSelect</Label>
              <AtSelect v-model="selectVal" :options="selectOptions" />
            </div>
            <div class="space-y-1">
              <Label>NumberField</Label>
              <NumberField v-model="numberVal" :min="0" :max="100">
                <NumberFieldContent>
                  <NumberFieldDecrement />
                  <NumberFieldInput />
                  <NumberFieldIncrement />
                </NumberFieldContent>
              </NumberField>
            </div>
          </div>
          <div class="space-y-1">
            <Label>AtPinInput（当前：{{ pinVal }}）</Label>
            <AtPinInput v-model="pinVal" :code-length="4" />
          </div>
          <div class="space-y-1">
            <Label>Textarea</Label>
            <Textarea placeholder="输入多行描述..." />
          </div>
        </CardContent>
      </Card>

      <!-- 状态与表单原子 -->
      <Card>
        <CardHeader>
          <CardTitle>开关 / 单选 / 复选 / Toggle / 进度条 / 徽标</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="flex flex-wrap items-center gap-4">
            <AtCheckbox v-model="checked">接受协议 ({{ checked }})</AtCheckbox>
            <div class="flex items-center gap-2">
              <Switch v-model="switchVal" />
              <span class="text-sm">{{ switchVal ? "已开启" : "已关闭" }}</span>
            </div>
            <RadioGroup v-model="radioVal" class="flex items-center gap-3">
              <div class="flex items-center gap-1.5">
                <RadioGroupItem id="r1" value="default" />
                <Label for="r1">默认</Label>
              </div>
              <div class="flex items-center gap-1.5">
                <RadioGroupItem id="r2" value="compact" />
                <Label for="r2">紧凑</Label>
              </div>
            </RadioGroup>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <Toggle v-model="toggleBold" variant="outline">B</Toggle>
            <ToggleGroup v-model="toggleGroupVal" type="single" variant="outline">
              <ToggleGroupItem value="left">左对齐</ToggleGroupItem>
              <ToggleGroupItem value="center">居中</ToggleGroupItem>
              <ToggleGroupItem value="right">右对齐</ToggleGroupItem>
            </ToggleGroup>
            <Badge variant="default">Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
          <div class="space-y-2">
            <div class="flex items-center justify-between text-sm">
              <span>任务进度：{{ progressVal }}%</span>
              <div class="flex gap-1">
                <AtButton
                  size="sm"
                  variant="outline"
                  @click="progressVal = Math.max(0, progressVal - 15)"
                >
                  -15%
                </AtButton>
                <AtButton
                  size="sm"
                  variant="outline"
                  @click="progressVal = Math.min(100, progressVal + 15)"
                >
                  +15%
                </AtButton>
              </div>
            </div>
            <Progress :model-value="progressVal" />
          </div>
        </CardContent>
      </Card>

      <!-- 导航与分段 -->
      <Card>
        <CardHeader>
          <CardTitle>AtSegmented（双模式） / Tabs / 面包屑 / 分页</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="space-y-1">
            <div class="text-xs text-muted-foreground">
              tabs 模式（当前：{{ segmentedTab }}）
            </div>
            <AtSegmented
              v-model="segmentedTab"
              :tabs="[
                { label: '概览', value: 'overview' },
                { label: '性能', value: 'perf' },
                { label: '日志', value: 'logs' }
              ]"
            >
              <template #overview>
                <div class="rounded-md bg-muted/50 p-2 text-xs">概览面板内容</div>
              </template>
              <template #perf>
                <div class="rounded-md bg-muted/50 p-2 text-xs">性能指标内容</div>
              </template>
              <template #logs>
                <div class="rounded-md bg-muted/50 p-2 text-xs">审计日志内容</div>
              </template>
            </AtSegmented>
          </div>
          <div class="space-y-1">
            <div class="text-xs text-muted-foreground">
              options 模式（索引：{{ segmentedOpt }}）
            </div>
            <AtSegmented
              v-model="segmentedOpt"
              block
              :options="[
                { label: '浅色', icon: 'ep:sunny' },
                { label: '深色', icon: 'ep:moon' },
                { label: '自动', icon: 'ep:monitor', tip: '跟随系统主题' }
              ]"
            />
          </div>
          <Separator />
          <AtBreadcrumbView :breadcrumbs="breadcrumbs" />
          <Tabs default-value="t1">
            <TabsList>
              <TabsTrigger value="t1">标签一</TabsTrigger>
              <TabsTrigger value="t2">标签二</TabsTrigger>
            </TabsList>
            <TabsContent value="t1" class="text-sm text-muted-foreground">
              Tabs 原语第一个内容区
            </TabsContent>
            <TabsContent value="t2" class="text-sm text-muted-foreground">
              Tabs 原语第二个内容区
            </TabsContent>
          </Tabs>
          <Pagination
            v-model:page="pageNum"
            :total="60"
            :items-per-page="10"
            :sibling-count="1"
            show-edges
          >
            <PaginationContent v-slot="{ items }">
              <PaginationPrevious />
              <template v-for="(item, idx) in items" :key="idx">
                <PaginationItem
                  v-if="item.type === 'page'"
                  :value="item.value"
                  :is-active="item.value === pageNum"
                >
                  {{ item.value }}
                </PaginationItem>
              </template>
              <PaginationNext />
            </PaginationContent>
          </Pagination>
        </CardContent>
      </Card>

      <!-- 浮层与菜单 -->
      <Card>
        <CardHeader>
          <CardTitle>Tooltip / HoverCard / Popover / 下拉 & 右键菜单 / 表格操作</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="flex flex-wrap items-center gap-3">
            <AtTooltip>
              <template #trigger>
                <AtButton variant="outline" size="sm">AtTooltip</AtButton>
              </template>
              这是 AtTooltip 提示文本
            </AtTooltip>
            <AtHelpTooltip>这是 AtHelpTooltip 问号帮助提示</AtHelpTooltip>
            <AtHoverCard>
              <template #trigger>
                <AtButton variant="outline" size="sm">AtHoverCard</AtButton>
              </template>
              <div class="space-y-1 text-sm">
                <div class="font-medium">Anta Admin</div>
                <div class="text-muted-foreground">悬停卡片内容示例</div>
              </div>
            </AtHoverCard>
            <AtPopover>
              <template #trigger>
                <AtButton variant="outline" size="sm">AtPopover</AtButton>
              </template>
              <div class="w-48 space-y-2 text-sm">
                <div class="font-medium">快捷配置</div>
                <Input placeholder="输入配置项..." />
              </div>
            </AtPopover>
            <AtDropdownMenu :menus="dropdownMenus">
              <AtButton variant="outline" size="sm">AtDropdownMenu</AtButton>
            </AtDropdownMenu>
          </div>
          <AtContextMenu :menus="getContextMenus">
            <div
              class="flex h-16 items-center justify-center rounded-md border border-dashed border-border text-sm text-muted-foreground"
            >
              在此区域点击鼠标右键体验 AtContextMenu
            </div>
          </AtContextMenu>
          <div class="flex items-center justify-between rounded-md border border-border p-3">
            <span class="text-sm">AtTableAction（含气泡确认与更多菜单）：</span>
            <AtTableAction
              :actions="tableActions"
              :dropdown-actions="tableDropdownActions"
              divider
              more-text="更多"
            />
          </div>
        </CardContent>
      </Card>

      <!-- 展示与动效 -->
      <Card>
        <CardHeader>
          <CardTitle>Avatar / Logo / 描述列表 / 折叠面板 / 动画 / 滚动容器</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="flex flex-wrap items-center gap-4">
            <AtAvatar src="" alt="Anta" dot dot-color="#22c55e" />
            <AtLogo text="Anta Admin" :logo-size="24" />
            <AtSpineText class="text-sm font-medium">
              AtSpineText 流光文字效果
            </AtSpineText>
            <div class="flex items-center gap-2">
              <AtCountToAnimator :start-val="0" :end-val="countEnd" :duration="1000" class="text-lg font-bold text-primary" />
              <AtButton size="sm" variant="outline" @click="countEnd += 1234">
                +1234
              </AtButton>
            </div>
          </div>

          <AtUIDescriptions title="AtUIDescriptions（无依赖描述列表）" :column="2" bordered size="small">
            <AtUIDescriptionsItem label="框架">Vue 3 + Reka UI</AtUIDescriptionsItem>
            <AtUIDescriptionsItem label="样式">Tailwind CSS v4</AtUIDescriptionsItem>
            <AtUIDescriptionsItem label="主题">亮/暗色语义 Token</AtUIDescriptionsItem>
            <AtUIDescriptionsItem label="组件前缀">At / anta-</AtUIDescriptionsItem>
          </AtUIDescriptions>

          <Accordion type="single" collapsible class="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>Accordion 原语展开项 1</AccordionTrigger>
              <AccordionContent>支持平滑展开收起动画与键盘导航。</AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger>Accordion 原语展开项 2</AccordionTrigger>
              <AccordionContent>内部绑定 --reka-accordion-content-height。</AccordionContent>
            </AccordionItem>
          </Accordion>

          <div class="flex items-center gap-3">
            <AtExpandableArrow v-model="arrowExpanded" @click="arrowExpanded = !arrowExpanded" />
            <AtCollapsible v-model="collapsibleOpen" title="AtCollapsible 折叠块">
              <div class="p-2 text-sm text-muted-foreground">折叠内容区域</div>
            </AtCollapsible>
          </div>

          <AtCollapsibleParams :params="collapsibleParams" :visible-count="2" />

          <div class="relative flex items-center gap-4">
            <AtButton size="sm" variant="outline" @click="spinnerVisible = !spinnerVisible">
              {{ spinnerVisible ? "隐藏" : "显示" }} AtSpinner
            </AtButton>
            <div class="relative h-12 w-32 rounded-md border border-border">
              <AtSpinner :spinning="spinnerVisible" />
            </div>
            <AtScrollbar class="h-16 flex-1 rounded-md border border-border p-2 text-xs">
              <div v-for="i in 8" :key="i" class="py-0.5">
                AtScrollbar 自定义滚动条内容行 #{{ i }}
              </div>
            </AtScrollbar>
          </div>
        </CardContent>
      </Card>
    </div>
  </div>
</template>
