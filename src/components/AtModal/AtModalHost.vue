<script setup lang="tsx">
import { ref } from "vue";
import { ElButton } from "element-plus";
import AtModal from "./AtModal.vue";
import {
  closeModal,
  modalStore,
  type ModalButtonProps,
  type ModalOptions
} from "./imperative";

defineOptions({
  name: "AtModalHost"
});

const loadingMap = ref<Record<number, boolean>>({});

function onCancel(opt: ModalOptions, index: number) {
  const done = () => closeModal(opt, index, { command: "cancel" });
  if (opt.beforeCancel) opt.beforeCancel(done, { options: opt, index });
  else done();
}

function onConfirm(opt: ModalOptions, index: number) {
  const id = opt._id!;
  const closeLoading = () => {
    loadingMap.value[id] = false;
  };
  const done = () => {
    closeLoading();
    closeModal(opt, index, { command: "sure" });
  };
  if (opt.sureBtnLoading) loadingMap.value[id] = true;
  if (opt.beforeSure) opt.beforeSure(done, { options: opt, index, closeLoading });
  else done();
}

function handleBtn(btn: ModalButtonProps, btnIdx: number, opt: ModalOptions, index: number) {
  btn.btnClick?.({ dialog: { options: opt, index }, button: { btn, index: btnIdx } });
}
</script>

<template>
  <AtModal
    v-for="(opt, index) in modalStore"
    :key="opt._id ?? index"
    v-model="opt.visible"
    :title="opt.title"
    :width="opt.width ?? '50%'"
    :class="opt.class"
    :draggable="opt.draggable"
    :fullscreen="opt.fullscreen"
    :fullscreen-icon="opt.fullscreenIcon"
    :centered="opt.center ?? opt.alignCenter ?? true"
    :show-close="opt.showClose ?? true"
    :modal="opt.modal ?? true"
    :hide-header="opt.hideHeader"
    :hide-footer="opt.hideFooter"
    :close-on-click-modal="opt.closeOnClickModal ?? true"
    :close-on-press-escape="opt.closeOnPressEscape ?? true"
    :cancel-text="opt.cancelText ?? '取消'"
    :confirm-text="opt.confirmText ?? '确定'"
    :confirm-loading="loadingMap[opt._id!]"
    @open="opt.open?.({ options: opt, index })"
    @cancel="onCancel(opt, index)"
    @confirm="onConfirm(opt, index)"
    @closed="closeModal(opt, index, { command: 'close' })"
  >
    <template v-if="opt.headerRenderer" #header="{ close }">
      <component
        :is="
          opt.headerRenderer({
            close,
            titleId: `at-modal-${opt._id}`,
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
  </AtModal>
</template>
