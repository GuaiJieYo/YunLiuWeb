// ============================================
// 云琉世界站点配置
// 数据源: src/data/site.json —— 用本地管理工具(npm run admin)的"⚙ 设置"页签维护
// 保存后 Vite 自动热更新, 服务器地址 / QQ 群 / 外链等全部实时生效
// ============================================
import site from './data/site.json'

export const SERVER = { ...site }
