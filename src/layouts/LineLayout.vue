<style lang="css" scoped>
.common-layout {
  height: 100vh;
  width: 100vw;
  display: flex;
  background: var(--white);
}

.layout-aside {

  transition: width 0.3s ease-in-out;
  overflow: hidden;
}

/* 嵌套 el-container 是列向 flex 子项，默认 min-height:auto 会被内容撑高，
   导致 el-main 超出视口且 body 禁止滚动；置 0 让 el-main 成为滚动容器 */
.common-layout :deep(.el-container > .el-container) {
  min-height: 0;
}

:deep(.el-main) {
  background-color: #F7F8FA;
  min-height: 0;
}
</style>
<template lang="html">
  <div class="common-layout">
    <el-container>
      <el-header height="60px">
        <HeadLine :title="system" right="User" :center="false"></HeadLine>
      </el-header>
      <el-container>
        <el-aside :width="asideWidth" class="layout-aside">
          <LineNav :system="system" @iscollapse="handleiscollapse"></LineNav>
        </el-aside>
        <el-main>
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<script setup lang="ts">
import LineNav from '@/components/base/LineNav.vue'
import HeadLine from '@/components/base/HeadLine.vue'
import { ref } from 'vue'
const asideWidth = ref('64px')
const props = defineProps({
  system: {
    type: String,
    required: true,
  },
})
function handleiscollapse(iscollapse: boolean) {
  if (iscollapse) {
    asideWidth.value = '64px'
  } else {
    asideWidth.value = '200px'
  }
}
</script>
