<style lang="css" scoped>
.image {
  width: 7rem;
  margin-top: 3rem;
  margin-bottom: 3rem;
}

.card-title {
  font-size: 18px;
  color: var(--black);
  font-weight: 400;
  margin: 0px;
}

.card-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-around;
}

.card-text {
  font-size: 14px;
  color: rgb(153, 169, 191);
  line-height: 20px;
  padding: 0px 25px;
  margin: 16px 0px;
}

.card-footer {
  display: flex;
  justify-content: center;
  align-items: center;
}

/* 无权限卡片：保持可见但置灰加锁，避免入口整块消失 */
.is-locked {
  cursor: not-allowed;
}

.is-locked .image {
  filter: grayscale(1);
  opacity: 0.45;
}

.is-locked .card-title,
.is-locked .card-text {
  opacity: 0.5;
}

.is-locked .card-footer {
  gap: 4px;
  color: var(--el-color-warning);
  font-size: 13px;
}
</style>

<template>
  <el-card :class="{ 'is-locked': locked }" :shadow="locked ? 'never' : 'hover'" style="width: 300px">
    <div class="card-content">
      <img :src="icon" class="image" :alt="name" @click="open" />
      <h3 class="card-title">
        {{ name }}
      </h3>
      <p class="card-text">
        {{ message }}
      </p>
    </div>
    <template #footer>
      <div class="card-footer">
        <template v-if="locked">
          <el-icon><Lock /></el-icon>
          <span>权限不足，请联系管理员开通</span>
        </template>
        <el-link v-else underline="hover" @click="open">查看详情</el-link>
      </div>
    </template>
  </el-card>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { Lock } from '@element-plus/icons-vue'
import { notifyPermissionDenied } from '@/api/request'

const props = defineProps({
  name: {
    type: String,
    required: true,
  },
  icon: {
    type: String,
    required: true,
  },
  link: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  locked: {
    type: Boolean,
    default: false,
  },
})

const router = useRouter()

function open() {
  if (props.locked) {
    notifyPermissionDenied()
    return
  }
  router.push(props.link)
}
</script>
