<style lang="css" scoped>
.permission-button-wrap {
  display: inline-block;
}
</style>

<template>
  <el-tooltip :disabled="allowed" :content="tip" placement="top">
    <span class="permission-button-wrap">
      <el-button v-bind="$attrs" :disabled="isDisabled">
        <slot />
      </el-button>
    </span>
  </el-tooltip>
</template>

<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { permissionHint, type ModuleCode } from '@/constants/permissions'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  /** 是否达到所需档位；false 时按钮置灰并提示原因 */
  allowed: {
    type: Boolean,
    default: true,
  },
  /** 所属模块，用于生成「需要某模块某档位」的提示 */
  module: {
    type: String as () => ModuleCode,
    required: true,
  },
  /** 按钮动作所需档位 */
  level: {
    type: Number,
    default: 1,
  },
  /** 自定义提示文案，留空则按模块+档位自动生成 */
  hint: {
    type: String,
    default: '',
  },
})

const attrs = useAttrs()
const tip = computed(() => props.hint || permissionHint(props.module, props.level))
// 调用方原有的 disabled（如“未选中行”“加载中”）与权限不足取并集
const isDisabled = computed(() => !props.allowed || Boolean(attrs.disabled))
</script>