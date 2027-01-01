import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { execSync } from 'node:child_process'

// 版本号现场从 git 读取: 构建时的 commit 即版本, 不再手工维护
function gitVersion() {
    const REPO_URL = 'https://github.com/GuaiJieYo/YunLiuWeb'
    try {
        return {
            id: execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim(),
            sid: execSync('git rev-parse --short HEAD', { encoding: 'utf8' }).trim(),
            date: execSync('git log -1 --format=%cs', { encoding: 'utf8' }).trim(),
            message: execSync('git log -1 --format=%s', { encoding: 'utf8' }).trim(),
            url: `${REPO_URL}/commit/` + execSync('git rev-parse HEAD', { encoding: 'utf8' }).trim()
        }
    } catch {
        // 无 git 环境(如直接下载源码构建): 给出可识别的占位
        return { id: '', sid: 'dev', date: '', message: '本地构建(未取到 git 信息)', url: REPO_URL }
    }
}

// 网站生日: 第一次 git commit 的时间戳(页脚"已安静运行 N 天"由此起算)
function gitBirth() {
    try {
        return Number(execSync('git log --reverse --format=%ct', { encoding: 'utf8' }).split('\n')[0].trim()) * 1000
    } catch {
        return Date.now() // 无 git 环境: 从现在起算
    }
}

// Vite 配置: 构建时注入版本徽章(__VERSION__)与网站生日(__SITE_BIRTH__)
export default defineConfig({
    plugins: [vue()],
    define: {
        __VERSION__: JSON.stringify(gitVersion()),
        __SITE_BIRTH__: JSON.stringify(gitBirth())
    }
})
