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
                <p class="sub">从陨石灾变到星海远征 —— 这里是 YunLiuCraft 的世界观, 也是文明模拟的舞台</p>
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
                <p class="quote">"开拓时代的大幕已经拉开, <b>这片星系的故事, 由你来续写。</b>"</p>
                <router-link class="btn-secondary" to="/news#history">
                    <i class="iconfont icon-folder"></i> 查看云琉编年史
                </router-link>
            </div>
        </div>
    </section>
</template>

<script setup>
import PixelCloud from './PixelCloud.vue'

// 世界观时间轴 · 取自 serverdoc《世界观》
const Timeline = [
    {
        year: '2453',
        title: '陨石灾变',
        text: '12 月 11 日, 陨石雨袭击云棠河西星辰市, 撞击点附近出现神秘力量, 全国通讯中断 —— 旧时代就此落幕。'
    },
    {
        year: '2454',
        title: '家园重建',
        text: '云棠联合救援局成立, 承诺五年内安置 1200 余万难民。面对质疑, 天督陆承影说: 我们没有"能不能", 只有"什么时候"。'
    },
    {
        year: '2458',
        title: '重逢之日',
        text: '最后一批难民抵达新城, 五年承诺提前兑现。这一天被定为"云棠难民安置纪念日"。'
    },
    {
        year: '2466',
        title: '远征启航',
        text: '地球远征舰队出发, 驶向未知的深空, 为人类寻找新的家园。'
    },
    {
        year: '2508',
        title: '云琉星系',
        text: '舰队传来讯号: 新家园被发现! 星系代号 YL-35421, 三颗宜居行星命名为云琉一号、二号、三号。'
    },
    {
        year: '2512',
        title: '开拓时代',
        text: '地球与云琉一号之间的跃迁门建成, "开拓时代"正式开始 —— 而你, 正是下一批抵达的开拓者。'
    }
]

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
