<script setup lang="ts">
import { h, reactive, ref } from "vue";
import type { FormInstance } from "element-plus";
import { PureTableBar } from "@/components/RePureTableBar";
import { addDialog } from "@/components/ReDialog";
import { useRenderIcon } from "@/components/ReIcon";
import EditForm from "./form.vue";

defineOptions({
  name: "AntaListCrudTemplate"
});

interface RowItem {
  id: number;
  name: string;
  code: string;
  status: 0 | 1;
  updatedAt: string;
}

const searchFormRef = ref<FormInstance>();
const loading = ref(false);
const query = reactive({
  keyword: "",
  status: ""
});

const pagination = reactive({
  total: 2,
  pageSize: 10,
  currentPage: 1,
  background: true
});

const dataList = ref<RowItem[]>([
  {
    id: 1,
    name: "示例记录 A",
    code: "ANTA-001",
    status: 1,
    updatedAt: "2026-12-26 09:00:00"
  },
  {
    id: 2,
    name: "示例记录 B",
    code: "ANTA-002",
    status: 0,
    updatedAt: "2026-12-26 10:30:00"
  }
]);

const columns = [
  { label: "ID", prop: "id", width: 80 },
  { label: "名称", prop: "name", minWidth: 160 },
  { label: "编码", prop: "code", minWidth: 140 },
  { label: "状态", slot: "status", width: 100 },
  { label: "更新时间", prop: "updatedAt", minWidth: 170 },
  { label: "操作", fixed: "right", width: 160, slot: "operation" }
];

async function onSearch() {
  loading.value = true;
  try {
    // 替换为实际 API 请求
  } finally {
    loading.value = false;
  }
}

function resetSearch() {
  searchFormRef.value?.resetFields();
  onSearch();
}

function openEditor(row?: RowItem) {
  const formRef = ref<InstanceType<typeof EditForm>>();
  const initialData = {
    name: row?.name ?? "",
    code: row?.code ?? "",
    status: row?.status ?? 1
  };
  addDialog({
    title: row ? "编辑记录" : "新增记录",
    width: "480px",
    contentRenderer: () => h(EditForm, { ref: formRef, initialData }),
    beforeSure: async done => {
      const valid = await formRef.value?.validate();
      if (!valid) return;
      // 提交 formRef.value?.getValues() 到后端 API
      done();
      onSearch();
    }
  });
}

function handleDelete(_row: RowItem) {
  // 调用删除接口后刷新列表
  onSearch();
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <el-form
      ref="searchFormRef"
      :inline="true"
      :model="query"
      class="bg-bg_color w-full rounded-md px-5 pt-4"
    >
      <el-form-item label="关键词" prop="keyword">
        <el-input
          v-model="query.keyword"
          placeholder="请输入名称或编码"
          clearable
          class="w-48!"
        />
      </el-form-item>
      <el-form-item label="状态" prop="status">
        <el-select
          v-model="query.status"
          placeholder="全部"
          clearable
          class="w-36!"
        >
          <el-option label="启用" :value="1" />
          <el-option label="停用" :value="0" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button
          type="primary"
          :icon="useRenderIcon('ri:search-line')"
          :loading="loading"
          @click="onSearch"
        >
          查询
        </el-button>
        <el-button
          :icon="useRenderIcon('ep:refresh')"
          @click="resetSearch"
        >
          重置
        </el-button>
      </el-form-item>
    </el-form>

    <PureTableBar title="数据列表" :columns="columns" @refresh="onSearch">
      <template #buttons>
        <Auth value="btn_add">
          <el-button
            type="primary"
            :icon="useRenderIcon('ri:add-circle-line')"
            @click="openEditor()"
          >
            新增
          </el-button>
        </Auth>
      </template>

      <template #default="{ size, dynamicColumns }">
        <pure-table
          :size="size"
          :loading="loading"
          :data="dataList"
          :columns="dynamicColumns"
          :pagination="pagination"
          adaptive
          row-key="id"
          @page-size-change="onSearch"
          @page-current-change="onSearch"
        >
          <template #status="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'info'">
              {{ row.status === 1 ? "启用" : "停用" }}
            </el-tag>
          </template>
          <template #operation="{ row }">
            <el-button
              link
              type="primary"
              :icon="useRenderIcon('ep:edit-pen')"
              @click="openEditor(row)"
            >
              编辑
            </el-button>
            <el-popconfirm
              title="确认删除该记录吗？"
              @confirm="handleDelete(row)"
            >
              <template #reference>
                <el-button
                  link
                  type="danger"
                  :icon="useRenderIcon('ep:delete')"
                >
                  删除
                </el-button>
              </template>
            </el-popconfirm>
          </template>
        </pure-table>
      </template>
    </PureTableBar>
  </div>
</template>
