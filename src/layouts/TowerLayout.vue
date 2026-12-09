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

:deep(.el-main) {
  background-color: #F7F8FA;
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
          <TowerNav :system="system" @iscollapse="handleiscollapse"></TowerNav>
        </el-aside>
        <el-main>
          <router-view />
        </el-main>
      </el-container>
    </el-container>
  </div>
</template>
<script setup lang="ts">
import TowerNav from '@/components/base/TowerNav.vue'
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
