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
                <p class="sub">从工坊到副本, 从田舍到星轨 —— 云琉一号的每一种活法, 都等你亲自翻开</p>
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
                        <!-- 文明模拟: 星空主打面板 -->
                        <div v-if="current.soon" key="civ" class="soon-panel">
                            <PixelCloud class="s1" :pattern="cloudA" :size="14" :opacity=".12" />
                            <PixelCloud class="s2" :pattern="cloudB" :size="10" :opacity=".08" />
                            <div class="stars" aria-hidden="true"></div>
                            <span class="chapter">Signature · 主打玩法</span>
                            <h3>文明模拟</h3>
                            <p>跃迁门建成的第三年, 云琉一号的第一批城镇已在星光下点灯。建立城镇、发展经济、缔结联盟……<b>每一座城市的历史, 都由它的居民亲手创造</b> —— 而你, 将在哪个坐标落笔?</p>
                        </div>

                        <!-- 图文玩法: 大图 + 玻璃说明条 -->
                        <div v-else-if="current.img" :key="current.title" class="pic">
                            <img v-lazy="current.img" :alt="current.title">
                            <div class="cap glass">
                                <h3>{{ current.title }}</h3>
                                <p>{{ current.info }}</p>
                            </div>
                        </div>

                        <!-- 无图玩法: 文字舞台 -->
                        <div v-else :key="current.title" class="text-stage">
                            <PixelCloud class="s1" :pattern="cloudA" :size="14" :opacity=".1" />
                            <PixelCloud class="s2" :pattern="cloudB" :size="10" :opacity=".07" />
                            <div class="stars" aria-hidden="true"></div>
                            <span class="idx-bg" aria-hidden="true">{{ idxText }}</span>
                            <div class="t-body">
                                <h3>{{ current.title }}</h3>
                                <p>{{ current.info }}</p>
                                <div class="keywords">
                                    <span v-for="k in current.keywords" :key="k">{{ k }}</span>
                                </div>
                            </div>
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
// 玩法数据: 用本地管理工具(npm run admin)维护, 保存后 Vite 会自动热更新
import games from '../data/games.json'

const FeatureList = [
    {
        title: '公平',
        en: 'Fair',
        text: '在这片土地上没有特权阶层。一套简明的法则保护着每个人的体验, 却从不以"规则"为名折断你的自由。',
        icon: 'icon-fair'
    },
    {
        title: '自由',
        en: 'Freedom',
        text: '生存者、生电佬、建筑师, 各自都能在这里找到活法。有野心和能力的开拓者, 甚至可以亲手建立并管理一座属于自己的城镇。',
        icon: 'icon-world'
    },
    {
        title: '和谐',
        en: 'Harmony',
        text: '城里的人处得像街坊: 聊的不止方块, 还有生活里的柴米油盐。倘若撞见恶意, 反馈系统与巡城的管理组随时为你出头。',
        icon: 'icon-love'
    },
    {
        title: '敬业',
        en: 'Dedication',
        text: '管理组是一群用爱发电的"市民", 他们耐心听取每一位旅人的意见, 不断打磨这座城的每一处细节。',
        icon: 'icon-admins'
    }
]

