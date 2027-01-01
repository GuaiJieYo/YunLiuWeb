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

// 玩法列表(点击切换) · 文案以"城中人"视角书写 · 素材取自 serverdoc 玩法教程
const games = [
    {
        title: '文明模拟',
        soon: true
    },
    {
        title: '粘液科技',
        img: '/imgs/slimefun.jpg',
        info: '城郊的工业区昼夜不熄: 从一台矿物筛选机起步, 把流水线一路铺到全自动工厂。蕉币在传送带尽头哗哗作响 —— 龙渊城的每一份订单, 都在等一位肯钻研的工程师。'
    },
    {
        title: '龙渊城',
        img: '/imgs/longyuan.jpg',
        info: '2453 年灾变的尘埃落定后, 幸存者们在这片灾缘之地建起了新城。登上龙渊塔俯瞰全城, 去西街听一段旧事, 到璎珞湖畔看孔灯浮空 —— 这座城 24 小时不眠, 只差你这位新邻居。'
    },
    {
        title: '星露谷田园',
        img: '/imgs/starvalley.jpg',
        info: '城外有一片不受灾变惊扰的田园: 春种秋收, 临溪垂钓, 把收获做成一桌好菜寄给朋友。季节在变, 作物也跟着翻页 —— 记得给冬天留一间温室。'
    },
    {
        title: '公会与公会战',
        info: '在西街贴一张招募告示, 或者直接投奔别人的商队。公会签到、神石与 BUFF 一应俱全; 每周六 19:00, 竞技场的战鼓会准时为赛季公会战敲响。',
        keywords: ['公会城', '公会神石', '赛季公会战', '每周六 19:00']
    },
    {
        title: '领地与家园',
        info: '一把木锄, 两枚标记, 就能在云琉一号圈出属于你的地皮。权限由你亲手划定 —— 门后的世界, 只邀请你想邀请的人。',
        keywords: ['木锄圈地', '领地权限', '专属家园']
    },
    {
        title: '载具系统',
        info: '瓷溪川小镇旁的 4S 店里, 奇利汽车的各式载具明码标价。加满油出发, 让引擎声盖过整条公路 —— 飞机需要一段足够长的跑道, 起飞时记得抬头。',
        keywords: ['奇利汽车', '油量管理', '可以起飞的飞机']
    },
    {
        title: '精英怪与副本',
        info: '大地深处不时传来躁动 —— 精英怪正在世界各处刷新, 点击追踪即可寻迹而至。带上伙伴闯进副本传送门, 精英币和战利品都在深渊尽头等你。',
        keywords: ['点击追踪', '冒险者公会', '竞技场', '精英币']
    },
    {
        title: '技能成长',
        info: '每一次挖掘、耕作与战斗, 都会被这片土地记住。在不同的领域里积累成长、解锁专属技能 —— 你的每一分耕耘, 都会变成看得见的力量。',
        keywords: ['多领域成长', '专属技能']
    },
    {
        title: '四季流转',
        info: '这里的春天会开花, 冬天会落雪封河。树叶的颜色随季节变换, 农田的日历也跟着翻页 —— 在云琉一号, 时间是真实的。',
        keywords: ['真实季节', '落叶与降雪', '与种植联动']
    },
    {
        title: '龙渊轨道',
        info: '高铁站 5 台 8 线, 环形轨道绕城而行。考取建设许可后, 你甚至可以规划一条自己的线路 —— 把站点, 设在你的家门口。',
        keywords: ['MTR 铁路', '自主规划线路', '5 台 8 线']
    },
    {
        title: '商市与仓库',
        info: '商场、金融中心与箱子商店串起全城经济: 摆摊、收购、囤货, 让蕉币在你手里活起来。仓库系统帮你看好每一箱家当。',
        keywords: ['箱子商店', '仓库系统', '蕉币经济']
    },
    {
        title: '龙渊生活',
        info: '酿造一杯气泡饮, 在红包雨里手气最佳, 点一首歌给全城听, 换上 seasonal 称号与皮肤……文明之外, 生活自有它的热闹。',
        keywords: ['饮料酿造', '红包与点歌', '称号皮肤']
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
        // 玩法众多: 限高与舞台齐平, 内部滚动
        max-height: 460px;
        overflow-y: auto;
        padding: 2px 2px 2px 0;
        scrollbar-width: thin;

        &::-webkit-scrollbar { width: 6px; }
        &::-webkit-scrollbar-thumb { background: var(--c-line-strong); border-radius: 999px; }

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
