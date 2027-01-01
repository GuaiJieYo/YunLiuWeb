<template>
    <div class="features-wrap">
        <!-- 特色 · 编号大列表 -->
        <section id="features" class="features">
            <div class="section-head" v-reveal>
                <span class="eyebrow">Why YunLiuCraft</span>
                <h2>我们的特色</h2>
                <p class="sub">加入 YunLiuCraft, 你将会获得与其他服务器截然不同的体验</p>
            </div>
            <ul>
                <li v-for="(item, index) in FeatureList" :key="index" v-reveal="{ delay: index * 60 }">
                    <span class="num">0{{ index + 1 }}</span>
                    <div class="body">
                        <h3>{{ item.title }}<small>{{ item.en }}</small></h3>
                        <p>{{ item.text }}</p>
                    </div>
                    <i class="iconfont" :class="item.icon"></i>
                </li>
            </ul>
        </section>

        <!-- 玩法 · 点击切换 -->
        <section id="gameplay" class="gameplay">
            <div class="section-head" v-reveal>
                <span class="eyebrow">Gameplay</span>
                <h2>多种玩法任你选择</h2>
                <p class="sub">粘液科技 · 龙渊城 · 星露谷, 还有公会、领地、载具等 20+ 特色玩法 —— 点击左侧切换, 一个一个看</p>
            </div>

            <div class="switcher" v-reveal>
                <!-- 玩法列表 -->
                <div class="tabs" role="tablist" aria-label="玩法切换">
                    <button v-for="(item, i) in games" :key="item.title" role="tab"
                        :aria-selected="active === i" :class="{ active: active === i }" @click="active = i">
                        <span class="idx">0{{ i + 1 }}</span>
                        <span class="name">{{ item.title }}</span>
                        <small v-if="item.soon" class="soon-badge">主打玩法</small>
                    </button>
                </div>

                <!-- 展示舞台 -->
                <div class="stage">
                    <Transition name="Swap" mode="out-in">
                        <!-- 普通玩法: 大图 + 玻璃说明条 -->
                        <div v-if="!current.soon" :key="current.title" class="pic">
                            <img v-lazy="current.img" :alt="current.title">
                            <div class="cap glass">
                                <h3>{{ current.title }}</h3>
                                <p>{{ current.info }}</p>
                            </div>
                        </div>

                        <!-- 文明模拟: 星空主打面板 -->
                        <div v-else key="civ" class="soon-panel">
                            <PixelCloud class="s1" :pattern="cloudA" :size="14" :opacity=".12" />
                            <PixelCloud class="s2" :pattern="cloudB" :size="10" :opacity=".08" />
                            <div class="stars" aria-hidden="true"></div>
                            <span class="chapter">Signature · 主打玩法</span>
                            <h3>文明模拟</h3>
                            <p>在云琉世界, 玩家不止生存, 更缔造文明: 建立城镇、发展经济、缔结联盟……<b>每一座城市的历史, 都由它的居民亲手创造。</b></p>
                        </div>
                    </Transition>
                </div>
            </div>
        </section>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import PixelCloud from './PixelCloud.vue'

const FeatureList = [
    {
        title: '公平',
        en: 'Fair',
        text: '我们有着一套简明而有效的游戏法规。这套游戏法规保护着所有玩家的游戏体验，同时也不会限制玩家的"自由"。',
        icon: 'icon-fair'
    },
    {
        title: '自由',
        en: 'Freedom',
        text: '生存玩家、生电玩家和建筑玩家都可以在这里和谐相处，有野心和能力的玩家甚至可以创建并管理自己的城镇。',
        icon: 'icon-world'
    },
    {
        title: '和谐',
        en: 'Harmony',
        text: '这个社区里的所有人都是和和睦睦的一家人，时刻友善相处。交流内容也不再仅限于 Minecraft，而是还有更多方面的生活讨论。如果遭遇到恶意，欢迎使用反馈系统。',
        icon: 'icon-love'
    },
    {
        title: '敬业',
        en: 'Dedication',
        text: '本服聚集着一批用爱发电的小伙伴，他们是服务器负责任、有热心并乐于帮助玩家的业余管理。他们会耐心听取玩家的意见，不断改进，共同营造更好的游戏体验。',
        icon: 'icon-admins'
    }
]

