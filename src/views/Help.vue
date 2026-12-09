<style lang="css" scoped>
/* 页面布局容器 */
.help-layout {
  height: 100vh;
  width: 100vw;
  background: var(--white);
}

.help-main {
  padding: 0;
  background: var(--background-gray);
}

/* 页面根容器 */
.help-page {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: linear-gradient(
    180deg,
    var(--background-gray) 0%,
    var(--white) 40%,
    var(--background-gray) 100%
  );
  padding: var(--spacing-6);
  box-sizing: border-box;
  overflow-y: auto;
}

/* 内容区最大宽度约束 */
.help-content {
  width: 100%;
  max-width: 800px;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-5);
}

/* 区域标题 */
.section-title {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  font-size: var(--font-size-lg);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  margin-bottom: var(--spacing-2);
}

.section-title i {
  color: var(--primary-color);
  font-size: var(--font-size-lg);
}

/* 功能卡片 */
.feature-card {
  width: 100%;
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-5) var(--spacing-6);
  transition: all var(--transition-normal) var(--ease-in-out);
}

.feature-card:hover {
  box-shadow: var(--shadow-lg);
}

/* 卡片顶部装饰条 */
.feature-card::before {
  content: '';
  display: block;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, var(--primary-color), var(--primary-dark));
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  margin: calc(-1 * var(--spacing-5)) calc(-1 * var(--spacing-6)) var(--spacing-4);
  padding: 0;
}

/* 功能项 */
.feature-item {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-3);
  padding: var(--spacing-3) 0;
  border-bottom: 1px solid var(--divider-gray);
}

.feature-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.feature-icon {
  width: 36px;
  height: 36px;
  border-radius: var(--radius-md);
  background: rgba(30, 136, 229, 0.08);
  color: var(--primary-color);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--font-size-sm);
  flex-shrink: 0;
  margin-top: 2px;
}

.feature-info {
  flex: 1;
  min-width: 0;
}

.feature-name {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
  margin-bottom: var(--spacing-1);
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
}

.feature-desc {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  line-height: var(--line-height-relaxed);
}

/* 功能项操作按钮行 */
.feature-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  margin-top: var(--spacing-2);
  flex-wrap: wrap;
}

.feature-actions .el-button {
  margin: 0;
}

/* FAQ 卡片 */
.faq-card {
  width: 100%;
  background: var(--white);
  border: 1px solid var(--border-color);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  padding: var(--spacing-5) var(--spacing-6);
  transition: all var(--transition-normal) var(--ease-in-out);
}

.faq-card:hover {
  box-shadow: var(--shadow-lg);
}

.faq-card::before {
  content: '';
  display: block;
  width: 100%;
  height: 3px;
  background: linear-gradient(90deg, var(--warning-color), #e68a00);
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  margin: calc(-1 * var(--spacing-5)) calc(-1 * var(--spacing-6)) var(--spacing-4);
}

/* FAQ 项 */
.faq-item {
  padding: var(--spacing-3) 0;
  border-bottom: 1px solid var(--divider-gray);
}

.faq-item:last-child {
  border-bottom: none;
  padding-bottom: 0;
}

.faq-question {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
  margin-bottom: var(--spacing-2);
}

.faq-question i {
  color: var(--warning-color);
  font-size: var(--font-size-xs);
}

.faq-answer {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  line-height: var(--line-height-relaxed);
  padding-left: calc(var(--spacing-5));
}

.faq-answer code {
  background: var(--background-gray);
  padding: 1px 6px;
  border-radius: var(--radius-sm);
  font-size: var(--font-size-xs);
  color: var(--primary-color);
  border: 1px solid var(--divider-gray);
}

/* 底部提示卡片 */
.tip-card {
  width: 100%;
  background: var(--primary-light);
  border: 1px solid rgba(30, 136, 229, 0.2);
  border-radius: var(--radius-lg);
  padding: var(--spacing-4) var(--spacing-5);
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-3);
}

