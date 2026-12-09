// 运行时 API 兼容补丁必须最先加载（老版本 Chrome/Edge 90~106）
import './polyfills'
import './assets/styles/global.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import '@fortawesome/fontawesome-free/css/all.css'
import 'element-plus/dist/index.css'

const app = createApp(App)
app.use(ElementPlus)
app.use(createPinia())
app.use(router)

app.mount('#app')
