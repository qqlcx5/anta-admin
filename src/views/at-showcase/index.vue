<script setup lang="ts">
import { h, ref } from "vue";
import { message } from "@/utils/message";
import {
  AtIcon,
  Copy,
  Plus,
  Search,
  Settings,
  SunMoon,
  Trash2
} from "@/components/ReIcon";
import { AtForm, type AtFormField } from "@/components/AtForm";
import { AtModal, addModal } from "@/components/AtModal";
import { AtDrawer, addDrawer } from "@/components/AtDrawer";
import { atAlert, atConfirm, atPrompt } from "@/components/AtAlert";
import { AtVxeGrid } from "@/components/AtVxeGrid";
import { AtCountTo } from "@/components/AtCountTo";
import { AtCropper } from "@/components/AtCropper";
import { AtEllipsisText } from "@/components/AtEllipsisText";
import { AtIconPicker } from "@/components/AtIconPicker";
import { AtJsonViewer } from "@/components/AtJsonViewer";
import { AtSegmented } from "@/components/AtSegmented";
import { AtTree } from "@/components/AtTree";
import { AtEcharts } from "@/components/AtEcharts";
import { AtTiptap } from "@/components/AtTiptap";
import {
  AtPointSelectionCaptcha,
  AtSliderCaptcha,
  AtSliderRotateCaptcha,
  AtSliderTranslateCaptcha
} from "@/components/AtCaptcha";
import { AtInputPassword } from "@/components/AtInputPassword";
import { AtPinInput } from "@/components/AtPinInput";
import { AtTableAction, type AtTableActionItem } from "@/components/AtTableAction";
import { AtDropdownMenu, type AtDropdownItem } from "@/components/AtDropdownMenu";
import { AtContextMenu, type AtContextMenuItem } from "@/components/AtContextMenu";
import { AtHoverCard } from "@/components/AtHoverCard";
import { AtCollapsible } from "@/components/AtCollapsible";
import { AtPage } from "@/components/AtPage";
import { AtColPage } from "@/components/AtColPage";
import { AtLoading } from "@/components/AtLoading";
import { AtResize } from "@/components/AtResize";
import { useDataThemeChange } from "@/layout/hooks/useDataThemeChange";

defineOptions({
  name: "AtShowcase"
});

const { dataTheme, dataThemeChange } = useDataThemeChange();
function toggleTheme() {
  dataTheme.value = !dataTheme.value;
  dataThemeChange(dataTheme.value ? "dark" : "light");
}

// 表单
const formModel = ref<Record<string, any>>({
  username: "Anta",
  role: "admin",
  enableNotify: true
});
const formSchema: AtFormField[] = [
  {
    field: "username",
    label: "用户名",
    rules: [{ required: true, message: "请输入用户名", trigger: "blur" }]
  },
  {
    field: "role",
    label: "角色",
    component: "select",
    options: [
      { label: "管理员", value: "admin" },
      { label: "编辑", value: "editor" }
    ]
  },
  { field: "icon", label: "图标", component: AtIconPicker },
  { field: "password", label: "密码", component: AtInputPassword, props: { passwordStrength: true } },
  { field: "enableNotify", label: "启用通知", component: "switch" },
  { field: "email", label: "通知邮箱", show: m => Boolean(m.enableNotify) }
];

// 弹层
const modalOpen = ref(false);
const drawerOpen = ref(false);
const modalLoading = ref(false);
function confirmModal() {
  modalLoading.value = true;
  setTimeout(() => {
    modalLoading.value = false;
    modalOpen.value = false;
    message("Reka UI AtModal 确认完成", { type: "success" });
  }, 450);
}
function openImperativeModal() {
  addModal({
    title: "addModal（Reka UI Dialog）",
    width: "460px",
    draggable: true,
    fullscreenIcon: true,
    sureBtnLoading: true,
    contentRenderer: () => h("p", "模糊遮罩、可拖拽标题栏、全屏切换与异步确认。"),
    beforeSure(done) {
      setTimeout(() => {
        message("命令式弹窗确认", { type: "success" });
        done();
      }, 450);
    }
  });
}
function openImperativeDrawer(direction: "rtl" | "ltr" | "ttb" | "btt") {
  addDrawer({
    title: `addDrawer（${direction}）`,
    direction,
    size: direction === "ttb" || direction === "btt" ? "34%" : "420px",
    contentRenderer: () => h("p", `基于 Reka UI Dialog 实现的 ${direction} 方向抽屉。`),
    beforeSure(done) {
      done();
    }
  });
}
async function openAlertDemo() {
  await atAlert("这是一条 Reka UI AlertDialog 提示。", "操作提示", "success");
}
async function openConfirmDemo() {
  try {
    await atConfirm("确认执行该操作吗？", "请确认");
    message("已确认", { type: "success" });
  } catch {
    message("已取消");
  }
}
async function openPromptDemo() {
  try {
    const val = await atPrompt("请输入备注信息：", "输入确认", "Anta Admin");
    message(`输入：${val}`, { type: "success" });
  } catch {
    message("已取消");
  }
}

