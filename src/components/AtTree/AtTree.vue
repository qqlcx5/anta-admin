<script setup lang="ts">
import { ref, watch } from "vue";
import type { ElTree } from "element-plus";

defineOptions({
  name: "AtTree"
});

const props = withDefaults(
  defineProps<{
    data: any[];
    nodeKey?: string;
    labelKey?: string;
    childrenKey?: string;
    showCheckbox?: boolean;
    searchable?: boolean;
    defaultExpandAll?: boolean;
    checkStrictly?: boolean;
    placeholder?: string;
  }>(),
  {
    data: () => [],
    nodeKey: "id",
    labelKey: "label",
    childrenKey: "children",
    showCheckbox: true,
    searchable: true,
    defaultExpandAll: true,
    checkStrictly: false,
    placeholder: "搜索节点..."
  }
);

const checkedKeys = defineModel<Array<string | number>>({ default: () => [] });
const treeRef = ref<InstanceType<typeof ElTree>>();
const keyword = ref("");

watch(keyword, val => {
  treeRef.value?.filter(val);
});

function filterNode(value: string, data: Record<string, any>) {
  if (!value) return true;
  return String(data[props.labelKey] ?? "")
    .toLowerCase()
    .includes(value.toLowerCase());
}

function handleCheck() {
  if (!treeRef.value) return;
  checkedKeys.value = treeRef.value.getCheckedKeys(false) as Array<string | number>;
}

function setAllExpanded(expanded: boolean) {
  const nodes = (treeRef.value as any)?.store?.nodesMap ?? {};
  Object.values<any>(nodes).forEach(node => {
    node.expanded = expanded;
  });
}

function setAllChecked(checked: boolean) {
  if (!treeRef.value) return;
  if (checked) {
    const keys: Array<string | number> = [];
    const walk = (list: any[]) => {
      list.forEach(item => {
        keys.push(item[props.nodeKey]);
        if (item[props.childrenKey]?.length) walk(item[props.childrenKey]);
      });
    };
    walk(props.data);
    treeRef.value.setCheckedKeys(keys);
    checkedKeys.value = keys;
  } else {
    treeRef.value.setCheckedKeys([]);
    checkedKeys.value = [];
  }
}

defineExpose({ treeRef, setAllExpanded, setAllChecked });
</script>

<template>
  <div class="space-y-3 rounded-md border border-(--el-border-color-light) bg-bg_color p-3">
    <div v-if="searchable || showCheckbox" class="flex flex-wrap items-center gap-2">
      <el-input
        v-if="searchable"
        v-model="keyword"
        :placeholder="placeholder"
        clearable
        size="small"
        class="flex-1"
      />
      <el-button size="small" @click="setAllExpanded(true)">展开</el-button>
      <el-button size="small" @click="setAllExpanded(false)">折叠</el-button>
      <el-button v-if="showCheckbox" size="small" @click="setAllChecked(true)">全选</el-button>
      <el-button v-if="showCheckbox" size="small" @click="setAllChecked(false)">清空</el-button>
    </div>

    <el-tree
      v-if="data.length"
      ref="treeRef"
      :data="data"
      :node-key="nodeKey"
      :props="{ label: labelKey, children: childrenKey }"
      :show-checkbox="showCheckbox"
      :default-expand-all="defaultExpandAll"
      :default-checked-keys="checkedKeys"
      :check-strictly="checkStrictly"
      :filter-node-method="filterNode"
      @check="handleCheck"
    />
    <el-empty v-else description="暂无数据" :image-size="64" />
  </div>
</template>
