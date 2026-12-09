<script setup lang="ts">
import { computed } from 'vue'
import { marked } from 'marked'
import { sanitizeHtml } from '@/utils/markdown'

/**
 * 聊天气泡内的 AI 消息 Markdown 渲染。
 * breaks: true —— 对话场景单个换行通常就表示换行，而非 markdown 的软换行；
 * 流式输出时随 content 增长重解析，未闭合语法按原样显示（与常见渲染器一致）。
 */
const props = defineProps<{ content: string }>()

const html = computed(() => sanitizeHtml(marked.parse(props.content, { breaks: true }) as string))
</script>

<template>
  <!-- v-html 直出：内容来自内部 AI 服务，与项目其他 markdown 渲染口径一致 -->
  <div class="chat-md" v-html="html"></div>
</template>

<style scoped>
/* 气泡继承了 pre-wrap，markdown 产出的块级元素间的换行会显示成空行，这里改回 normal */
.chat-md {
  white-space: normal;
}

.chat-md :deep(p) {
  margin: 0 0 10px;
}

.chat-md :deep(p:last-child) {
  margin-bottom: 0;
}

.chat-md :deep(h1),
.chat-md :deep(h2),
.chat-md :deep(h3),
.chat-md :deep(h4),
.chat-md :deep(h5),
.chat-md :deep(h6) {
  margin: 14px 0 8px;
  font-weight: 600;
  line-height: 1.4;
}

.chat-md :deep(h1) {
  font-size: 1.35em;
}

.chat-md :deep(h2) {
  font-size: 1.25em;
}

.chat-md :deep(h3) {
  font-size: 1.12em;
}

.chat-md :deep(h4),
.chat-md :deep(h5),
.chat-md :deep(h6) {
  font-size: 1em;
}

.chat-md :deep(h1:first-child),
.chat-md :deep(h2:first-child),
.chat-md :deep(h3:first-child) {
  margin-top: 0;
}

.chat-md :deep(ul),
.chat-md :deep(ol) {
  margin: 0 0 10px;
  padding-left: 22px;
}

.chat-md :deep(li) {
  margin: 3px 0;
}

.chat-md :deep(code) {
  padding: 2px 7px;
  border-radius: 6px;
  background: rgba(118, 128, 145, 0.12);
  font-family: 'Consolas', 'Monaco', monospace;
  font-size: 0.92em;
}

.chat-md :deep(pre) {
  margin: 0 0 10px;
  padding: 13px 16px;
  border-radius: 12px;
  background: #f5f7fa;
  border: 1px solid rgba(118, 128, 145, 0.16);
  overflow-x: auto;
  line-height: 1.6;
}

.chat-md :deep(pre code) {
  padding: 0;
  background: none;
  font-size: 13px;
}

.chat-md :deep(blockquote) {
  margin: 0 0 10px;
  padding: 6px 14px;
  border-left: 3px solid rgba(65, 118, 230, 0.35);
  border-radius: 0 10px 10px 0;
  background: rgba(65, 118, 230, 0.05);
  opacity: 0.9;
}

.chat-md :deep(table) {
  display: block;
  margin: 0 0 10px;
  border-collapse: collapse;
  overflow-x: auto;
  border-radius: 10px;
}

.chat-md :deep(th),
.chat-md :deep(td) {
  border: 1px solid rgba(118, 128, 145, 0.28);
  padding: 7px 13px;
  text-align: left;
}

.chat-md :deep(th) {
  background: rgba(118, 128, 145, 0.08);
  font-weight: 600;
}

.chat-md :deep(tr:first-child th:first-child) {
  border-top-left-radius: 10px;
}

.chat-md :deep(tr:first-child th:last-child) {
  border-top-right-radius: 10px;
}

.chat-md :deep(a) {
  color: var(--ds-brand, #4176e6);
  text-decoration: none;
}

.chat-md :deep(a:hover) {
  text-decoration: underline;
}

.chat-md :deep(img) {
  max-width: 100%;
  border-radius: 8px;
}

.chat-md :deep(hr) {
  border: none;
  border-top: 1px solid rgba(118, 128, 145, 0.3);
  margin: 14px 0;
}
</style>
