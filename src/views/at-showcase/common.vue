<script setup lang="ts">
import { ref } from "vue";
import { ElSelectV2 } from "element-plus";
import { message } from "@/utils/message";
import { ApiComponent } from "@/components/AtApiComponent";
import {
  PointSelectionCaptcha,
  SliderCaptcha,
  SliderRotateCaptcha,
  SliderTranslateCaptcha
} from "@/components/AtCaptcha";
import { ColPage } from "@/components/AtColPage";
import { AtCountTo } from "@/components/AtCountTo";
import { AtCropper } from "@/components/AtCropper";
import { AtEllipsisText } from "@/components/AtEllipsisText";
import { IconPicker } from "@/components/AtIconPicker";
import { JsonViewer } from "@/components/AtJsonViewer";
import { Loading, Spinner } from "@/components/AtLoading";
import { Page } from "@/components/AtPage";
import { AtResize } from "@/components/AtResize";
import { Tippy } from "@/components/AtTippy";
import { Tree } from "@/components/AtTree";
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
  name: "AtShowcaseCommon"
});

// 离线可用的 SVG 示例图（用于验证码与裁剪器，避免外部网络依赖）
const demoSvgUrl =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="420" height="280" viewBox="0 0 420 280">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#3b82f6"/>
          <stop offset="50%" stop-color="#6366f1"/>
          <stop offset="100%" stop-color="#14b8a6"/>
        </linearGradient>
      </defs>
      <rect width="420" height="280" fill="url(#g)"/>
      <circle cx="110" cy="110" r="56" fill="rgba(255,255,255,0.22)"/>
      <circle cx="310" cy="175" r="72" fill="rgba(255,255,255,0.18)"/>
      <text x="50%" y="52%" text-anchor="middle" fill="#fff" font-size="34" font-family="sans-serif" font-weight="700">ANTA UI</text>
      <text x="50%" y="66%" text-anchor="middle" fill="rgba(255,255,255,0.85)" font-size="16" font-family="sans-serif">Demo Asset</text>
    </svg>`
  );

// ApiComponent
const apiSelectVal = ref("");
async function fetchApiOptions() {
  await new Promise(resolve => setTimeout(resolve, 450));
  return [
    { label: "选项 A（异步）", value: "a" },
    { label: "选项 B（异步）", value: "b" },
    { label: "选项 C（异步）", value: "c" }
  ];
}

// CountTo
const countTarget = ref(12888.66);

// Cropper
const cropRef = ref<InstanceType<typeof AtCropper>>();
const cropPreview = ref("");
const cropRatio = ref("1:1");
async function doCrop() {
  const data = (await cropRef.value?.getCropImage(
    "image/png",
    0.92,
    "base64"
  )) as string | undefined;
  if (data) {
    cropPreview.value = data;
    message("裁剪成功", { type: "success" });
  }
}

// IconPicker
const pickedIcon = ref("ep:edit");

// JsonViewer
const jsonData = {
  brand: "Anta Admin",
  version: "7.0.0",
  integrated: true,
  suites: ["AtUI", "AtForm", "AtPopup", "AtVxeGrid", "AtTiptap", "AtBlocks"]
};

// Loading
const directiveLoading = ref(false);
const showInlineLoading = ref(false);

// Tree
const treeSelected = ref<string[]>(["ui-button"]);
const treeData = [
  {
    id: "ui",
    label: "AtUI 基础套件",
    children: [
      { id: "ui-button", label: "AtButton" },
      { id: "ui-select", label: "AtSelect" }
    ]
  },
  {
    id: "biz",
    label: "业务组件",
    children: [
      { id: "biz-form", label: "AtForm" },
      { id: "biz-grid", label: "AtVxeGrid" }
    ]
  }
];
const showEmptyTree = ref(false);
</script>

<template>
  <div class="space-y-4 p-2">
    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <!-- ApiComponent & IconPicker & Tippy -->
      <Card>
        <CardHeader>
          <CardTitle>AtApiComponent / AtIconPicker / AtTippy</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="space-y-1">
            <div class="text-xs text-muted-foreground">
              AtApiComponent（当前值：{{ apiSelectVal || "未选择" }}）
            </div>
            <ApiComponent
              v-model="apiSelectVal"
              :component="ElSelectV2"
              :api="fetchApiOptions"
              class="w-full"
              placeholder="点击加载远程选项"
            />
          </div>
          <div class="space-y-1">
            <div class="text-xs text-muted-foreground">
              AtIconPicker（当前图标：{{ pickedIcon }}）
            </div>
            <IconPicker v-model="pickedIcon" prefix="ep" class="w-full" />
          </div>
          <div class="flex items-center gap-3">
            <Tippy content="自动跟随亮/暗色主题的 AtTippy 提示">
              <AtButton size="sm" variant="outline">悬停查看 AtTippy</AtButton>
            </Tippy>
            <AtEllipsisText
              class="max-w-56 text-sm"
              tooltip-when-ellipsis
              expand
            >
              这是一段很长的 AtEllipsisText 示例文本，溢出时提示并支持点击展开查看全部内容。
            </AtEllipsisText>
          </div>
        </CardContent>
      </Card>

      <!-- CountTo & Loading & JsonViewer -->
      <Card>
        <CardHeader>
          <CardTitle>AtCountTo / AtLoading / AtJsonViewer</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="flex items-center gap-4">
            <AtCountTo
              prefix="¥"
              :start-val="0"
              :end-val="countTarget"
              :decimals="2"
              :duration="1200"
              :main-style="{ fontSize: '28px', fontWeight: 700, color: 'hsl(var(--primary))' }"
            />
            <AtButton size="sm" variant="outline" @click="countTarget += 1024.5">
              增加数值
            </AtButton>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <AtButton size="sm" variant="outline" @click="directiveLoading = !directiveLoading">
              切换 v-at-loading ({{ directiveLoading }})
            </AtButton>
            <AtButton size="sm" variant="outline" @click="showInlineLoading = !showInlineLoading">
              切换组件 Loading
            </AtButton>
          </div>
          <div
            v-at-loading="directiveLoading"
            class="relative flex h-16 items-center justify-center rounded-md border border-border text-sm"
          >
            受 v-at-loading 指令控制的区域
            <Loading v-if="showInlineLoading" :spinning="showInlineLoading" />
            <Spinner v-if="false" />
          </div>
          <JsonViewer :value="jsonData" copyable boxed :expand-depth="2" />
        </CardContent>
      </Card>
    </div>

    <!-- AtCaptcha 4 种验证码 -->
    <Card>
      <CardHeader>
        <CardTitle class="flex items-center gap-2">
          AtCaptcha 人机验证套件（4 种）
          <Badge>离线 SVG 素材</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent class="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div class="space-y-2">
          <div class="text-sm font-medium">1. SliderCaptcha 滑块验证</div>
          <SliderCaptcha
            @success="() => message('滑块验证通过', { type: 'success' })"
          />
        </div>
        <div class="space-y-2">
          <div class="text-sm font-medium">2. SliderRotateCaptcha 旋转验证</div>
          <SliderRotateCaptcha
            :src="demoSvgUrl"
            @success="() => message('旋转验证通过', { type: 'success' })"
          />
        </div>
        <div class="space-y-2">
          <div class="text-sm font-medium">3. SliderTranslateCaptcha 平移拼图验证</div>
          <SliderTranslateCaptcha
            :src="demoSvgUrl"
            :canvas-width="340"
            :canvas-height="200"
            @success="() => message('平移拼图验证通过', { type: 'success' })"
          />
        </div>
        <div class="space-y-2">
          <div class="text-sm font-medium">4. PointSelectionCaptcha 点选验证</div>
          <PointSelectionCaptcha
            :captcha-image="demoSvgUrl"
            hint-text="依次点击目标文字"
            show-confirm
            :width="340"
            :height="200"
            @confirm="pts => message(`已提交 ${pts.length} 个点击点`)"
          />
        </div>
      </CardContent>
    </Card>

    <div class="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <!-- AtCropper -->
      <Card>
        <CardHeader>
          <CardTitle>AtCropper 图片裁剪（零外部依赖 Canvas）</CardTitle>
          <CardDescription class="flex gap-2">
            <AtButton size="sm" :variant="cropRatio === '1:1' ? 'default' : 'outline'" @click="cropRatio = '1:1'">1:1</AtButton>
            <AtButton size="sm" :variant="cropRatio === '16:9' ? 'default' : 'outline'" @click="cropRatio = '16:9'">16:9</AtButton>
            <AtButton size="sm" @click="doCrop">生成预览</AtButton>
          </CardDescription>
        </CardHeader>
        <CardContent class="flex flex-col items-center gap-4">
          <AtCropper
            ref="cropRef"
            :img="demoSvgUrl"
            :aspect-ratio="cropRatio"
            :width="360"
            :height="240"
          />
          <img
            v-if="cropPreview"
            :src="cropPreview"
            alt="裁剪预览"
            class="max-h-32 rounded-md border border-border"
          />
        </CardContent>
      </Card>

      <!-- AtTree -->
      <Card>
        <CardHeader class="flex flex-row items-center justify-between">
          <div>
            <CardTitle>AtTree 可勾选树形组件</CardTitle>
            <CardDescription>选中节点：{{ treeSelected.join(", ") || "无" }}</CardDescription>
          </div>
          <AtButton size="sm" variant="outline" @click="showEmptyTree = !showEmptyTree">
            {{ showEmptyTree ? "显示数据" : "查看空态" }}
          </AtButton>
        </CardHeader>
        <CardContent>
          <Tree
            v-model="treeSelected"
            :tree-data="showEmptyTree ? [] : treeData"
            label-field="label"
            value-field="id"
            multiple
            bordered
            :default-expanded-level="2"
          />
        </CardContent>
      </Card>
    </div>

    <!-- AtPage / AtColPage / AtResize -->
    <Card>
      <CardHeader>
        <CardTitle>AtColPage 双栏容器 / AtPage / AtResize</CardTitle>
      </CardHeader>
      <CardContent class="space-y-4">
        <div class="h-56 overflow-hidden rounded-md border border-border">
          <ColPage :left-width="30" :right-width="70" resizable>
            <template #left>
              <div class="h-full bg-muted/40 p-3 text-sm">
                左侧栏（可拖拽中线调宽）
              </div>
            </template>
            <div class="p-3 text-sm">右侧主内容区</div>
          </ColPage>
        </div>
        <div class="overflow-hidden rounded-md border border-border">
          <Page title="嵌入式 AtPage 示例" description="包含标题、描述与内容区">
            <div class="p-2 text-sm text-muted-foreground">
              AtPage 内容插槽
            </div>
          </Page>
        </div>
        <div class="relative h-48 overflow-hidden rounded-md border border-dashed border-border bg-muted/20">
          <AtResize
            :w="260"
            :h="100"
            :x="24"
            :y="32"
            is-active
            parent-limitation
            class="flex items-center justify-center rounded-md border border-primary/50 bg-card p-3 text-sm shadow-sm"
          >
            AtResize 可拖拽/缩放容器示例
          </AtResize>
        </div>
      </CardContent>
    </Card>
  </div>
</template>
