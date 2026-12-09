<style lang="css" scoped>
.kpi-card {
  position: relative;
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg, 12px);
  box-shadow: var(--shadow-sm, 0 2px 8px rgba(30, 136, 229, 0.06));
  padding: var(--spacing-4) var(--spacing-5);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-2);
  overflow: hidden;
  transition: box-shadow var(--transition-normal, 0.2s) var(--ease-in-out, ease);
}

.kpi-card:hover {
  box-shadow: var(--shadow-md, 0 6px 18px rgba(30, 136, 229, 0.12));
}

.kpi-accent {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--accent, var(--primary-color));
  opacity: 0.85;
}

.kpi-label {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--font-size-sm);
  color: var(--text-secondary);
  letter-spacing: 0.5px;
}

.kpi-value {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-1);
  font-size: 32px;
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  line-height: var(--line-height-tight);
  font-variant-numeric: tabular-nums;
}

.kpi-unit {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-normal);
  color: var(--gray-500);
}

.kpi-foot {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
}

.kpi-delta {
  display: inline-flex;
  align-items: center;
  gap: 2px;
  font-weight: var(--font-weight-medium);
  font-variant-numeric: tabular-nums;
}

.kpi-delta.good {
  color: #3f8a70;
}

.kpi-delta.bad {
  color: #b05f57;
}

.kpi-delta.neutral {
  color: var(--gray-500);
}

.kpi-progress {
  height: 6px;
  border-radius: 3px;
  background: var(--background-gray);
  overflow: hidden;
  margin-top: var(--spacing-1);
}

.kpi-progress-fill {
  height: 100%;
  border-radius: 3px;
  background: var(--accent, var(--primary-color));
  background: linear-gradient(
    90deg,
    color-mix(in srgb, var(--accent, #5c88b3) 30%, #ffffff),
    var(--accent, #5c88b3)
  );
  transition: width 0.6s var(--ease-in-out, ease);
}

.kpi-card.board {
  padding: var(--spacing-5) var(--spacing-6);
}

.kpi-card.board .kpi-value {
  font-size: 46px;
}

.kpi-card.board .kpi-label {
  font-size: var(--font-size-base);
}

.kpi-card.board .kpi-foot {
  font-size: var(--font-size-sm);
}
</style>

<template>
  <div class="kpi-card" :class="{ board }" :style="{ '--accent': accent }">
    <span class="kpi-accent"></span>
    <div class="kpi-label">{{ label }}</div>
    <div class="kpi-value">
      {{ value }}<span v-if="unit" class="kpi-unit">{{ unit }}</span>
    </div>
    <div class="kpi-foot">
      <span v-if="delta !== null" class="kpi-delta" :class="tone">
        {{ delta > 0 ? '▲' : delta < 0 ? '▼' : '—' }}
        {{ Math.abs(delta).toFixed(deltaUnit === 'pt' ? 2 : 0) }}{{ deltaUnit === 'pt' ? 'pt' : '' }}
      </span>
      <span>{{ compare }}</span>
    </div>
    <div v-if="progress !== null" class="kpi-progress">
      <div class="kpi-progress-fill" :style="{ width: `${Math.min(100, Math.max(0, progress))}%` }"></div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    label: string
    value: string
    unit?: string
    delta?: number | null
    deltaUnit?: 'pt' | 'pcs'
    betterWhen?: 'up' | 'down'
    compare?: string
    progress?: number | null
    accent?: string
    board?: boolean
  }>(),
  {
    unit: '',
    delta: null,
    deltaUnit: 'pt',
    betterWhen: 'up',
    compare: '较昨日同班次',
    progress: null,
    accent: 'var(--primary-color)',
    board: false,
  },
)

const tone = computed(() => {
  if (props.delta === null) return 'neutral'
  if (Math.abs(props.delta) < (props.deltaUnit === 'pt' ? 0.01 : 1)) return 'neutral'
  const good = props.betterWhen === 'up' ? props.delta > 0 : props.delta < 0
  return good ? 'good' : 'bad'
})
</script>