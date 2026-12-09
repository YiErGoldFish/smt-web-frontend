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

/* 无权限菜单：保留可见但置灰，点击时提示原因 */
.el-menu-item.nav-locked {
  opacity: 0.45;
  cursor: not-allowed;
}
</style>

<template>
  <div class="button-div" data-tour="line-nav-toggle">
    <el-button :icon="isCollapse ? Expand : Fold" @click="
      () => {
        isCollapse = !isCollapse
        emit('iscollapse', isCollapse)
      }
    " />
  </div>

  <el-menu :key="menuVersion" :default-active="activeIndex" class="el-menu-vertical" :collapse="isCollapse" background="#f0f8ff">
    <el-menu-item index="1" :class="{ 'nav-locked': !userStore.can('production') }" :title="userStore.can('production') ? undefined : permissionHint('production')" data-tour="line-nav-product" @click="go('/line/product', 'production')">
      <el-icon>
        <Monitor />
      </el-icon>
      <template #title> 生产数据管理 </template>
    </el-menu-item>
    <el-menu-item index="2" :class="{ 'nav-locked': !userStore.can('inquire') }" :title="userStore.can('inquire') ? undefined : permissionHint('inquire')" data-tour="line-nav-inquire" @click="go('/line/inquire', 'inquire')">
      <el-icon>
        <Search />
      </el-icon>
      <template #title> 一键查询系统 </template>
    </el-menu-item>
    <el-menu-item index="3" :class="{ 'nav-locked': !userStore.can('sample') }" :title="userStore.can('sample') ? undefined : permissionHint('sample')" data-tour="line-nav-sample" @click="go('/line/sample', 'sample')">
      <el-icon>
        <Document />
      </el-icon>
      <template #title> 点检维护系统 </template>
    </el-menu-item>
    <el-menu-item index="4" :class="{ 'nav-locked': !userStore.can('ict') }" :title="userStore.can('ict') ? undefined : permissionHint('ict')" data-tour="line-nav-ict" @click="go('/line/ict', 'ict')">
      <el-icon>
        <Cpu />
      </el-icon>
      <template #title> ICT数据维护 </template>
    </el-menu-item>
    <el-menu-item index="5" :class="{ 'nav-locked': !userStore.can('check') }" :title="userStore.can('check') ? undefined : permissionHint('check')" data-tour="line-nav-check" @click="go('/line/check', 'check')">
      <el-icon>
        <Iphone />
      </el-icon>
      <template #title> 开班点检系统 </template>
    </el-menu-item>
  </el-menu>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Monitor, Fold, Expand, Search, Cpu, Document, Iphone } from '@element-plus/icons-vue'
import { useUserInformationStore } from '@/stores/UserInformation'
import { notifyPermissionDenied } from '@/api/request'
import { permissionHint, type ModuleCode } from '@/constants/permissions'

const route = useRoute()
const router = useRouter()
const isCollapse = ref(true)

const activeIndex = computed(() => {
  const pathMap: Record<string, string> = {
    '/line/product': '1',
    '/line/inquire': '2',
    '/line/sample': '3',
    '/line/ict': '4',
    '/line/check': '5',
  }
  return pathMap[route.path] || '1'
})

const emit = defineEmits(['iscollapse'])

const userStore = useUserInformationStore()
// 权限不足时 el-menu 仍会先高亮被点条目，用 key 重建回落到当前路由
const menuVersion = ref(0)

function go(path: string, code: ModuleCode) {
  if (!userStore.can(code)) {
    notifyPermissionDenied(permissionHint(code, 1))
    menuVersion.value++
    return
  }
  router.push(path)
}
</script>
