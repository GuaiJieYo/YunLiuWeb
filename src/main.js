import { createApp } from 'vue'
import router from './router'
import VueLazyLoad from 'vue3-lazyload'
import 'vue-toast-notification/dist/theme-bootstrap.css'
// MiSans 字体改由公共 CDN 加载（npmmirror，国内快且稳），不再打包进构建产物
import './styles/base.less'
import './styles/iconfont.css'
import App from './App.vue'
import Reveal from './plugins/reveal'
import { initTheme } from './composables/useTheme'
// 图片
import LoadingImg from './imgs/loading.svg'
import ErrorImg from './imgs/error.svg'

// 创建Vue应用程序实例
const app = createApp(App)

// 初始化明暗主题(暗色默认, 已存偏好或跟随系统)
initTheme()

// 使用Vue Router插件
app.use(router)

// 使用Vue懒加载插件
app.use(VueLazyLoad, {
    loading: LoadingImg,
    error: ErrorImg
})

// 注册滚动渐入指令 v-reveal
app.directive('reveal', Reveal)

// 设置全局变量(版本信息由 vite.config.js 构建时现场从 git 读取)
app.config.globalProperties.$version = __VERSION__

// 挂载应用程序到DOM元素上
app.mount('#app')

// 打印版本和信息
console.log(
    `%c Made By GuaiJie %c Version: ${__VERSION__.sid}`,
    'color: white; background: #0078E7; padding:5px 0;',
    'color: #000; padding:5px 0;'
)

console.log(
    `%c当前版本: ${__VERSION__.sid} (${__VERSION__.date}) \n` +
    `版本CommitID: ${__VERSION__.id} \n` +
    `更新内容: ${__VERSION__.message} \n` +
    `项目地址: ${__VERSION__.url}`,
    'padding: 2px;',
)