// 交互单组件
const segIndex = ref(0);
const pwdVal = ref("Anta@2026");
const pinVal = ref("1234");
const collapsibleOpen = ref(false);
const dropdownMenus: AtDropdownItem[] = [
  { label: "复制链接", value: "copy", icon: Copy, handler: () => message("复制成功", { type: "success" }) },
  { label: "系统设置", value: "settings", icon: Settings, handler: () => message("打开设置") },
  { separator: true },
  { label: "删除", value: "delete", icon: Trash2, danger: true, handler: () => message("点击删除", { type: "warning" }) }
];
const contextMenus: AtContextMenuItem[] = [
  { label: "新建项目", key: "new", icon: Plus, shortcut: "⌘N", handler: () => message("新建项目", { type: "success" }) },
  { label: "搜索内容", key: "find", icon: Search, shortcut: "⌘K", handler: () => message("搜索内容") },
  { separator: true },
  { label: "删除", key: "del", icon: Trash2, danger: true }
];
const tableActions: AtTableActionItem[] = [
  { text: "编辑", onClick: () => message("点击编辑") },
  {
    text: "删除",
    danger: true,
    popConfirm: { title: "确定删除该记录吗？", confirm: () => message("已删除", { type: "warning" }) }
  }
];
const tableDropdowns: AtTableActionItem[] = [
  { text: "复制 ID", icon: Copy, onClick: () => message("已复制 ID", { type: "success" }) },
  { text: "禁用", disabled: true }
];

// 通用 & 插件
const countVal = ref(12888.66);
const iconVal = ref("lucide:sparkles");
const loadingDots = ref(false);
const loadingCube = ref(false);
const tiptapHtml = ref("<p><strong>AtTiptap</strong> 轻量富文本编辑器。</p>");
const checkedKeys = ref<Array<string | number>>(["modal"]);
const treeData = [
  {
    id: "reka",
    label: "Reka UI 增强组件",
    children: [
      { id: "modal", label: "AtModal / AtDrawer / AtAlert" },
      { id: "seg", label: "AtSegmented / AtPinInput" },
      { id: "act", label: "AtTableAction / AtContextMenu" }
    ]
  },
  {
    id: "biz",
    label: "业务组件",
    children: [
      { id: "grid", label: "AtVxeGrid" },
      { id: "chart", label: "AtEcharts" }
    ]
  }
];

const chartOption = {
  tooltip: { trigger: "axis" },
  xAxis: { type: "category", data: ["Modal", "Drawer", "Seg", "Pin", "Action", "Captcha"] },
  yAxis: { type: "value" },
  series: [{ type: "bar", data: [96, 94, 92, 90, 95, 93], barWidth: "45%" }]
};

const gridColumns = [
  { type: "seq" as const, title: "序号", width: 64 },
  { field: "name", title: "组件名", width: 170 },
  { field: "engine", title: "底层引擎", width: 170 },
  { field: "desc", title: "亮点" }
];
const gridData = [
  { name: "ReIcon + AtIconPicker", engine: "Iconify + Lucide + SVG", desc: "自动加载 src/assets/svg，支持前缀切换" },
  { name: "AtModal / AtDrawer / AtAlert", engine: "reka-ui", desc: "模糊遮罩、拖拽、全屏、四方向、Alert/Confirm/Prompt" },
  { name: "AtSegmented / AtPinInput", engine: "reka-ui", desc: "滑动指示器 / 验证码分格输入 + 倒计时" },
  { name: "AtInputPassword", engine: "原生 + Lucide", desc: "显隐切换 + 5 段密码强度条" },
  { name: "AtTableAction / Menus", engine: "reka-ui", desc: "PopConfirm + 更多下拉 + 右键菜单 + HoverCard" },
  { name: "AtCaptcha (4 种)", engine: "原生 + Canvas", desc: "滑块 / 旋转 / 拼图平移 / 点选" },
  { name: "AtColPage / AtPage / AtLoading", engine: "reka-ui Splitter", desc: "拖拽分栏、页面骨架、4点/方块 Loading" }
];

