<style lang="css" scoped>
.common-layout {
  height: 100vh;
  width: 100vw;
  display: flex;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
}

.el-main {
  padding: 20px 40px;
}

.el-row {
  display: flex;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  margin: 24px 20px;
}

/* 增加内容区块之间的呼吸空间 */
.el-row:nth-of-type(4) {
  margin-bottom: 48px;
}

.function-title {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--primary-color);
  position: relative;
  padding-left: 14px;
  letter-spacing: 1px;
}

.function-title::before {
  content: '';
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  width: 4px;
  height: 18px;
  background: var(--primary-color);
  border-radius: 2px;
  opacity: 0.8;
}

.nav-card-container {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  width: 100%;
  height: 100%;
  gap: 24px;
  justify-content: center;
  flex-wrap: wrap;
  padding: 8px 0;
}

/* 统一卡片高度并增加悬浮动效 */
.nav-card-container :deep(.el-card) {
  display: flex;
  flex-direction: column;
  border-radius: var(--radius-lg);
  transition: transform var(--transition-normal) var(--ease-in-out),
    box-shadow var(--transition-normal) var(--ease-in-out);
}

.nav-card-container :deep(.el-card__body) {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.nav-card-container :deep(.el-card:hover) {
  transform: translateY(-4px);
}

.footer-container {
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  gap: 20px;
  width: 100%;
  height: 100%;
  border-top: 1px solid var(--divider-gray);
  padding-top: 16px;
}
</style>
<template>
  <div class="common-layout">
    <el-container style="height: 100%">
      <el-header height="60px">
        <HeadLine title="首页" :center="false" />
      </el-header>
      <el-main>
        <el-row>
          <h1 class="function-title">生产线管理功能系统</h1>
        </el-row>
        <el-row>
          <div class="nav-card-container" data-tour="home-line-section">
            <NavCardDetail :locked="!userStore.can('production')" name="生产数据管理" :icon="EstateIcon" link="/line/product"
              message="查看SMT生产线上各站点的生产数据，按照你想要的顺序进行查看，帮助你更好的了解生产进度，掌控生产计划。" />
            <NavCardDetail :locked="!userStore.can('inquire')" name="一键查询系统" :icon="InquireIcon" link="/line/inquire"
              message="生产资料与数据查询困难？一键查询来帮你，支持日期、ID、站点等等多种查询方式，快速找到你需要的数据。" />
            <NavCardDetail :locked="!userStore.can('sample')" name="点检维护系统" :icon="SampleIcon" link="/line/sample"
              message="点检到期常常忘记？点检维护来帮你，登记点检信息，自动生成点检表，将近时间自动会发邮件提醒你点检到期。" />
            <NavCardDetail :locked="!userStore.can('ict')" name="ICT数据维护" :icon="ICTIcon" link="/line/ict"
              message="管理线上使用的ICT维护程序的标准比对文件，即可以快速查找、下载ICT程序标准比对文件，也可上传新的文件。" />
            <NavCardDetail :locked="!userStore.can('check')" name="开班点检记录" :icon="CheckIcon" link="/line/check"
              message="管理日常开班点检记录信息，可查看所有开班点检记录信息，更有望引入AI智能点检，自动化核验点检结果。" />
          </div>
        </el-row>
        <el-row>
          <h1 class="function-title">料塔与仓储功能系统</h1>
        </el-row>
        <el-row>
          <div class="nav-card-container" data-tour="home-tower-section">
            <NavCardDetail :locked="!userStore.can('rack')" name="料塔数据管理" :icon="DataIcon" link="/tower/data"
              message="实时追踪料塔的出入库等数据，及时掌握料塔的设备状况，确保生产线的正常运转。" />
            <NavCardDetail :locked="!userStore.can('glass')" name="玻璃出入库管理" :icon="GlassIcon" link="/tower/glass"
              message="玻璃出入库管理，支持申请并记录玻璃的出入库信息，确保玻璃的出入库管理正常运转。" />
            <NavCardDetail :locked="!userStore.can('knowledge')" name="工程知识仓库" :icon="KnowledgeIcon" link="/tower/knowledge"
              message="工程知识仓库，存放了所有工程知识，可随时查阅。同时支持OA和FANB共享知识。" />
            <NavCardDetail :locked="!userStore.can('appstore')" name="内部应用商店" :icon="AppStoreIcon" link="/tower/appstore"
              message="内部应用上传下载平台，展示软件版本迭代信息，并为开发者提供软件内检测更新的接口。" />
          </div>
        </el-row>
        <el-row>
          <h1 class="function-title">AI智能体系统</h1>
        </el-row>
        <el-row>
          <div class="nav-card-container" data-tour="home-ai-section">
            <NavCardDetail name="办公智能体" :icon="OfficeIcon" link="/ai/office"
              message="智能办公助手，支持Excel分析、PPT生成、Word格式化等办公自动化任务，提升工作效率。" />
            <NavCardDetail name="编程智能体" :icon="CodingIcon" link="/ai/coding"
              message="专业编程助手，提供代码审查、Bug诊断、测试生成、重构建议等开发辅助功能。" />
          </div>
        </el-row>
      </el-main>
      <el-footer height="80px" style="margin: 0px 150px">
        <div class="footer-container" data-tour="home-help-entry">
          <NavCardSimple name="帮助" :icon="HelpIcon" link="/help" />
          <NavCardSimple name="关于" :icon="AboutIcon" link="/about" />
        </div>
      </el-footer>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import HeadLine from '@/components/base/HeadLine.vue'
import NavCardSimple from '@/components/base/NavCardSimple.vue'
import HelpIcon from '@/assets/ui/helper.png'
import NavCardDetail from '@/components/base/NavCardDetail.vue'
import { useUserInformationStore } from '@/stores/UserInformation'
import EstateIcon from '@/assets/ui/estate.png'
import InquireIcon from '@/assets/ui/inquire.png'
import AboutIcon from '@/assets/ui/about.png'
import SampleIcon from '@/assets/ui/sample.png'
import ICTIcon from '@/assets/ui/ict.png'
import CheckIcon from '@/assets/ui/check.png'
import DataIcon from '@/assets/ui/towerdata.png'
import GlassIcon from '@/assets/ui/glass.png'
import KnowledgeIcon from '@/assets/ui/knowledge.png'
import AppStoreIcon from '@/assets/ui/appstore.png'
import OfficeIcon from '@/assets/ui/officeagent.png'
import CodingIcon from '@/assets/ui/codingagent.png'

const userStore = useUserInformationStore()
</script>

