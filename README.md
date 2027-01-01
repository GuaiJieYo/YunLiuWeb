<div align='center'>
<img src='./public/imgs/logo.webp' width='128px' height='128px'>
<h1>YunLiuCraft 官网</h1>
<p>云琉世界 · 一个由玩家亲手创造故事的世界</p>
</div>

## 项目简介

云琉世界(Minecraft 服务器)的官方网站。以"世界观代入感"为设计核心 —— 不只是介绍服务器, 而是让每一位访客觉得自己已经站在了龙渊城的街头上。

- 🌓 **双主题**: 暗色「暖夜琥珀」/ 亮色「晨光暖白」, 一键切换、防闪预置
- 🏝️ **灵动岛导航**: 滚动后导航栏 morph 成悬浮胶囊, 滞回阈值 + 专用缓动曲线
- 🪟 **云母毛玻璃**: backdrop-filter 渐进增强 + SVG 噪点纹理
- ✍️ **MiSans 可变字体**: unicode-range 分片按需加载
- 📰 **资讯/编年史**: 资讯动态与云琉编年史(四个章节的完整服务器历史)分页呈现
- 🎮 **玩法切换舞台**: 13+ 玩法点击切换, 图文舞台与文字舞台两种面板
- 📜 **条约 Markdown 渲染**: 玩家条约 / 群聊守则双文档
- 🛰️ **实时状态**: mcstatus.io 轮询在线人数

## 所用到的工具&网站

> 本项目使用 [<img src='https://img.shields.io/badge/Vue3-%234FC08D?logo=vue.js&logoColor=white'>](https://cn.vuejs.org/) + [<img src='https://img.shields.io/badge/Vite-%23646CFF?logo=vite&logoColor=white'>](https://vitejs.dev/) + [<img src='https://img.shields.io/badge/Less-%231D365D?logo=less&logoColor=white'>](https://lesscss.org/) 编写
> 使用 [Vue Router](https://router.vuejs.org/zh/) 做页面路由(HTML5 History 模式)
> 使用 [markdown-it](https://github.com/markdown-it/markdown-it) 作为条约页面的 Markdown 渲染器
> 使用 [VueToastNotification](https://github.com/ankurk91/vue-toast-notification) 作为 Toast(消息提醒)插件
> 使用 [minotar.net](https://minotar.net/) 获取玩家皮肤头像
> 使用 [NProgress](https://ricostacruz.com/nprogress/) 作为加载进度条
> 使用 [Vue3-Lazyload](https://github.com/murongg/vue3-lazyload) 使图片懒加载

ps: 点击图片或者超链接即可进入对应网站

## 页面

- [x] 主页(Hero / 世界观 / 玩法 / 龙渊城 / 团队 / 加入我们)
- [x] 资讯动态
- [x] 云琉编年史(服务器历史, 四章节时间轴)
- [x] 社区
- [x] 条约页面(玩家条约 / 群聊守则 Markdown 渲染)
- [x] 反馈页面(前端表单, 预留 `/api/feedback` 后端接口)
- [x] 404 页面

## 指令解析 (基于 npm run)

1. `dev` : 开发预览
2. `build` : 构建(版本号在构建时现场读取 git commit 信息注入)
3. `preview` : 构建预览(需要先使用 build 构建完成后才能使用)
4. `clean` : 删除 dist 文件夹

## 部署

* **安装** [node.js](https://nodejs.org/zh-cn/) **环境**

  > node > 18.0.0
  > npm > 8.15.0

* 在终端中 `cd` 到项目根目录, 然后输入:

```bash
# 安装依赖(也可使用 yarn)
npm install

# 开发预览(yarn dev)
npm run dev

# 构建(yarn build)
npm run build
```

> 构建完成后, 静态资源会在 **`dist` 目录** 中生成, 可将 **`dist` 文件夹下的文件** 上传至服务器, 也可使用 `Vercel` 等托管平台一键导入并自动部署

## 声明

**本仓库中的代码注释较少 如有难以理解的语句可以发起 issues**
**一切开发旨在学习, 请勿用于非法用途**

> 本项目遵循 Apache License 2.0 开源协议
> **网站是部署在 vercel 上的所以里面的一些关于 vercel 的东西可以不管 :-)**
