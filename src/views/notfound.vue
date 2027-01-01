<template>
    <div class="notfound">
        <div class="inner">
            <!-- 服务器 LOGO · 彩色无字版 -->
            <img class="logo" src="/imgs/logo.png" alt="YunLiuCraft LOGO" draggable="false">
            <p class="code">404</p>
            <h1>网页走丢了</h1>
            <p class="desc">{{ desc }}</p>
            <router-link to="/" class="btn-primary">返回主页</router-link>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
// 404 文案: 用本地管理工具(npm run admin)"设置"页签的"404 页文案"维护, 可配多句
// 每次进入页面随机展示一句
import site from '../data/site.json'

const pool = (site.notFound && site.notFound.length)
    ? site.notFound
    : ['你要找的页面不存在, 也许被苦力怕炸掉了']
const desc = computed(() => pool[Math.floor(Math.random() * pool.length)])
</script>

<style lang="less" scoped>
.notfound {
    position: absolute;
    width: 100%;
    min-height: 100vh;
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--c-bg);
    padding: 24px;
}

.inner {
    text-align: center;

    .logo {
        width: 130px;
        user-select: none;
        animation: nfFloat 3.4s ease-in-out infinite;
    }

    .code {
        margin-top: 4px;
        font-size: clamp(5rem, 16vw, 9rem);
        font-weight: 800;
        letter-spacing: -.04em;
        line-height: 1;
        color: var(--c-text);
    }

    h1 {
        margin-top: 14px;
        font-size: 1.4rem;
        font-weight: 600;
        color: var(--c-text);
    }

    .desc {
        margin-top: 10px;
        font-size: .98rem;
        color: var(--c-text-3);
    }

    .btn-primary { margin-top: 30px; }
}

@keyframes nfFloat {

    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-10px); }
}
</style>