const active = ref(0)
const current = computed(() => games[active.value])
// 文字舞台上的巨型编号水印
const idxText = computed(() => String(active.value + 1).padStart(2, '0'))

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

    @media (max-width: 640px) {
        padding: 64px 18px 24px;

        ul { margin-top: 32px; }
    }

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
                transition: color .25s, transform .3s var(--ease-island);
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
                transition: color .25s, transform .3s var(--ease-island);
            }

            &:hover {
                .num { color: var(--c-accent); transform: translateX(5px); }
                i { color: var(--c-accent); transform: translateY(-5px) rotate(-8deg) scale(1.12); }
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

    @media (max-width: 640px) {
        padding: 64px 18px;
    }

    .switcher {
        margin-top: 56px;
        display: grid;
        grid-template-columns: 250px 1fr;
        gap: 28px;
        align-items: stretch;

        @media (max-width: 640px) {
            margin-top: 32px;
        }
    }

    // 玩法列表
    .tabs {
        display: flex;
        flex-direction: column;
        gap: 10px;
        // 玩法众多: 限高与舞台齐平, 内部滚动
        max-height: 460px;
        overflow-y: auto;
        // 关键修复: 上下 padding 给渐隐带留缓冲, 右侧 padding 给 hover/active
        // 的 translateX 位移留空间 —— 按钮本体永远在裁剪区之外, 不再被挡住一部分
        padding: 14px 16px 14px 2px;
        scrollbar-width: none;
        // 上下渐隐: 渐隐带收窄在 padding 缓冲区内, 不会咬到按钮本体
        -webkit-mask-image: linear-gradient(to bottom, transparent, #000 14px, #000 calc(100% - 14px), transparent);
        mask-image: linear-gradient(to bottom, transparent, #000 14px, #000 calc(100% - 14px), transparent);

        &::-webkit-scrollbar { display: none; }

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
                transition: color .25s, transform .3s var(--ease-island);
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

                .idx { transform: translateY(-2px) scale(1.18); }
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
                transition: transform .8s var(--ease);
            }

            // hover 时画面轻轻呼吸放大, 像窗外的城市活了起来
            &:hover img { transform: scale(1.045); }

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

        // 文明模拟 · 星空主打面板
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

        // 无图玩法 · 文字舞台
        .text-stage {
            position: relative;
            height: 100%;
            min-height: 420px;
            border-radius: var(--r-lg);
            border: 1px solid var(--c-line);
            background: var(--c-sky);
            overflow: hidden;
            display: flex;
            align-items: center;
            padding: 48px 56px;

            .s1 {
                position: absolute;
                top: 10%;
                right: 8%;
                animation: CloudDrift 26s ease-in-out infinite alternate;
            }

            .s2 {
                position: absolute;
                bottom: 12%;
                left: 6%;
                animation: CloudDrift 34s ease-in-out infinite alternate-reverse;
            }

            .stars {
                position: absolute;
                inset: 0;
                pointer-events: none;

                &::after {
                    content: '';
                    position: absolute;
                    top: 16%;
                    left: 12%;
                    width: 2px;
                    height: 2px;
                    border-radius: 50%;
                    background: var(--c-star);
                    box-shadow:
                        140px 40px 0 -0.5px var(--c-star),
                        300px 90px 0 0 var(--c-star),
                        460px 30px 0 -0.5px var(--c-star),
                        620px 120px 0 0 var(--c-star),
                        780px 60px 0 -0.5px var(--c-star),
                        240px 220px 0 0 var(--c-star),
                        560px 250px 0 -0.5px var(--c-star),
                        100px 300px 0 0 var(--c-star);
                    animation: StarTwinkle 3.2s ease-in-out infinite alternate;
                }
            }

            // 巨型编号水印
            .idx-bg {
                position: absolute;
                right: 28px;
                bottom: -34px;
                font-size: clamp(9rem, 18vw, 15rem);
                font-weight: 800;
                letter-spacing: -.05em;
                color: var(--c-text);
                opacity: .05;
                line-height: 1;
                user-select: none;
                pointer-events: none;
                font-variant-numeric: tabular-nums;
            }

            .t-body {
                position: relative;
                z-index: 1;
                max-width: 560px;

                h3 {
                    font-size: clamp(1.7rem, 3vw, 2.2rem);
                    font-weight: 800;
                    letter-spacing: .03em;
                    color: var(--c-text);
                }

                p {
                    margin-top: 16px;
                    font-size: .99rem;
                    line-height: 2;
                    color: var(--c-text-2);
                }
            }

            .keywords {
                margin-top: 22px;
                display: flex;
                flex-wrap: wrap;
                gap: 10px;

                span {
                    padding: 6px 16px;
                    font-size: .84rem;
                    font-weight: 600;
                    color: var(--c-text-2);
                    border: 1px dashed var(--c-line-strong);
                    border-radius: 999px;
                    background: var(--hover-tint);
                    transition: border-color .25s, color .25s, transform .25s var(--ease-island);

                    &:hover {
                        border-color: var(--c-accent);
                        color: var(--c-accent);
                        transform: translateY(-2px);
                    }
                }
            }

            @media (max-width: 640px) {
                padding: 32px 24px;

                .idx-bg { font-size: 8rem; right: 12px; bottom: -22px; }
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
            padding: 2px 2px 8px;
            scrollbar-width: none;
            // 横向列表不需要纵向渐隐, 重置掉避免咬到按钮顶底
            -webkit-mask-image: none;
            mask-image: none;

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
