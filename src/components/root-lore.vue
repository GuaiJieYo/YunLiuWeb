<template>
    <section id="lore" class="lore">
        <!-- 深空装饰 -->
        <PixelCloud class="d1" :pattern="cloudA" :size="14" :opacity=".1" />
        <PixelCloud class="d2" :pattern="cloudB" :size="10" :opacity=".07" />
        <div class="stars" aria-hidden="true"></div>

        <div class="inner">
            <div class="section-head" v-reveal>
                <span class="eyebrow">The Universe</span>
                <h2>云琉纪元</h2>
                <p class="sub">{{ Lore.sub }}</p>
            </div>

            <!-- 时间轴 -->
            <ol class="timeline">
                <li v-for="(item, index) in Timeline" :key="item.year" v-reveal="{ delay: index * 70 }">
                    <span class="year">{{ item.year }}</span>
                    <span class="node" aria-hidden="true"></span>
                    <div class="body">
                        <h3>{{ item.title }}</h3>
                        <p>{{ item.text }}</p>
                    </div>
                </li>
            </ol>

            <!-- 尾声 -->
            <div class="ending" v-reveal>
                <p class="quote" v-html="Lore.quote"></p>
                <router-link class="btn-secondary" to="/history">
                    <i class="iconfont icon-folder"></i> 查看云琉编年史
                </router-link>
            </div>
        </div>
    </section>
</template>

<script setup>
import PixelCloud from './PixelCloud.vue'
// 云琉纪元数据: 用本地管理工具(npm run admin)"首页"页签维护, quote 支持 <b> 标签
import { lore } from '../data/home.json'

const Lore = lore
// 世界观时间轴 · 数据化(原取自 serverdoc《世界观》)
const Timeline = lore.timeline

const cloudA = [
    [0, 1, 1, 0],
    [1, 1, 1, 1]
]
const cloudB = [
    [0, 1, 1, 1, 0, 0],
    [1, 1, 1, 1, 1, 1],
    [0, 1, 1, 1, 1, 0]
]
</script>

<style lang="less" scoped>
.lore {
    position: relative;
    padding: 110px 24px 96px;
    background: var(--c-sky);
    border-top: 1px solid var(--c-line);
    border-bottom: 1px solid var(--c-line);
    overflow: hidden;

    .d1 {
        position: absolute;
        top: 9%;
        right: 10%;
        animation: LoreDrift 30s ease-in-out infinite alternate;
    }

    .d2 {
        position: absolute;
        bottom: 12%;
        left: 6%;
        animation: LoreDrift 38s ease-in-out infinite alternate-reverse;
    }

    .stars {
        position: absolute;
        inset: 0;
        pointer-events: none;

        &::after {
            content: '';
            position: absolute;
            top: 12%;
            left: 10%;
            width: 2px;
            height: 2px;
            border-radius: 50%;
            background: var(--c-star);
            box-shadow:
                180px 40px 0 -0.5px var(--c-star),
                380px 90px 0 0 var(--c-star),
                560px 30px 0 -0.5px var(--c-star),
                760px 120px 0 0 var(--c-star),
                980px 60px 0 -0.5px var(--c-star),
                300px 200px 0 0 var(--c-star),
                620px 230px 0 -0.5px var(--c-star),
                120px 300px 0 0 var(--c-star),
                880px 320px 0 0 var(--c-star),
                480px 380px 0 -0.5px var(--c-star);
            animation: LoreTwinkle 3.4s ease-in-out infinite alternate;
        }
    }

    .inner {
        max-width: 1200px;
        margin: 0 auto;
        position: relative;
        z-index: 1;
    }

    // 横向时间轴
    .timeline {
        margin-top: 64px;
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 18px;

        li {
            position: relative;
            padding-top: 8px;
            transition: transform .35s var(--ease-island);

            // 连接线: 节点之间的星路
            &::before {
                content: '';
                position: absolute;
                top: 47px;
                left: 34px;
                right: -18px;
                height: 1px;
                background: var(--c-line-strong);
            }

            &:last-child::before { display: none; }

            .year {
                display: block;
                font-size: 1.6rem;
                font-weight: 800;
                letter-spacing: -.02em;
                color: var(--c-accent);
                font-variant-numeric: tabular-nums;
                transition: transform .35s var(--ease-island);
            }

            .node {
                display: block;
                width: 11px;
                height: 11px;
                margin: 14px 0 16px;
                border-radius: 50%;
                background: var(--c-accent);
                box-shadow: 0 0 0 4px var(--hover-tint);
                transition: transform .35s var(--ease-island), box-shadow .35s;
            }

            h3 {
                font-size: 1.05rem;
                font-weight: 700;
                margin-bottom: 8px;
            }

            p {
                font-size: .86rem;
                line-height: 1.75;
                color: var(--c-text-2);
            }

            // hover: 节点点亮扩散, 整张卡片像被星光照亮一样浮起
            &:hover {
                transform: translateY(-6px);

                .year { transform: scale(1.06); }
                .node {
                    transform: scale(1.5);
                    box-shadow: 0 0 0 7px var(--hover-tint), 0 0 18px var(--c-accent);
                }
            }
        }
    }

    // 尾声
    .ending {
        margin-top: 72px;
        text-align: center;

        .quote {
            font-size: clamp(1.1rem, 2.2vw, 1.35rem);
            line-height: 1.8;
            color: var(--c-text);

            b { color: var(--c-accent); }
        }

        .btn-secondary {
            margin-top: 26px;
        }
    }

    @media (max-width: 960px) {
        .timeline {
            grid-template-columns: 1fr 1fr;
            gap: 28px 22px;

            li::before { display: none; }
        }
    }

    @media (max-width: 560px) {
        .timeline { grid-template-columns: 1fr; }
    }
}

@keyframes LoreDrift {
    from { transform: translateX(-12px); }
    to { transform: translateX(12px); }
}

@keyframes LoreTwinkle {
    from { opacity: .4; }
    to { opacity: 1; }
}
</style>
