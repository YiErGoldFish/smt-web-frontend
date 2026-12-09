<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useChatStore } from '@/stores/chat'
import type { ChatQuestion } from '@/types/chat'

/**
 * ask_user 提问卡片：选项 chips + 可选自由输入。
 * 提交调 store.answerQuestion，成功后后端沿原 SSE 流继续生成。
 */
const props = defineProps<{ question: ChatQuestion }>()

const chatStore = useChatStore()

const selected = ref<string[]>([])
const freeText = ref('')
const submitting = ref(false)

const locked = computed(
  () => !!props.question.answered || !!props.question.expired || submitting.value,
)

const canSubmit = computed(
  () =>
    !locked.value &&
    (selected.value.length > 0 || freeText.value.trim().length > 0),
)

// 到点自动置灰：后端超时后会自行继续，卡片不应继续诱导用户提交
let expiryTimer: number | undefined
function stopExpiryTimer() {
  if (expiryTimer !== undefined) {
    window.clearInterval(expiryTimer)
    expiryTimer = undefined
  }
}
onMounted(() => {
  expiryTimer = window.setInterval(() => {
    // 已回复/已失效后没必要继续每秒轮询
    if (props.question.answered || props.question.expired) {
      stopExpiryTimer()
      return
    }
    if (Date.now() > props.question.expiresAt) {
      props.question.expired = true
      stopExpiryTimer()
    }
  }, 1000)
})
onUnmounted(stopExpiryTimer)

function toggle(option: string) {
  if (locked.value) return
  if (props.question.multiSelect) {
    const index = selected.value.indexOf(option)
    if (index > -1) selected.value.splice(index, 1)
    else selected.value.push(option)
  } else {
    selected.value = selected.value[0] === option ? [] : [option]
  }
}

async function submit() {
  if (!canSubmit.value) return
  const picked = selected.value.join('、')
  const text = freeText.value.trim()
  const answer = picked && text ? `${picked}；${text}` : picked || text
  submitting.value = true
  try {
    await chatStore.answerQuestion(props.question, answer)
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div
    class="ask"
    :class="{ 'ask--done': question.answered, 'ask--expired': question.expired }"
  >
    <div class="ask__head">
      <span class="ask__badge">
        <i
          class="fas"
          :class="
            question.answered
              ? 'fa-check'
              : question.expired
                ? 'fa-hourglass-end'
                : 'fa-comment-dots'
          "
        ></i>
      </span>
      <span class="ask__label">{{
        question.answered ? '已回复' : question.expired ? '提问已失效' : '等待你的回答'
      }}</span>
    </div>

    <p class="ask__question">{{ question.content }}</p>

    <div v-if="question.options.length" class="ask__options">
      <button
        v-for="option in question.options"
        :key="option"
        type="button"
        class="ask__option"
        :class="{ 'ask__option--active': selected.includes(option) }"
        :disabled="locked"
        @click="toggle(option)"
      >
        {{ option }}
      </button>
    </div>

    <p v-if="question.answered" class="ask__answer">你的回答：{{ question.answer }}</p>
    <p v-else-if="question.expired" class="ask__answer ask__answer--muted">
      回答超时或对话已停止，此问题不再接收回答。
    </p>
    <div v-else class="ask__input">
      <input
        v-if="question.allowFreeText || !question.options.length"
        v-model="freeText"
        class="ask__text"
        :placeholder="question.options.length ? '补充说明（可选）' : '输入你的回答…'"
        @keydown.enter.prevent="submit"
      />
      <button
        type="button"
        class="ask__submit"
        :disabled="!canSubmit"
        @click="submit"
      >
        {{ submitting ? '提交中…' : '提交' }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.ask {
  margin-top: 10px;
  padding: 12px 14px 13px;
  border: 1px solid rgba(65, 118, 230, 0.22);
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(238, 244, 255, 0.9) 0%, #ffffff 70%);
  box-shadow: 0 6px 18px rgba(65, 118, 230, 0.08);
}

.ask--done {
  border-color: rgba(34, 160, 92, 0.28);
  background: linear-gradient(180deg, rgba(236, 250, 242, 0.9) 0%, #ffffff 70%);
  box-shadow: none;
}

.ask--expired {
  border-color: var(--ds-border, #e5e8ef);
  background: var(--ds-surface-sub, #f7f8fb);
  box-shadow: none;
  opacity: 0.85;
}

.ask__head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.ask__badge {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 999px;
  background: rgba(65, 118, 230, 0.12);
  color: var(--ds-brand, #4176e6);
  font-size: 11px;
}

.ask--done .ask__badge {
  background: rgba(34, 160, 92, 0.12);
  color: #22a05c;
}

.ask--expired .ask__badge {
  background: rgba(118, 128, 145, 0.12);
  color: #8a93a5;
}

.ask__label {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.2px;
  color: var(--ds-brand, #4176e6);
}

.ask--done .ask__label {
  color: #22a05c;
}

.ask--expired .ask__label {
  color: #8a93a5;
}

.ask__question {
  margin: 8px 0 10px;
  font-size: 14px;
  line-height: 1.55;
  color: var(--ds-text, #1f2329);
}

.ask__options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.ask__option {
  padding: 6px 13px;
  border: 1px solid var(--ds-border, #e5e8ef);
  border-radius: 999px;
  background: #fff;
  font-size: 13px;
  color: var(--ds-text, #1f2329);
  cursor: pointer;
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    color 0.15s ease,
    transform 0.15s ease;
}

.ask__option:hover:not(:disabled) {
  border-color: var(--ds-brand, #4176e6);
  color: var(--ds-brand, #4176e6);
  transform: translateY(-1px);
}

.ask__option--active {
  border-color: var(--ds-brand, #4176e6);
  background: var(--ds-brand, #4176e6);
  color: #fff;
}

.ask__option:disabled {
  cursor: default;
  opacity: 0.55;
}

.ask__input {
  display: flex;
  gap: 8px;
  margin-top: 11px;
}

.ask__text {
  flex: 1;
  min-width: 0;
  padding: 7px 12px;
  border: 1px solid var(--ds-border, #e5e8ef);
  border-radius: 999px;
  background: #fff;
  font-size: 13px;
  color: var(--ds-text, #1f2329);
  outline: none;
  transition: border-color 0.15s ease, box-shadow 0.15s ease;
}

.ask__text:focus {
  border-color: var(--ds-brand, #4176e6);
  box-shadow: 0 0 0 3px rgba(65, 118, 230, 0.12);
}

.ask__submit {
  flex: none;
  padding: 7px 18px;
  border: none;
  border-radius: 999px;
  background: var(--ds-brand, #4176e6);
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.ask__submit:hover:not(:disabled) {
  transform: translateY(-1px);
}

.ask__submit:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.ask__answer {
  margin: 10px 0 0;
  font-size: 13px;
  color: var(--ds-text, #1f2329);
  word-break: break-word;
}

.ask__answer--muted {
  color: #8a93a5;
}
</style>
