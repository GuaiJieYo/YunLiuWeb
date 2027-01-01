// ============================================
// 云琉世界站点配置
// 数据源: src/data/site.json —— 用本地管理工具(npm run admin)的"⚙ 设置"页签维护
// 保存后 Vite 自动热更新, 服务器地址 / 社区入口 / 外链等全部实时生效
// communities: 社区入口列表(qq 群可多个, 满员后加 ②群 ③群; kook 等其他平台随意添加)
// ============================================
import site from './data/site.json'

// 兼容层: 旧代码引用的 qqGroup / qqGroupLink / bilibili 自动取自 communities 首个对应项
const first = (type) => (site.communities || []).find(c => c.type === type) || {}

export const SERVER = {
    ...site,
    qqGroup: first('qq').num || '',
    qqGroupLink: first('qq').link || '',
    bilibili: first('bilibili').link || ''
}

// 页面背景图映射: 首页各区块与各内容页的页头实景, 在管理台"⚙ 设置"页签上传替换
export const BACKGROUNDS = site.backgrounds || {}
