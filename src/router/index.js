import { createRouter, createWebHistory } from 'vue-router'
import Progress from '../plugins/progress'
// 导入组件(动态导入)
const Home = () => import('../views/root.vue')
const Rule = () => import('../views/rule.vue')
const FeedBack = () => import('../views/feedback.vue')
const Surprise = () => import('../views/surprise.vue')
const News = () => import('../views/news.vue')
const History = () => import('../views/history.vue')
const Album = () => import('../views/album.vue')
const Community = () => import('../views/community.vue')
const NotFound = () => import('../views/notfound.vue')

// 路由列表
const routes = [
  {
    path: '/',
    name: 'home',
    component: Home,
    meta: {
      title: '主页'
    }
  },
  {
    path: '/news',
    name: 'news',
    component: News,
    meta: {
      title: '资讯动态'
    }
  },
  {
    path: '/history',
    name: 'history',
    component: History,
    meta: {
      title: '云琉编年史'
    }
  },
  {
    path: '/album',
    name: 'album',
    component: Album,
    meta: {
      title: '服务器相册'
    }
  },
  {
    path: '/community',
    name: 'community',
    component: Community,
    meta: {
      title: '社区'
    }
  },
  {
    path: '/rule',
    name: 'rule',
    component: Rule,
    meta: {
      title: '条约'
    }
  },
  {
    path: '/feedback',
    name: 'feedback',
    component: FeedBack,
    meta: {
      title: '反馈'
    }
  },
  {
    path: '/surprise',
    name: 'surprise',
    component: Surprise,
    meta: {
      title: '惊喜'
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: NotFound,
    meta: {
      title: '未知页面'
    },
  }
]

// 创建路由实例
const router = createRouter({
  history: createWebHistory(), // 历史记录模式 对SEO友善
  routes,
  // 滚动行为: 支持 /#anchor 单页锚点定位
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth', top: 84 }
    }
    if (savedPosition) return savedPosition
    return { top: 0 }
  }
})

router.beforeEach((to, from, next) => {
  Progress.start() // 启用加载条
  window.document.title = `${to.meta.title} - YunLiuCraft`
  next()
})

router.afterEach(() => {
  Progress.close() // 关闭加载条
})

export default router
