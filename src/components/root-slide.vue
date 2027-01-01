<template>
    <div class="hero-wrap">
        <section class="hero">
            <!-- 服务器实景 · 一张一张自动切换 -->
            <div class="hero-bg" aria-hidden="true">
                <img v-for="(img, i) in bgImages" :key="i" :src="'/imgs/banner/' + img" alt=""
                    :style="{ animationDelay: (i * 8) + 's' }">
            </div>
            <!-- 遮罩: 压住实景, 保证文字可读 -->
            <div class="hero-veil" aria-hidden="true"></div>

            <!-- 像素云 · 漂浮在实景之上 -->
            <PixelCloud class="c1" :pattern="cloudA" :size="16" :opacity=".11" />
            <PixelCloud class="c2" :pattern="cloudB" :size="12" :opacity=".08" />
            <PixelCloud class="c3" :pattern="cloudC" :size="10" :opacity=".06" />
            <div class="stars" aria-hidden="true"></div>

            <div class="inner">
                <p class="eyebrow" v-reveal>{{ Hero.eyebrow }}</p>
                <h1 v-reveal="{ delay: 80 }">YunLiuCraft</h1>
                <p class="tagline" v-reveal="{ delay: 160 }">{{ Hero.tagline }}</p>
                <div class="actions" v-reveal="{ delay: 240 }">
                    <router-link class="btn-primary" to="/community">
                        <i class="iconfont icon-love"></i> 加入我们
                    </router-link>
                    <router-link class="btn-secondary" to="/rule">
                        <i class="iconfont icon-rule"></i> 阅读条约
                    </router-link>
                </div>
                <!-- 服务器实时状态(每 5 分钟自动刷新) -->
                <div class="status-row" v-reveal="{ delay: 280 }">
                    <ServerStatus />
                </div>
            </div>

            <!-- 数据条: 突出玩家最关心的信息(管理台"首页"页签维护, {version}/{games} 为动态占位符) -->
            <div class="stats glass" v-reveal="{ delay: 320 }">
                <div class="stat" v-for="(s, i) in Hero.stats" :key="i">
                    <b>{{ fill(s.value) }}</b><span>{{ s.label }}</span>
                </div>
            </div>

            <a class="cue" href="#features" aria-label="向下滚动">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 5v14M12 19l6-6M12 19l-6-6" stroke="currentColor" stroke-width="2"
                        stroke-linecap="round" stroke-linejoin="round" />
                </svg>
            </a>

            <!-- 公告条: 半透明胶囊, 贴在轮播图最底部; 公告与最新资讯谁新显示谁 -->
            <Announcement />
        </section>
    </div>
</template>

<script setup>
import PixelCloud from './PixelCloud.vue'
import ServerStatus from './ServerStatus.vue'
import Announcement from './Announcement.vue'
import { SERVER } from '../config'
// 轮播图清单: 用本地管理工具(npm run admin)的"轮播图"页签维护, 可上传/排序/增删
import banners from '../data/banners.json'
// 顶部文案与数据条: 用管理台"首页"页签维护; value 支持 {version}/{games} 动态占位符
import { hero as Hero } from '../data/home.json'
import games from '../data/games.json'

// 背景实景: 顺序即轮播顺序, 每 8 秒切换一张
const bgImages = banners

// 占位符解析: {version} → 站点版本, {games} → 玩法总数
const fill = s => String(s || '')
    .replace('{version}', SERVER.version || '')
    .replace('{games}', games.length)

// 三朵云的像素矩阵
const cloudA = [
    [0, 1, 1, 0],
    [1, 1, 1, 1]
]
const cloudB = [
    [0, 1, 1, 1, 0, 0],
    [1, 1, 1, 1, 1, 1],
    [0, 1, 1, 1, 1, 0]
]
const cloudC = [
    [0, 0, 1, 1, 1, 0, 0],
    [0, 1, 1, 1, 1, 1, 1, 0],
    [1, 1, 1, 1, 1, 1, 1, 1]
]
</script>

<style lang="less" scoped>
.hero-wrap {
    border-bottom: 1px solid var(--c-line);
}

