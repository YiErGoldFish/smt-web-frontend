<style lang="css" scoped>
.el-menu-vertical:not(.el-menu--collapse) {
  width: 200px;
  height: 100%;
}

.el-menu-vertical {
  border-right: 1px solid var(--border-color);
  height: 100%;
}

.button-div {
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

.el-button {
  width: 64px;
  height: 56px;
  border: none;
}
</style>

<template>
  <div class="button-div" data-tour="ai-nav-toggle">
    <el-button :icon="isCollapse ? Expand : Fold" @click="
      () => {
        isCollapse = !isCollapse
        emit('iscollapse', isCollapse)
      }
    " />
  </div>

  <el-menu :default-active="activeIndex" class="el-menu-vertical" :collapse="isCollapse" background="#f0f8ff">
    <el-menu-item index="1" data-tour="ai-nav-office" @click="() => $router.push('/ai/office')">
      <el-icon>
        <SuitcaseLine />
      </el-icon>
      <template #title> 办公智能体 </template>
    </el-menu-item>
    <el-menu-item index="2" data-tour="ai-nav-coding" @click="() => $router.push('/ai/coding')">
      <el-icon>
        <SwitchFilled />
      </el-icon>
      <template #title> 编程智能体 </template>
    </el-menu-item>
  </el-menu>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { SwitchFilled, Fold, Expand, SuitcaseLine } from '@element-plus/icons-vue'

const route = useRoute()
const isCollapse = ref(true)

const activeIndex = computed(() => {
  const pathMap: Record<string, string> = {
    '/ai/office': '1',
    '/ai/coding': '2',
  }
  return pathMap[route.path] || '1'
})

const emit = defineEmits(['iscollapse'])
</script>
