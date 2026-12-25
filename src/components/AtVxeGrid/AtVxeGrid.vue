<script setup lang="ts">
import { computed, reactive, ref, useAttrs } from "vue";
import type { VxeGridInstance, VxeGridProps } from "vxe-table";
import { AtForm, type AtFormField } from "@/components/AtForm";

defineOptions({
  name: "AtVxeGrid",
  inheritAttrs: false
});

const props = withDefaults(
  defineProps<{
    title?: string;
    columns?: VxeGridProps["columns"];
    data?: any[];
    height?: number | string;
    searchSchema?: AtFormField[];
    /** 异步代理查询函数，传入时自动启用分页与工具栏刷新 */
    proxyQuery?: (params: {
      page: { currentPage: number; pageSize: number };
      form: Record<string, any>;
    }) => Promise<{ items: any[]; total: number }>;
    pager?: boolean;
    pageSize?: number;
    pageSizes?: number[];
    toolbar?: boolean;
    treeConfig?: VxeGridProps["treeConfig"];
    scrollY?: VxeGridProps["scrollY"];
  }>(),
  {
    title: "",
    columns: () => [],
    data: () => [],
    height: 480,
    searchSchema: () => [],
    proxyQuery: undefined,
    pager: false,
    pageSize: 10,
    pageSizes: () => [10, 20, 50],
    toolbar: true,
    treeConfig: undefined,
    scrollY: undefined
  }
);

const attrs = useAttrs();
const gridRef = ref<VxeGridInstance>();
const searchModel = reactive<Record<string, any>>({});

const gridOptions = computed<VxeGridProps>(() => {
  const base: VxeGridProps = {
    height: props.height,
    showOverflow: true,
    border: false,
    round: true,
    columnConfig: { resizable: true },
    rowConfig: { isHover: true },
    columns: props.columns,
    treeConfig: props.treeConfig,
    scrollY: props.scrollY,
    toolbarConfig: props.toolbar
      ? {
          refresh: Boolean(props.proxyQuery),
          zoom: true,
          custom: true,
          slots: props.title ? { buttons: "toolbar_buttons" } : undefined
        }
      : undefined,
    pagerConfig: props.pager
      ? { pageSize: props.pageSize, pageSizes: props.pageSizes }
      : { enabled: false },
    ...attrs
  };

  if (props.proxyQuery) {
    base.proxyConfig = {
      autoLoad: true,
      response: { result: "items", total: "total", list: "items" },
      ajax: {
        query: ({ page }) =>
          props.proxyQuery!({
            page: { currentPage: page.currentPage, pageSize: page.pageSize },
            form: { ...searchModel }
          })
      }
    };
  } else {
    base.data = props.data;
  }
  return base;
});

function reload() {
  gridRef.value?.commitProxy("query");
}

function handleSearch() {
  gridRef.value?.commitProxy("reload");
}

function handleReset() {
  Object.keys(searchModel).forEach(k => {
    delete searchModel[k];
  });
  handleSearch();
}

defineExpose({
  gridRef,
  reload,
  search: handleSearch
});
</script>

<template>
  <div class="space-y-3">
    <div
      v-if="searchSchema.length"
      class="rounded-md border border-(--el-border-color-light) bg-bg_color p-4 pb-1"
    >
      <AtForm
        v-model="searchModel"
        :schema="searchSchema"
        inline
        collapsible
        submit-text="搜索"
        @submit="handleSearch"
        @reset="handleReset"
      />
    </div>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template v-if="title" #toolbar_buttons>
        <span class="text-sm font-medium text-text_color_primary">
          {{ title }}
        </span>
      </template>
      <template v-for="(_, name) in $slots" :key="name" #[name]="slotProps">
        <slot :name="name" v-bind="slotProps" />
      </template>
    </vxe-grid>
  </div>
</template>
