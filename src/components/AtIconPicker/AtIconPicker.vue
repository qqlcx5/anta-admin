<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { refDebounced } from "@vueuse/core";
import { AtIcon, Search, loadSvgIcons } from "@/components/ReIcon";

defineOptions({
  name: "AtIconPicker"
});

const props = withDefaults(
  defineProps<{
    prefix?: string;
    showPrefixSelect?: boolean;
    pageSize?: number;
    placeholder?: string;
  }>(),
  {
    prefix: "lucide",
    showPrefixSelect: true,
    pageSize: 36,
    placeholder: "请选择图标"
  }
);

const modelValue = defineModel<string>({ default: "" });
const activePrefix = ref(props.prefix);
const visible = ref(false);
const keyword = ref("");
const debouncedKeyword = refDebounced(keyword, 200);
const currentPage = ref(1);
const loading = ref(false);
const icons = ref<string[]>([]);

const prefixOptions = [
  { label: "Lucide", value: "lucide" },
  { label: "Element Plus", value: "ep" },
  { label: "Remix Icon", value: "ri" },
  { label: "本地 SVG", value: "svg" }
];

const iconCache = new Map<string, string[]>();
const pendingMap = new Map<string, Promise<string[]>>();

async function fetchIcons(prefix: string): Promise<string[]> {
  if (prefix === "svg") return loadSvgIcons();
  if (iconCache.has(prefix)) return iconCache.get(prefix)!;
  if (pendingMap.has(prefix)) return pendingMap.get(prefix)!;

  const task = fetch(`https://api.iconify.design/collection?prefix=${prefix}`)
    .then(res => res.json())
    .then(data => {
      const list: string[] = [];
      if (Array.isArray(data.uncategorized)) list.push(...data.uncategorized);
      if (data.categories) {
        Object.values<string[]>(data.categories).forEach(arr => list.push(...arr));
      }
      const unique = [...new Set(list)].map(name => `${prefix}:${name}`);
      iconCache.set(prefix, unique);
      return unique;
    })
    .catch(() => [])
    .finally(() => pendingMap.delete(prefix));

  pendingMap.set(prefix, task);
  return task;
}

async function load(prefix: string) {
  loading.value = true;
  try {
    icons.value = await fetchIcons(prefix);
  } finally {
    loading.value = false;
  }
}

watch(visible, open => {
  if (open && !icons.value.length) void load(activePrefix.value);
});
watch(
  () => props.prefix,
  p => {
    activePrefix.value = p;
  }
);
watch(activePrefix, p => {
  currentPage.value = 1;
  void load(p);
});
watch(debouncedKeyword, () => {
  currentPage.value = 1;
});

const filtered = computed(() => {
  const kw = debouncedKeyword.value.trim().toLowerCase();
  return kw ? icons.value.filter(i => i.toLowerCase().includes(kw)) : icons.value;
});

const paged = computed(() => {
  const start = (currentPage.value - 1) * props.pageSize;
  return filtered.value.slice(start, start + props.pageSize);
});

function selectIcon(name: string) {
  modelValue.value = name;
  visible.value = false;
}
</script>

<template>
  <el-popover v-model:visible="visible" trigger="click" :width="360" placement="bottom-start">
    <template #reference>
      <el-input
        v-model="modelValue"
        :placeholder="placeholder"
        clearable
        readonly
        class="cursor-pointer"
      >
        <template #append>
          <el-button class="flex-c">
            <AtIcon :icon="modelValue || 'lucide:layout-grid'" :size="16" />
          </el-button>
        </template>
      </el-input>
    </template>

    <div class="space-y-2.5">
      <div class="flex items-center gap-2">
        <el-select
          v-if="showPrefixSelect"
          v-model="activePrefix"
          size="small"
          class="w-30 shrink-0"
        >
          <el-option
            v-for="opt in prefixOptions"
            :key="opt.value"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
        <el-input
          v-model="keyword"
          placeholder="搜索图标..."
          clearable
          size="small"
          class="flex-1"
        >
          <template #prefix>
            <Search class="size-3.5 text-text_color_regular" />
          </template>
        </el-input>
      </div>

      <div
        v-loading="loading"
        class="grid max-h-56 grid-cols-6 gap-1.5 overflow-y-auto py-1"
      >
        <button
          v-for="name in paged"
          :key="name"
          type="button"
          :title="name"
          :class="[
            'flex-c h-10 rounded-md border transition-colors hover:border-primary hover:text-primary',
            modelValue === name
              ? 'border-primary bg-(--el-color-primary-light-9) text-primary'
              : 'border-(--el-border-color-lighter)'
          ]"
          @click="selectIcon(name)"
        >
          <AtIcon :icon="name" :size="18" />
        </button>
      </div>

      <div v-if="!loading && !filtered.length" class="py-6 text-center text-xs text-text_color_regular">
        暂无匹配图标
      </div>

      <el-pagination
        v-if="filtered.length > pageSize"
        v-model:current-page="currentPage"
        :page-size="pageSize"
        :total="filtered.length"
        layout="prev, pager, next"
        size="small"
        class="justify-center"
      />
    </div>
  </el-popover>
</template>
