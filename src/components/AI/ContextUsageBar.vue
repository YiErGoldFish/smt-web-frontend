<script setup lang="ts">
import { computed } from 'vue'
import { useChatStore } from '@/stores/chat'

/**
 * 上下文占用胶囊 + 截断续写提醒
 *
 * 数据来自 store：currentSession.context_usage（done 事件 / 会话详情返回），
 * 无数据时整体不渲染。提醒（contextNotice）是生成期间的过渡状态，done/error 自动清空。
 * 阈值配色：≤70% 品牌蓝，≤90% 琥珀，>90% 珊瑚红，填充用同色系渐变保持轻盈。
 */
const chatStore = useChatStore()

const usage = computed(() => chatStore.currentSession?.context_usage ?? null)

const percent = computed(() => Math.min(100, Math.max(0, usage.value?.percent ?? 0)))

type Tone = 'calm' | 'warn' | 'danger'

const tone = computed<Tone>(() => {
  if (percent.value > 90) return 'danger'
  if (percent.value > 70) return 'warn'
  return 'calm'
})

const tooltip = computed(() => {
  const u = usage.value
  if (!u) return ''
  return `上下文已用约 ${Math.round(u.used_tokens).toLocaleString()} / ${u.max_tokens.toLocaleString()} tokens（${u.percent}%）。历史超预算时后端会自动压缩早期对话。`
})
</script>

<template>
  <div v-if="usage || chatStore.contextNotice" class="meter">
    <span v-if="chatStore.contextNotice" class="meter__notice" :title="chatStore.contextNotice">
      <i class="fas fa-wand-magic-sparkles"></i>
      <span class="meter__notice-text">{{ chatStore.contextNotice }}</span>
    </span>

    <span
      v-if="usage"
      class="meter__pill"
      :class="`meter__pill--${tone}`"
      :title="tooltip"
      role="img"
      :aria-label="`上下文占用 ${Math.round(percent)}%`"
    >
      <i class="fas fa-layer-group meter__icon"></i>
      <span class="meter__track">
        <span class="meter__fill" :style="{ width: `${percent}%` }"></span>
      </span>
      <span class="meter__value">{{ Math.round(percent) }}%</span>
    </span>
  </div>
</template>

<style scoped>
.meter {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.meter__notice {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  max-width: 180px;
  padding: 3px 10px;
  border-radius: 999px;
  background: #fff7e8;
  border: 1px solid #f6e0b5;
  color: #b7791f;
  font-size: 11px;
  line-height: 1;
}

.meter__notice-text {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.meter__pill {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 26px;
  padding: 0 10px;
  border-radius: 999px;
  background: #f7f8fa;
  border: 1px solid #e6e9f0;
  color: #5f646c;
  cursor: default;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.meter__pill:hover {
  background: #fff;
  border-color: #d9dee8;
}

.meter__icon {
  font-size: 10px;
  opacity: 0.7;
}

.meter__track {
  position: relative;
  width: 56px;
  height: 5px;
  border-radius: 999px;
  background: #e6e9f0;
  overflow: hidden;
}

.meter__fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1);
}

.meter__value {
  min-width: 28px;
  text-align: right;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.01em;
}

.meter__pill--calm .meter__fill {
  background: linear-gradient(90deg, #7aa7ff, #4176e6);
}

.meter__pill--calm .meter__icon {
  color: #4176e6;
}

.meter__pill--warn .meter__fill {
  background: linear-gradient(90deg, #fbbf24, #f59e0b);
}

.meter__pill--warn .meter__icon {
  color: #d97706;
}

.meter__pill--danger .meter__fill {
  background: linear-gradient(90deg, #fb7185, #ef4444);
}

.meter__pill--danger .meter__icon {
  color: #ef4444;
}
</style>
