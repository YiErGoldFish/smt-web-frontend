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
  <div class="button-div" data-tour="tower-nav-toggle">
    <el-button :icon="isCollapse ? Expand : Fold" @click="
      () => {
        isCollapse = !isCollapse
        emit('iscollapse', isCollapse)
      }
    " />
  </div>

  <el-menu :key="menuVersion" :default-active="activeIndex" class="el-menu-vertical" :collapse="isCollapse" background="#f0f8ff">
    <el-menu-item index="1" :class="{ 'nav-locked': !userStore.can('rack') }" :title="userStore.can('rack') ? undefined : permissionHint('rack')" data-tour="tower-nav-data" @click="go('/tower/data', 'rack')">
      <el-icon>
        <PieChart />
      </el-icon>
      <template #title> 料塔数据管理 </template>
    </el-menu-item>
    <el-menu-item index="2" :class="{ 'nav-locked': !userStore.can('glass') }" :title="userStore.can('glass') ? undefined : permissionHint('glass')" data-tour="tower-nav-glass" @click="go('/tower/glass', 'glass')">
      <el-icon>
        <Crop />
      </el-icon>
      <template #title> 玻璃出入库管理 </template>
    </el-menu-item>
    <el-menu-item index="3" :class="{ 'nav-locked': !userStore.can('knowledge') }" :title="userStore.can('knowledge') ? undefined : permissionHint('knowledge')" data-tour="tower-nav-knowledge" @click="go('/tower/knowledge', 'knowledge')">
      <el-icon>
        <Reading />
      </el-icon>
      <template #title> 工程知识仓库 </template>
    </el-menu-item>
    <el-menu-item index="4" :class="{ 'nav-locked': !userStore.can('appstore') }" :title="userStore.can('appstore') ? undefined : permissionHint('appstore')" data-tour="tower-nav-appstore" @click="go('/tower/appstore', 'appstore')">
      <el-icon>
        <Shop />
      </el-icon>
      <template #title> 内部应用商店 </template>
    </el-menu-item>
    <!-- <el-menu-item index="4" @Click="() => $router.push('/line/ict')">
      <el-icon><Cpu /></el-icon>
      <template #title> ICT数据维护 </template>
    </el-menu-item>
    <el-menu-item index="5" @Click="() => $router.push('/line/check')">
      <el-icon><Iphone /></el-icon>
      <template #title> 开班点检系统 </template>
    </el-menu-item> -->
  </el-menu>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { PieChart, Reading, Crop, Expand, Fold, Platform, Shop } from '@element-plus/icons-vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserInformationStore } from '@/stores/UserInformation'
import { notifyPermissionDenied } from '@/api/request'
import { permissionHint, type ModuleCode } from '@/constants/permissions'
const isCollapse = ref(true)
const route = useRoute()
const router = useRouter()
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

const emit = defineEmits(['iscollapse'])
const activeIndex = computed(() => {
  const pathMap: Record<string, string> = {
    '/tower/data': '1',
    '/tower/glass': '2',
    '/tower/knowledge': '3',
    '/tower/appstore': '4',
  }
  return pathMap[route.path] || '1'
})
</script>