// 玩法列表(点击切换) · 文明模拟: 上线后将成为主打玩法, 故列第一位
const games = [
    {
        title: '文明模拟',
        soon: true
    },
    {
        title: '粘液科技',
        img: '/imgs/slimefun.jpg',
        info: '以粘液科技为核心的科技线玩法, 从基础的机器到全自动工业流水线, 数百种物品等你研究解锁。搭配仓库系统与箱子商店, 让你的工厂昼夜运转, 蕉币滚滚而来。'
    },
    {
        title: '龙渊城',
        img: '/imgs/longyuan.jpg',
        info: '历经七版设计、完全原创的大型主城, 国风与赛博在此交融。龙渊塔、西街、竞技场、环球市场……不只是观赏建筑: 商场可以购物, 竞技场可以公会战, 处处都有真实功能。'
    },
    {
        title: '星露谷田园',
        img: '/imgs/starvalley.jpg',
        info: '种植作物、垂钓湖畔, 体验牧场物语式的悠闲生活。收获的农产品与鱼类可以烹饪、出售或赠予好友, 再配合季节系统感受四季流转, 是养老玩家的快乐老家。'
    }
]

const active = ref(0)
const current = computed(() => games[active.value])

// 预告面板装饰用云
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
.features {
    max-width: 1200px;
    margin: 0 auto;
    padding: 104px 24px 40px;

    ul {
        margin-top: 56px;

        li {
            display: grid;
            grid-template-columns: 96px 1fr 72px;
            gap: 24px;
            align-items: start;
            padding: 42px 8px;
            border-top: 1px solid var(--c-line);
            transition: background .25s;

            &:last-child { border-bottom: 1px solid var(--c-line); }

            &:hover { background: var(--hover-tint); }

            .num {
                font-size: 2.1rem;
                font-weight: 700;
                letter-spacing: -.03em;
                color: var(--c-text-3);
                line-height: 1.1;
                transition: color .25s;
            }

            .body {
                h3 {
                    font-size: 1.35rem;
                    font-weight: 700;
                    letter-spacing: -.01em;

                    small {
                        margin-left: 12px;
                        font-size: .85rem;
                        font-weight: 500;
                        letter-spacing: .08em;
                        text-transform: uppercase;
                        color: var(--c-text-3);
                    }
                }

                p {
                    margin-top: 12px;
                    max-width: 720px;
                    font-size: 1rem;
                    line-height: 1.85;
                    color: var(--c-text-2);
                }
            }

            i {
                font-size: 1.9rem;
                color: var(--c-text-3);
                justify-self: end;
                transition: color .25s;
            }

            &:hover {
                .num { color: var(--c-accent); }
                i { color: var(--c-accent); }
            }
        }
    }

    @media (max-width: 640px) {
        ul li {
            grid-template-columns: 56px 1fr;
            padding: 30px 4px;

            i { display: none; }
            .num { font-size: 1.5rem; }
        }
    }
}

