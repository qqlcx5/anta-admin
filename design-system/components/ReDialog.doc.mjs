export default {
  name: "ReDialog",
  targetName: "AtDialog",
  migrationStatus: "pending",
  category: "feedback",
  globalRegistered: true,
  path: "src/components/ReDialog",
  exports: ["ReDialog", "dialogStore", "addDialog", "closeDialog", "updateDialog", "closeAllDialog"],
  summary: "命令式全局弹窗系统（已在 src/App.vue 挂载），通过 addDialog / closeDialog 管理嵌套弹窗与确认按钮 loading。",
  props: [
    { name: "title", type: "string", default: "undefined", required: false, description: "弹窗标题（DialogOptions）" },
    { name: "width", type: "string | number", default: "\"50%\"", required: false, description: "弹窗宽度" },
    { name: "fullscreen", type: "boolean", default: "false", required: false, description: "是否默认全屏" },
    { name: "fullscreenIcon", type: "boolean", default: "false", required: false, description: "是否显示全屏切换图标" },
    { name: "hideFooter", type: "boolean", default: "false", required: false, description: "是否隐藏底部操作区" },
    { name: "sureBtnLoading", type: "boolean", default: "false", required: false, description: "点击确定后是否展示 loading" },
    { name: "contentRenderer", type: "({ options, index }) => VNode | Component", default: "undefined", required: false, description: "内容渲染函数" },
    { name: "headerRenderer", type: "({ close, titleId, titleClass }) => VNode | Component", default: "undefined", required: false, description: "自定义头部渲染函数" },
    { name: "beforeSure", type: "(done, { options, index, closeLoading }) => void", default: "undefined", required: false, description: "确定按钮拦截回调" },
    { name: "closeCallBack", type: "({ options, index, args }) => void", default: "undefined", required: false, description: "关闭回调" }
  ],
  events: [],
  slots: [],
  imperativeApi: [
    { name: "addDialog(options)", description: "打开一个新弹窗，支持嵌套与 openDelay" },
    { name: "closeDialog(options, index, args?)", description: "关闭指定索引的弹窗" },
    { name: "updateDialog(value, key = \"title\", index = 0)", description: "动态更新弹窗属性" },
    { name: "closeAllDialog()", description: "清空并关闭全部弹窗" }
  ],
  tokens: [".anta-dialog", ".anta-dialog-svg", "var(--el-color-info)"],
  a11y: "支持 ESC 关闭与 ElDialog 内置焦点管理；全屏与关闭图标需确保 aria-label。",
  do: ["CRUD 新增/编辑弹框优先采用 addDialog + 表单子组件模式", "提交前在 beforeSure 内校验表单后再调用 done()"],
  dont: ["不要在业务页重复挂载多个 <ReDialog /> 实例", "不要绕过 closeDialog 直接 splice dialogStore"],
  example: `<script setup lang="ts">
import { h } from "vue";
import { addDialog } from "@/components/ReDialog";

function openForm() {
  addDialog({
    title: "新增配置",
    width: "480px",
    contentRenderer: () => h("p", "在此渲染表单组件"),
    beforeSure: done => done()
  });
}
</script>

<template>
  <el-button type="primary" @click="openForm">打开弹窗</el-button>
</template>`
};