const demoSvg =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="220" viewBox="0 0 360 220">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3b82f6"/>
          <stop offset="100%" stop-color="#14b8a6"/>
        </linearGradient>
      </defs>
      <rect width="360" height="220" fill="url(#g)"/>
      <circle cx="105" cy="95" r="46" fill="rgba(255,255,255,0.22)"/>
      <text x="50%" y="56%" text-anchor="middle" fill="#fff" font-size="30" font-family="sans-serif" font-weight="700">ANTA</text>
    </svg>`
  );
const cropRef = ref<InstanceType<typeof AtCropper>>();
const croppedImg = ref("");
async function handleCrop() {
  const res = (await cropRef.value?.getCropImage("image/png", 0.92, "base64")) as string;
  if (res) croppedImg.value = res;
}
</script>

<template>
  <AtPage
    title="At 组件精选集（Reka UI + Lucide + Element Plus）"
    description="保留极简单组件结构，去掉多层抽象；统一走 Element Plus 语义 Token，自动适配亮/暗色与 8 套主题"
  >
    <template #extra>
      <el-button @click="toggleTheme">
        <SunMoon class="mr-1.5 size-4" />
        切换亮/暗色
      </el-button>
    </template>

    <div class="space-y-4">
      <!-- 1. 图标体系 -->
      <el-card shadow="never">
        <template #header>
          <span class="font-medium">图标体系：Lucide + Iconify + 本地 SVG 自动加载（svg:*）</span>
        </template>
        <div class="flex flex-wrap items-center gap-5">
          <div class="flex items-center gap-2 text-sm">
            <AtIcon icon="lucide:sparkles" :size="20" class="text-primary" />
            <span>lucide:sparkles</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <AtIcon icon="svg:system" :size="20" class="text-primary" />
            <span>svg:system</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <AtIcon icon="svg:shop" :size="20" />
            <span>svg:shop</span>
          </div>
          <div class="flex items-center gap-2 text-sm">
            <AtIcon icon="svg:calendar" :size="20" />
            <span>svg:calendar</span>
          </div>
          <div class="w-64">
            <AtIconPicker v-model="iconVal" />
          </div>
        </div>
      </el-card>

      <!-- 2. Reka UI 弹层体系 -->
      <el-card shadow="never">
        <template #header>
          <span class="font-medium">Reka UI 弹层体系：AtModal / AtDrawer / AtAlert</span>
        </template>
        <div class="flex flex-wrap gap-2">
          <el-button type="primary" @click="modalOpen = true">AtModal（拖拽/全屏/blur）</el-button>
          <el-button @click="openImperativeModal">addModal 命令式</el-button>
          <el-button type="success" @click="drawerOpen = true">AtDrawer（右侧）</el-button>
          <el-button @click="openImperativeDrawer('ltr')">addDrawer 左侧</el-button>
          <el-button @click="openImperativeDrawer('btt')">addDrawer 底部</el-button>
          <el-button type="warning" @click="openAlertDemo">atAlert</el-button>
          <el-button type="warning" plain @click="openConfirmDemo">atConfirm</el-button>
          <el-button type="info" plain @click="openPromptDemo">atPrompt</el-button>
        </div>
        <AtModal
          v-model="modalOpen"
          title="Reka UI 声明式 AtModal"
          description="支持标题栏拖拽、全屏切换、毛玻璃遮罩与异步确认 loading"
          draggable
          fullscreen-icon
          :confirm-loading="modalLoading"
          @confirm="confirmModal"
        >
          <p>内部完全基于 <code>reka-ui Dialog</code> 实现，直接复用 <code>--el-*</code> 语义变量。</p>
        </AtModal>
        <AtDrawer
          v-model="drawerOpen"
          title="Reka UI 声明式 AtDrawer"
          description="丝滑侧栏滑入动画"
          @confirm="drawerOpen = false; message('抽屉确认', { type: 'success' })"
        >
          <p>支持 <code>rtl / ltr / ttb / btt</code> 四个方向。</p>
        </AtDrawer>
      </el-card>

      <!-- 3. 高颜值 Reka UI 交互组件 -->
      <el-row :gutter="16">
        <el-col :xs="24" :md="12" class="mb-4">
          <el-card shadow="never" class="h-full">
            <template #header>
              <span class="font-medium">AtSegmented / AtInputPassword / AtPinInput</span>
            </template>
            <div class="space-y-4">
              <AtSegmented
                v-model="segIndex"
                block
                :options="[
                  { label: '概览', icon: 'lucide:layout-grid' },
                  { label: '统计', icon: 'lucide:bar-chart-3' },
                  { label: '设置', icon: 'lucide:settings', tip: '滑动指示器效果' }
                ]"
              />
              <AtInputPassword v-model="pwdVal" password-strength />
              <AtPinInput
                v-model="pinVal"
                :code-length="4"
                @complete="code => message(`输入完成：${code}`, { type: 'success' })"
              />
            </div>
          </el-card>
        </el-col>
        <el-col :xs="24" :md="12" class="mb-4">
          <el-card shadow="never" class="h-full">
            <template #header>
              <span class="font-medium">AtTableAction / Menus / HoverCard / Collapsible</span>
            </template>
            <div class="space-y-3">
              <div class="flex-bc rounded-md border border-(--el-border-color-lighter) p-2.5">
                <span class="text-xs text-text_color_regular">表格操作栏：</span>
                <AtTableAction :actions="tableActions" :dropdown-actions="tableDropdowns" more-text="更多" />
              </div>
              <div class="flex flex-wrap items-center gap-2">
                <AtDropdownMenu :menus="dropdownMenus">
                  <el-button size="small">AtDropdownMenu</el-button>
                </AtDropdownMenu>
                <AtHoverCard>
                  <template #trigger>
                    <el-button size="small">AtHoverCard</el-button>
                  </template>
                  <div class="space-y-1">
                    <div class="font-semibold">Anta Admin</div>
                    <p class="text-xs text-(--el-text-color-secondary)">Reka UI HoverCard 悬停卡片</p>
                  </div>
                </AtHoverCard>
                <AtContextMenu :menus="contextMenus">
                  <div class="flex-c h-8 flex-1 rounded-md border border-dashed border-(--el-border-color) text-xs text-text_color_regular">
                    此处右键体验 AtContextMenu
                  </div>
                </AtContextMenu>
              </div>
              <AtCollapsible v-model="collapsibleOpen" title="AtCollapsible 折叠面板">
                <p class="text-xs text-text_color_regular">平滑高度展开/收起动画与旋转箭头。</p>
              </AtCollapsible>
            </div>
          </el-card>
        </el-col>
      </el-row>

      <!-- 4. 4 种验证码 -->
      <el-card shadow="never">
        <template #header>
          <span class="font-medium">AtCaptcha（4 种验证码，离线 SVG 素材）</span>
        </template>
        <el-row :gutter="16">
          <el-col :xs="24" :lg="12" class="mb-4 space-y-4">
            <div>
              <div class="mb-2 text-xs text-text_color_regular">1. 滑块验证</div>
              <AtSliderCaptcha @success="t => message(`滑块通过（${t}s）`, { type: 'success' })" />
            </div>
            <div>
              <div class="mb-2 text-xs text-text_color_regular">2. 旋转验证</div>
              <AtSliderRotateCaptcha :src="demoSvg" @success="() => message('旋转通过', { type: 'success' })" />
            </div>
          </el-col>
          <el-col :xs="24" :lg="12" class="mb-4 space-y-4">
            <div>
              <div class="mb-2 text-xs text-text_color_regular">3. 拼图平移验证</div>
              <AtSliderTranslateCaptcha :src="demoSvg" @success="() => message('拼图通过', { type: 'success' })" />
            </div>
            <div>
              <div class="mb-2 text-xs text-text_color_regular">4. 点选验证</div>
              <AtPointSelectionCaptcha
                :captcha-image="demoSvg"
                hint-text="点击目标"
                @confirm="pts => message(`提交 ${pts.length} 个点位`, { type: 'success' })"
              />
            </div>
          </el-col>
        </el-row>
      </el-card>

      <!-- 5. 布局 & Loading & Resize -->
      <el-row :gutter="16">
        <el-col :xs="24" :md="12" class="mb-4">
          <el-card shadow="never" class="h-full">
            <template #header>
              <span class="font-medium">AtColPage（Reka Splitter 拖拽双栏）</span>
            </template>
            <div class="h-44">
              <AtColPage :left-width="32" :right-width="68">
                <template #left>
                  <div class="text-xs text-text_color_regular">左侧栏（拖动中线调整比例）</div>
                </template>
                <div class="text-xs text-text_color_primary">右侧内容区</div>
              </AtColPage>
            </div>
          </el-card>
        </el-col>
        <el-col :xs="24" :md="12" class="mb-4">
          <el-card shadow="never" class="h-full">
            <template #header>
              <div class="flex-bc">
                <span class="font-medium">AtLoading（dots / cube） & AtResize</span>
                <div class="flex gap-1.5">
                  <el-button size="small" @click="loadingDots = !loadingDots">dots</el-button>
                  <el-button size="small" @click="loadingCube = !loadingCube">cube</el-button>
                </div>
              </div>
            </template>
            <div class="relative h-44 overflow-hidden rounded-md border border-dashed border-(--el-border-color)">
              <AtResize :initial-width="210" :initial-height="80">
                <div class="text-xs">拖动移动，右下角缩放</div>
              </AtResize>
              <AtLoading :spinning="loadingDots" variant="dots" text="加载中..." />
              <AtLoading :spinning="loadingCube" variant="cube" text="处理中..." />
            </div>
          </el-card>
        </el-col>
      </el-row>

      <!-- 6. 表单 + 表格 + 图表 + 富文本 + 通用 -->
      <el-card shadow="never">
        <template #header><span class="font-medium">AtForm（集成 AtIconPicker + AtInputPassword）</span></template>
        <AtForm v-model="formModel" :schema="formSchema" @submit="() => message('表单提交成功', { type: 'success' })" />
      </el-card>

      <el-card shadow="never">
        <template #header><span class="font-medium">AtVxeGrid 增强清单</span></template>
        <AtVxeGrid title="当前精选组件" :columns="gridColumns" :data="gridData" :height="300" />
      </el-card>

      <el-row :gutter="16">
        <el-col :xs="24" :md="12" class="mb-4">
          <el-card shadow="never"><template #header><span class="font-medium">AtEcharts</span></template><AtEcharts :option="chartOption" height="220px" /></el-card>
        </el-col>
        <el-col :xs="24" :md="12" class="mb-4">
          <el-card shadow="never"><template #header><span class="font-medium">AtTiptap</span></template><AtTiptap v-model="tiptapHtml" min-height="170px" /></el-card>
        </el-col>
      </el-row>

      <el-row :gutter="16">
        <el-col :xs="24" :md="12" class="mb-4">
          <el-card shadow="never" class="space-y-3">
            <template #header><span class="font-medium">AtCountTo / AtEllipsisText / AtCropper</span></template>
            <div class="space-y-3">
              <div class="flex items-center gap-3">
                <AtCountTo prefix="¥" :start-val="0" :end-val="countVal" :decimals="2" :main-style="{ fontSize: '22px', fontWeight: 700, color: 'var(--el-color-primary)' }" />
                <el-button size="small" @click="countVal += 500">+500</el-button>
              </div>
              <AtEllipsisText class="max-w-72 text-sm" tooltip-when-ellipsis expand>
                这是一段很长的 AtEllipsisText 示例文本，溢出后自动弹出提示并支持点击展开。
              </AtEllipsisText>
              <div class="flex items-center gap-3">
                <AtCropper ref="cropRef" :img="demoSvg" aspect-ratio="1:1" :width="220" :height="140" />
                <div class="flex flex-col gap-2">
                  <el-button size="small" type="primary" @click="handleCrop">裁剪预览</el-button>
                  <img v-if="croppedImg" :src="croppedImg" alt="预览" class="size-20 rounded-md border border-(--el-border-color-light)" />
                </div>
              </div>
            </div>
          </el-card>
        </el-col>
        <el-col :xs="24" :md="12" class="mb-4">
          <div class="space-y-4">
            <el-card shadow="never"><template #header><span class="font-medium">AtTree</span></template><AtTree v-model="checkedKeys" :data="treeData" /></el-card>
            <el-card shadow="never"><template #header><span class="font-medium">AtJsonViewer</span></template><AtJsonViewer :value="{ ui: 'reka-ui + @lucide/vue + element-plus', tokens: '--el-*' }" /></el-card>
          </div>
        </el-col>
      </el-row>
    </div>
  </AtPage>
</template>