.hero {
    position: relative;
    min-height: 100vh;
    padding: 150px 24px 64px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    background: var(--c-sky);

    // 实景背景 · 单张轮播(淡入淡出 + 缓推), 整体含蓄半透
    .hero-bg {
        position: absolute;
        inset: 0;
        overflow: hidden;
        z-index: 0;
        opacity: var(--hero-bg-opacity);

        img {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            opacity: 0;
            animation: BgCycle 40s linear infinite;
            will-change: opacity, transform;
            user-select: none;
            pointer-events: none;
        }
    }

    // 遮罩 · 让文字压得住画面
    .hero-veil {
        position: absolute;
        inset: 0;
        z-index: 1;
        background: var(--hero-veil);
    }

    // 像素云 · 漂移
    .c1 {
        position: absolute;
        top: 14%;
        left: 7%;
        z-index: 2;
        animation: Drift 26s ease-in-out infinite alternate;
    }

    .c2 {
        position: absolute;
        top: 24%;
        right: 8%;
        z-index: 2;
        animation: Drift 34s ease-in-out infinite alternate-reverse;
    }

    .c3 {
        position: absolute;
        bottom: 32%;
        left: 15%;
        z-index: 2;
        animation: Drift 42s ease-in-out infinite alternate;
    }

    // 星光 · 闪烁
    .stars {
        position: absolute;
        top: 0;
        left: 0;
        width: 700px;
        height: 460px;
        z-index: 2;
        pointer-events: none;

        &::after {
            content: '';
            position: absolute;
            top: 40px;
            left: 60px;
            width: 2px;
            height: 2px;
            border-radius: 50%;
            background: var(--c-star);
            box-shadow:
                90px 30px 0 -0.5px var(--c-star),
                210px 90px 0 0 var(--c-star),
                320px 40px 0 -0.5px var(--c-star),
                430px 120px 0 0 var(--c-star),
                540px 60px 0 -0.5px var(--c-star),
                150px 170px 0 0 var(--c-star),
                480px 200px 0 -0.5px var(--c-star),
                260px 210px 0 0 var(--c-star),
                600px 160px 0 0 var(--c-star),
                40px 220px 0 -0.5px var(--c-star);
            animation: Twinkle 3.2s ease-in-out infinite alternate;
        }
    }

    .inner {
        text-align: center;
        max-width: 820px;
        position: relative;
        z-index: 3;

        h1 {
            margin-top: 18px;
            font-size: clamp(3.2rem, 9vw, 5.6rem);
            font-weight: 800;
            letter-spacing: .02em;
            line-height: 1.02;
            text-shadow: 0 4px 24px rgba(0, 0, 0, .18);
        }

        .tagline {
            margin-top: 18px;
            font-size: clamp(1.08rem, 2.4vw, 1.3rem);
            color: var(--c-text-2);
        }

        .actions {
            margin-top: 36px;
            display: flex;
            gap: 14px;
            justify-content: center;
            flex-wrap: wrap;
        }

        .status-row {
            margin-top: 26px;
            display: flex;
            justify-content: center;
        }
    }

    // 数据条(亚克力玻璃 · 透出背景实景)
    .stats {
        margin-top: 44px;
        display: flex;
        width: min(640px, 100%);
        border: 1px solid var(--c-line);
        border-radius: var(--r-md);
        position: relative;
        z-index: 3;

        .stat {
            flex: 1;
            padding: 22px 12px;
            text-align: center;
            position: relative;

            // 分隔线: 渐变细线, 中间可见两端渐隐, 比硬边框柔和
            &+.stat::before {
                content: '';
                position: absolute;
                left: 0;
                top: 50%;
                transform: translateY(-50%);
                width: 1px;
                height: 44%;
                background: linear-gradient(to bottom, transparent, var(--c-line) 30% 70%, transparent);
            }

            b {
                font-size: 1.7rem;
                font-weight: 700;
                letter-spacing: -.02em;
                color: var(--c-accent);
                white-space: nowrap;
            }

            span {
                display: block;
                margin-top: 2px;
                font-size: .85rem;
                color: var(--c-text-3);
            }
        }
    }

    .cue {
        margin-top: 52px;
        color: var(--c-text-3);
        transition: color .2s;
        animation: Nudge 2.2s ease-in-out infinite;
        position: relative;
        z-index: 3;

        svg { width: 26px; height: 26px; }

        &:hover { color: var(--c-accent); }
    }
}

@keyframes Drift {
    from { transform: translateX(-5vw); }
    to { transform: translateX(5vw); }
}

@keyframes Twinkle {
    from { opacity: .35; }
    to { opacity: 1; }
}

@keyframes BgCycle {

    0% {
        opacity: 0;
        transform: scale(1.07);
    }

    3% {
        opacity: 1;
    }

    // 缓推: 从 1.07 慢慢缩到 1
    17% {
        opacity: 1;
        transform: scale(1);
    }

    22% {
        opacity: 0;
        transform: scale(1);
    }

    100% {
        opacity: 0;
        transform: scale(1);
    }
}

@keyframes Nudge {

    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(6px); }
}

@media (max-width: 860px) {
    .hero { padding-top: 120px; }

    .hero .stats {
        flex-wrap: wrap;

        .stat {
            flex: 1 1 50%;

            // 两列布局: 行首(奇数项)不显示竖分隔线
            &:nth-child(odd)::before { display: none; }

            // 从第三项起: 顶部横向渐变分隔线
            &:nth-child(n+3)::after {
                content: '';
                position: absolute;
                top: 0;
                left: 12%;
                right: 12%;
                height: 1px;
                background: linear-gradient(to right, transparent, var(--c-line) 25% 75%, transparent);
            }
        }
    }
}

@media (prefers-reduced-motion: reduce) {

    .hero .hero-bg img {
        animation: none;

        &:first-child { opacity: 1; }
    }
}
</style>
