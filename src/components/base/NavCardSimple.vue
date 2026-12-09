<style lang="css" scoped>
.image {
  width: 50px;
  height: 50px;
  margin-left: 20px;
}
.card-title {
  font-size: 15px;
}
.card-content {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
  height: 70px;
  padding: 0px;
  overflow: hidden;
}
:deep(.el-card__body) {
  padding: 0px;
  overflow: hidden;
}
</style>

<template>
  <el-card
    style="width: 200px; height: 70px; padding: 0px; overflow: hidden"
    shadow="hover"
    @click="() => $router.push(link)"
  >
    <div class="card-content">
      <img :src="icon" class="image" :alt="name" />
      <h2 class="card-title">
        {{ name }}
      </h2>
    </div>
  </el-card>
</template>

<script setup lang="ts">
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
})
</script>
