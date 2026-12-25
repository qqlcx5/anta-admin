<script setup lang="ts">
import { ref } from "vue";
import { ElButton } from "element-plus";
import AtDrawer from "./AtDrawer.vue";
import {
  closeDrawer,
  drawerStore,
  type DrawerButtonProps,
  type DrawerOptions
} from "./imperative";

defineOptions({
  name: "AtDrawerHost"
});

const loadingMap = ref<Record<number, boolean>>({});

function onCancel(opt: DrawerOptions, index: number) {
  const done = () => closeDrawer(opt, index, { command: "cancel" });
  if (opt.beforeCancel) opt.beforeCancel(done, { options: opt, index });
  else done();
}

function onConfirm(opt: DrawerOptions, index: number) {
  const id = opt._id!;
  const closeLoading = () => {
    loadingMap.value[id] = false;
  };
  const done = () => {
    closeLoading();
    closeDrawer(opt, index, { command: "sure" });
  };
  if (opt.sureBtnLoading) loadingMap.value[id] = true;
  if (opt.beforeSure) opt.beforeSure(done, { options: opt, index, closeLoading });
  else done();
}

function handleBtn(btn: DrawerButtonProps, btnIdx: number, opt: DrawerOptions, index: number) {
  btn.btnClick?.({ drawer: { options: opt, index }, button: { btn, index: btnIdx } });
}
</script>

<template>
  <AtDrawer
    v-for="(opt, index) in drawerStore"
    :key="opt._id ?? index"
    v-model="opt.visible"
    :title="opt.title"
    :size="opt.size ?? '35%'"
    :direction="opt.direction ?? 'rtl'"
    :class="opt.class"
    :modal="opt.modal ?? true"
    :hide-header="opt.hideHeader"
    :hide-footer="opt.hideFooter"
    :show-close="opt.showClose ?? true"
    :close-on-click-modal="opt.closeOnClickModal ?? true"
    :close-on-press-escape="opt.closeOnPressEscape ?? true"
    :cancel-text="opt.cancelText ?? '取消'"
    :confirm-text="opt.confirmText ?? '确定'"
    :confirm-loading="loadingMap[opt._id!]"
    @open="opt.open?.({ options: opt, index })"
    @cancel="onCancel(opt, index)"
    @confirm="onConfirm(opt, index)"
    @closed="closeDrawer(opt, index, { command: 'close' })"
  >
    <template v-if="opt.headerRenderer" #header="{ close }">
      <component
        :is="
          opt.headerRenderer({
            close,
            titleId: `at-drawer-${opt._id}`,
            titleClass: 'text-base font-semibold'
          })
        "
      />
    </template>

    <component
      :is="opt.contentRenderer({ options: opt, index })"
      v-if="opt.contentRenderer"
    />

    <template v-if="opt.footerRenderer || opt.footerButtons?.length" #footer>
      <component
        :is="opt.footerRenderer({ options: opt, index })"
        v-if="opt.footerRenderer"
      />
      <div v-else class="flex justify-end gap-2">
        <ElButton
          v-for="(btn, btnIdx) in opt.footerButtons"
          :key="btnIdx"
          v-bind="{ ...btn, btnClick: undefined, label: undefined }"
          @click="handleBtn(btn, btnIdx, opt, index)"
        >
          {{ btn.label }}
        </ElButton>
      </div>
    </template>
  </AtDrawer>
</template>
