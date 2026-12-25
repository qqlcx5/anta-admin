<script setup lang="ts">
import dayjs from "dayjs";
import { ref } from "vue";
import { AtEllipsisText } from "@/components/AtEllipsisText";

defineOptions({
  name: "EllipsisTextDemo"
});

const customContent = ref("自定义 tooltip 内容");

const changeTooltipContent = () => {
  customContent.value =
    "现在的时间是: " + dayjs().format("YYYY-MM-DD HH:mm:ss");
};
</script>

<template>
  <el-card shadow="never">
    <template #header>
      <div class="card-header">
        <span class="font-medium">
          文本省略组件（AtEllipsisText），支持单行/多行截断、仅溢出提示与点击展开
        </span>
      </div>
      <el-link
        class="mt-2"
        href="https://github.com/qqlcx5/anta-admin/blob/master/src/views/components/text.vue"
        target="_blank"
      >
        代码位置 src/views/components/text.vue
      </el-link>
    </template>

    <div class="mb-2">基础用法</div>
    <el-space wrap>
      <ul class="content">
        <li>
          <AtEllipsisText tooltip-when-ellipsis>
            测试文本，这是一个稍微有点长的文本，过长省略后，鼠标悬浮会有 tooltip 提示
          </AtEllipsisText>
          <AtEllipsisText :line="2" tooltip-when-ellipsis class="mt-2">
            测试文本，这是一个稍微有点长的文本，line 参数为 2，即两行过长省略后，鼠标悬浮会有 tooltip 提示
          </AtEllipsisText>
        </li>
      </ul>
    </el-space>

    <el-divider />

    <div class="mb-2">自定义 Tooltip 内容与点击展开</div>
    <div class="mb-2">
      <el-button @click="changeTooltipContent">
        点击切换下方 Tooltip 内容
      </el-button>
    </div>
    <el-space wrap>
      <ul class="content">
        <li>
          <AtEllipsisText expand :line="1">
            <template #tooltip>
              <div>
                <b>自定义 Tooltip 插槽：</b>
                <div>{{ customContent }}</div>
              </div>
            </template>
            点击展开写法 - 测试文本，这是一个稍微有点长的文本，点击可展开全部内容，鼠标悬浮显示自定义提示
          </AtEllipsisText>
        </li>
      </ul>
    </el-space>

    <el-divider />
    <div class="mb-2">自定义样式与多行省略</div>
    <el-space wrap>
      <ul class="content">
        <li>
          <AtEllipsisText class="text-primary text-lg font-medium" tooltip-when-ellipsis>
            测试文本，这是一个稍微有点长的文本，过长省略后，鼠标悬浮会有 tooltip 提示
          </AtEllipsisText>
        </li>
        <li class="mt-2">
          <AtEllipsisText :line="4" class="text-text_color_regular" expand>
            测试文本，这是一个非常非常长，非常非常长，非常非常长，非常非常长，非常非常长，非常非常长，非常非常长，非常非常长，非常非常长，非常非常长，非常非常长，非常非常长，非常非常长，非常非常长的文本，line 参数为 4，支持点击展开与收起
          </AtEllipsisText>
        </li>
      </ul>
    </el-space>
  </el-card>
</template>

<style lang="scss" scoped>
.content {
  width: 400px;
  padding: 15px;
  overflow: hidden;
  resize: horizontal;
  background-color: var(--el-color-info-light-9);
  border-radius: 8px;
}
</style>
