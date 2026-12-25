<script setup lang="ts">
import { onBeforeUnmount, watch } from "vue";
import { ElMessageBox } from "element-plus";
import { EditorContent, useEditor } from "@tiptap/vue-3";
import StarterKit from "@tiptap/starter-kit";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import Placeholder from "@tiptap/extension-placeholder";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyle } from "@tiptap/extension-text-style";
import { AtIcon } from "@/components/ReIcon";

defineOptions({
  name: "AtTiptap"
});

const props = withDefaults(
  defineProps<{
    placeholder?: string;
    readonly?: boolean;
    minHeight?: string;
  }>(),
  {
    placeholder: "请输入内容...",
    readonly: false,
    minHeight: "220px"
  }
);

const modelValue = defineModel<string>({ default: "" });

const editor = useEditor({
  content: modelValue.value,
  editable: !props.readonly,
  extensions: [
    StarterKit,
    Highlight,
    Image,
    TextStyle,
    Link.configure({ openOnClick: false }),
    Placeholder.configure({ placeholder: props.placeholder }),
    TextAlign.configure({ types: ["heading", "paragraph"] })
  ],
  onUpdate({ editor: e }) {
    modelValue.value = e.getHTML();
  }
});

watch(modelValue, val => {
  if (editor.value && val !== editor.value.getHTML()) {
    editor.value.commands.setContent(val ?? "", { emitUpdate: false });
  }
});

watch(
  () => props.readonly,
  ro => editor.value?.setEditable(!ro)
);

onBeforeUnmount(() => editor.value?.destroy());

async function setLink() {
  if (!editor.value) return;
  try {
    const { value } = await ElMessageBox.prompt("请输入链接地址", "插入链接", {
      inputValue: editor.value.getAttributes("link").href || "https://"
    });
    if (value) editor.value.chain().focus().setLink({ href: value }).run();
    else editor.value.chain().focus().unsetLink().run();
  } catch {
    // 取消输入
  }
}

async function insertImage() {
  if (!editor.value) return;
  try {
    const { value } = await ElMessageBox.prompt("请输入图片 URL", "插入图片");
    if (value) editor.value.chain().focus().setImage({ src: value }).run();
  } catch {
    // 取消输入
  }
}

const actions = [
  { key: "bold", tip: "加粗", icon: "ri:bold", run: () => editor.value?.chain().focus().toggleBold().run(), active: () => editor.value?.isActive("bold") },
  { key: "italic", tip: "斜体", icon: "ri:italic", run: () => editor.value?.chain().focus().toggleItalic().run(), active: () => editor.value?.isActive("italic") },
  { key: "strike", tip: "删除线", icon: "ri:strikethrough", run: () => editor.value?.chain().focus().toggleStrike().run(), active: () => editor.value?.isActive("strike") },
  { key: "highlight", tip: "高亮", icon: "ri:mark-pen-line", run: () => editor.value?.chain().focus().toggleHighlight().run(), active: () => editor.value?.isActive("highlight") },
  { key: "h2", tip: "标题 2", icon: "ri:h-2", run: () => editor.value?.chain().focus().toggleHeading({ level: 2 }).run(), active: () => editor.value?.isActive("heading", { level: 2 }) },
  { key: "bullet", tip: "无序列表", icon: "ri:list-unordered", run: () => editor.value?.chain().focus().toggleBulletList().run(), active: () => editor.value?.isActive("bulletList") },
  { key: "ordered", tip: "有序列表", icon: "ri:list-ordered", run: () => editor.value?.chain().focus().toggleOrderedList().run(), active: () => editor.value?.isActive("orderedList") },
  { key: "quote", tip: "引用", icon: "ri:double-quotes-l", run: () => editor.value?.chain().focus().toggleBlockquote().run(), active: () => editor.value?.isActive("blockquote") },
  { key: "code", tip: "代码块", icon: "ri:code-box-line", run: () => editor.value?.chain().focus().toggleCodeBlock().run(), active: () => editor.value?.isActive("codeBlock") },
  { key: "left", tip: "左对齐", icon: "ri:align-left", run: () => editor.value?.chain().focus().setTextAlign("left").run(), active: () => editor.value?.isActive({ textAlign: "left" }) },
  { key: "center", tip: "居中", icon: "ri:align-center", run: () => editor.value?.chain().focus().setTextAlign("center").run(), active: () => editor.value?.isActive({ textAlign: "center" }) },
  { key: "link", tip: "链接", icon: "ri:link", run: setLink, active: () => editor.value?.isActive("link") },
  { key: "image", tip: "图片", icon: "ri:image-add-line", run: insertImage, active: () => false },
  { key: "undo", tip: "撤销", icon: "ri:arrow-go-back-line", run: () => editor.value?.chain().focus().undo().run(), active: () => false },
  { key: "redo", tip: "重做", icon: "ri:arrow-go-forward-line", run: () => editor.value?.chain().focus().redo().run(), active: () => false }
];
</script>

<template>
  <div class="overflow-hidden rounded-md border border-(--el-border-color-light) bg-bg_color">
    <div
      v-if="!readonly && editor"
      class="flex flex-wrap items-center gap-1 border-b border-(--el-border-color-light) bg-(--el-fill-color-lighter) p-1.5"
    >
      <el-tooltip v-for="item in actions" :key="item.key" :content="item.tip" placement="top">
        <button
          type="button"
          :class="[
            'flex-c size-7 rounded-sm transition-colors hover:bg-(--el-fill-color)',
            item.active() ? 'bg-(--el-color-primary-light-9) text-primary' : 'text-text_color_regular'
          ]"
          @click="item.run"
        >
          <AtIcon :icon="item.icon" :size="15" />
        </button>
      </el-tooltip>
    </div>
    <EditorContent
      :editor="editor"
      class="at-tiptap-content p-3 text-sm text-text_color_primary"
      :style="{ minHeight }"
    />
  </div>
</template>

<style scoped>
:deep(.ProseMirror) {
  min-height: inherit;
  outline: none;
}

:deep(.ProseMirror p.is-editor-empty:first-child::before) {
  float: left;
  height: 0;
  color: var(--el-text-color-placeholder);
  pointer-events: none;
  content: attr(data-placeholder);
}

:deep(.ProseMirror blockquote) {
  padding-left: 12px;
  color: var(--el-text-color-secondary);
  border-left: 3px solid var(--el-border-color);
}

:deep(.ProseMirror pre) {
  padding: 10px 12px;
  overflow-x: auto;
  background: var(--el-fill-color-light);
  border-radius: 6px;
}

:deep(.ProseMirror ul) {
  padding-left: 20px;
  list-style: disc;
}

:deep(.ProseMirror ol) {
  padding-left: 20px;
  list-style: decimal;
}
</style>