.tip-card i {
  color: var(--primary-color);
  font-size: var(--font-size-lg);
  flex-shrink: 0;
  margin-top: 2px;
}

.tip-card-content {
  flex: 1;
}

.tip-card-title {
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--primary-color);
  margin-bottom: var(--spacing-1);
}

.tip-card-text {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  line-height: var(--line-height-relaxed);
}

.tip-card > .el-button {
  flex-shrink: 0;
  margin: 0;
}

/* 详解抽屉 */
.drawer-body {
  padding: 0 var(--spacing-2);
}

.drawer-section-title {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-bold);
  color: var(--text-primary);
  margin: var(--spacing-4) 0 var(--spacing-2);
}

.drawer-section-title i {
  color: var(--primary-color);
}

.drawer-meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  flex-wrap: wrap;
}

.step-list {
  margin: 0;
  padding-left: 20px;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.step-list li {
  font-size: var(--font-size-xs);
  color: var(--text-secondary);
  line-height: var(--line-height-relaxed);
}

.step-title {
  display: block;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  color: var(--text-primary);
  margin-bottom: 2px;
}

/* 响应式 */
@media (max-width: 768px) {
  .help-page {
    padding: var(--spacing-3);
  }

  .feature-card,
  .faq-card {
    padding: var(--spacing-4) var(--spacing-4);
  }

  .feature-card::before,
  .faq-card::before {
    margin: calc(-1 * var(--spacing-4)) calc(-1 * var(--spacing-4)) var(--spacing-3);
  }
}
</style>

<template lang="html">
  <div class="help-layout">
    <el-container style="height: 100%">
      <el-header height="60px">
        <HeadLine title="帮助中心" :center="false" />
      </el-header>
      <el-main class="help-main">
        <div class="help-page">
          <div class="help-content">
            <!-- 使用说明 -->
            <div class="tip-card">
              <i class="fas fa-circle-info"></i>
              <div class="tip-card-content">
                <div class="tip-card-title">新手上路</div>
                <div class="tip-card-text">
                  每个功能页面首次进入时会自动播放一次操作引导（高亮标注每个区域的作用），之后可随时通过页头
                  <b>?</b> 按钮重播。忘记某个功能怎么用时，在下方找到对应模块点"查看详解"，即可查看分步骤操作说明。
                </div>
              </div>
              <el-button size="small" type="primary" round @click="replayHomeTour">
                <i class="fas fa-clapperboard"></i>&nbsp;重播首页导览
              </el-button>
            </div>

            <!-- 功能模块（按系统分组） -->
            <div v-for="section in helpSections" :key="section.key">
              <h2 class="section-title">
                <i :class="section.icon"></i>
                {{ section.title }}
              </h2>
              <div class="feature-card">
                <div v-for="module in section.modules" :key="module.id" class="feature-item">
                  <div class="feature-icon"><i :class="module.icon"></i></div>
                  <div class="feature-info">
                    <div class="feature-name">
                      {{ module.name }}
                      <el-tag v-if="module.status === 'wip'" size="small" type="info" effect="plain">建设中</el-tag>
                      <el-tooltip v-else-if="module.permission !== '登录即可'" :content="module.permission" placement="top">
                        <el-tag size="small" type="warning" effect="plain">需权限</el-tag>
                      </el-tooltip>
                    </div>
                    <div class="feature-desc">{{ module.summary }}</div>
                    <div class="feature-actions">
                      <el-button v-if="module.path" size="small" round @click="goPage(module.path)">
                        <i class="fas fa-up-right-from-square"></i>&nbsp;进入页面
                      </el-button>
                      <el-button v-if="module.tourId" size="small" type="primary" plain round @click="startTour(module)">
                        <i class="fas fa-route"></i>&nbsp;开始引导
                      </el-button>
                      <el-button v-if="module.steps.length || module.faqs.length" size="small" round
                        @click="openDetail(module)">
                        <i class="fas fa-book-open"></i>&nbsp;查看详解
                      </el-button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 常见问题 -->
            <div>
              <h2 class="section-title">
                <i class="fas fa-circle-question"></i>
                常见问题
              </h2>
              <div class="faq-card">
                <div v-for="faq in commonFaqs" :key="faq.q" class="faq-item">
                  <div class="faq-question">
                    <i :class="faq.icon ?? 'fas fa-lightbulb'"></i>
                    {{ faq.q }}
                  </div>
                  <div class="faq-answer">{{ faq.a }}</div>
                </div>
              </div>
            </div>

            <!-- 联系我们 -->
            <div class="tip-card">
              <i class="fas fa-envelope"></i>
              <div class="tip-card-content">
                <div class="tip-card-title">没找到答案？</div>
                <div class="tip-card-text">
                  对系统有新需求或发现了问题？前往"关于"页提交反馈，系统会自动通过邮件通知管理员跟进处理。
                </div>
              </div>
              <el-button size="small" round @click="goAbout">
                <i class="fas fa-paper-plane"></i>&nbsp;去反馈
              </el-button>
            </div>
          </div>
        </div>
      </el-main>
    </el-container>

    <!-- 模块详解抽屉 -->
    <el-drawer v-model="drawerVisible" :title="detailModule?.name" size="520px">
      <div v-if="detailModule" class="drawer-body">
        <div class="drawer-meta">
          <el-tag size="small" :type="detailModule.status === 'wip' ? 'info' : 'primary'" effect="plain">
            {{ detailModule.status === 'wip' ? '建设中' : detailModule.permission }}
          </el-tag>
          <el-button v-if="detailModule.tourId" size="small" type="primary" plain round @click="startTour(detailModule)">
            <i class="fas fa-route"></i>&nbsp;开始引导
          </el-button>
        </div>

        <el-empty v-if="detailModule.status === 'wip'"
          description="该功能正在建设中，上线后这里会补充详细的分步骤说明" />

        <template v-else>
          <template v-if="detailModule.steps.length">
            <h4 class="drawer-section-title"><i class="fas fa-list-check"></i> 操作步骤</h4>
            <ol class="step-list">
              <li v-for="(step, index) in detailModule.steps" :key="index">
                <span class="step-title">{{ step.title }}</span>
                {{ step.detail }}
              </li>
            </ol>
          </template>

          <template v-if="detailModule.faqs.length">
            <h4 class="drawer-section-title"><i class="fas fa-circle-question"></i> 常见问题</h4>
            <div class="faq-item" v-for="faq in detailModule.faqs" :key="faq.q">
              <div class="faq-question">
                <i class="fas fa-lightbulb"></i>
                {{ faq.q }}
              </div>
              <div class="faq-answer">{{ faq.a }}</div>
            </div>
          </template>
        </template>
      </div>
    </el-drawer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import HeadLine from '@/components/base/HeadLine.vue'
import { helpSections, commonFaqs, type HelpModule } from '@/help/helpContent'
import { useTourStore } from '@/stores/tour'

const router = useRouter()
const tourStore = useTourStore()

const drawerVisible = ref(false)
const detailModule = ref<HelpModule | null>(null)

function goPage(path: string) {
  router.push(path)
}

function goAbout() {
  router.push('/about')
}

/** 跳转到模块页面并自动播放其引导（?tour=1 优先于已看过记录） */
function startTour(module: HelpModule) {
  if (!module.tourId || !module.path) return
  router.push({ path: module.path, query: { tour: '1' } })
}

/** 跳回首页并重播全局导览（导览锚点在首页） */
function replayHomeTour() {
  router.push({ path: '/home', query: { tour: '1' } })
}

function openDetail(module: HelpModule) {
  detailModule.value = module
  drawerVisible.value = true
}
</script>