.gameplay {
    max-width: 1200px;
    margin: 0 auto;
    padding: 104px 24px;

    .switcher {
        margin-top: 56px;
        display: grid;
        grid-template-columns: 250px 1fr;
        gap: 28px;
        align-items: stretch;
    }

    // 玩法列表
    .tabs {
        display: flex;
        flex-direction: column;
        gap: 10px;

        button {
            position: relative;
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 18px 20px;
            border: 1px solid var(--c-line);
            border-radius: var(--r-md);
            background: var(--c-surface);
            cursor: pointer;
            text-align: left;
            transition: border-color .25s, background .25s, transform .25s var(--ease);

            .idx {
                font-size: 1.15rem;
                font-weight: 700;
                letter-spacing: -.02em;
                color: var(--c-text-3);
                transition: color .25s;
            }

            .name {
                font-size: 1.05rem;
                font-weight: 600;
                color: var(--c-text-2);
                transition: color .25s;
            }

            .soon-badge {
                margin-left: auto;
                padding: 2px 9px;
                font-size: .72rem;
                font-weight: 600;
                color: var(--c-accent);
                border: 1px dashed var(--c-accent);
                border-radius: 999px;
                white-space: nowrap;
            }

            // 选中态: 左侧琥珀指示条
            &::before {
                content: '';
                position: absolute;
                left: 0;
                top: 50%;
                translate: 0 -50%;
                width: 3px;
                height: 0;
                border-radius: 999px;
                background: var(--c-accent);
                transition: height .3s var(--ease);
            }

            &:hover {
                border-color: var(--c-line-strong);
                background: var(--hover-tint);
                transform: translateX(3px);
            }

            &.active {
                border-color: var(--c-accent);
                background: var(--hover-tint);
                transform: translateX(6px);

                &::before { height: 55%; }

                .idx, .name { color: var(--c-accent); }
            }
        }
    }

    // 展示舞台
    .stage {
        min-height: 420px;
        position: relative;

        .pic {
            position: relative;
            height: 100%;
            min-height: 420px;
            border-radius: var(--r-lg);
            overflow: hidden;
            border: 1px solid var(--c-line);

            img {
                position: absolute;
                inset: 0;
                width: 100%;
                height: 100%;
                object-fit: cover;
                user-select: none;
            }

            // 玻璃说明条 · 浮在图底部
            .cap {
                position: absolute;
                left: 18px;
                right: 18px;
                bottom: 18px;
                padding: 20px 24px;
                border-radius: var(--r-md);
                border: 1px solid var(--c-line);

                h3 {
                    font-size: 1.3rem;
                    font-weight: 700;
                    color: var(--c-text);
                }

                p {
                    margin-top: 8px;
                    font-size: .92rem;
                    line-height: 1.8;
                    color: var(--c-text-2);
                }
            }
        }

        // 文明模拟 · 星空预告面板
        .soon-panel {
            position: relative;
            height: 100%;
            min-height: 420px;
            border-radius: var(--r-lg);
            border: 1px solid var(--c-line);
            background: var(--c-sky);
            overflow: hidden;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: 40px 28px;

            .s1 {
                position: absolute;
                top: 12%;
                left: 8%;
                animation: CloudDrift 26s ease-in-out infinite alternate;
            }

            .s2 {
                position: absolute;
                bottom: 14%;
                right: 8%;
                animation: CloudDrift 34s ease-in-out infinite alternate-reverse;
            }

            .stars {
                position: absolute;
                inset: 0;
                pointer-events: none;

                &::after {
                    content: '';
                    position: absolute;
                    top: 18%;
                    left: 14%;
                    width: 2px;
                    height: 2px;
                    border-radius: 50%;
                    background: var(--c-star);
                    box-shadow:
                        120px 30px 0 -0.5px var(--c-star),
                        260px 80px 0 0 var(--c-star),
                        420px 20px 0 -0.5px var(--c-star),
                        560px 100px 0 0 var(--c-star),
                        700px 50px 0 -0.5px var(--c-star),
                        200px 180px 0 0 var(--c-star),
                        520px 200px 0 -0.5px var(--c-star),
                        80px 240px 0 0 var(--c-star),
                        640px 260px 0 0 var(--c-star),
                        340px 300px 0 -0.5px var(--c-star);
                    animation: StarTwinkle 3.2s ease-in-out infinite alternate;
                }
            }

            .chapter {
                font-size: .82rem;
                font-weight: 600;
                letter-spacing: .22em;
                text-transform: uppercase;
                color: var(--c-accent);
            }

            h3 {
                margin-top: 12px;
                font-size: clamp(1.9rem, 3.6vw, 2.5rem);
                font-weight: 800;
                letter-spacing: .04em;
                color: var(--c-text);
            }

            p {
                margin-top: 16px;
                max-width: 480px;
                font-size: .98rem;
                line-height: 1.9;
                color: var(--c-text-2);

                b { color: var(--c-accent); }
            }
        }
    }

    // 切换动画
    .Swap-enter-active { transition: opacity .35s var(--ease), transform .35s var(--ease); }
    .Swap-leave-active { transition: opacity .22s var(--ease), transform .22s var(--ease); }

    .Swap-enter-from {
        opacity: 0;
        transform: translateY(14px) scale(.985);
    }

    .Swap-leave-to {
        opacity: 0;
        transform: translateY(-8px) scale(.99);
    }

    @media (max-width: 860px) {
        .switcher {
            grid-template-columns: 1fr;
            gap: 18px;
        }

        // 列表横滑
        .tabs {
            flex-direction: row;
            overflow-x: auto;
            padding-bottom: 6px;
            scrollbar-width: none;

            &::-webkit-scrollbar { display: none; }

            button {
                flex-shrink: 0;
                padding: 13px 18px;

                &.active { transform: none; }
                &:hover { transform: none; }

                .idx { display: none; }
                .soon-badge { margin-left: 6px; }
            }
        }

        .stage .pic .cap {
            left: 12px;
            right: 12px;
            bottom: 12px;
            padding: 14px 16px;
        }
    }
}

@keyframes CloudDrift {
    from { transform: translateX(-14px); }
    to { transform: translateX(14px); }
}

@keyframes StarTwinkle {
    from { opacity: .4; }
    to { opacity: 1; }
}
</style>
