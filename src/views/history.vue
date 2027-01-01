<template>
    <div class="page-history">
        <PageHead eyebrow="Chronicle" title="云琉编年史" sub="从 2019 年 10 岁的第一个服务器, 到 2026 年打赢复活赛 —— 一部由玩家亲手写下的史诗"
            img="/imgs/banner/banner1.jpg" />

        <div class="body">
            <!-- 章节锚点 -->
            <nav class="chapters" v-reveal>
                <a v-for="(ch, index) in Chapters" :key="ch.id" @click.prevent="goCh(ch.id)" :href="'#' + ch.id">
                    {{ '0' + (index + 1) }} · {{ ch.name }}
                </a>
            </nav>

            <!-- 章节 -->
            <section v-for="(ch, index) in Chapters" :key="ch.id" :id="ch.id" class="chapter"
                :class="{ future: ch.future }" v-reveal>
                <div class="ch-head">
                    <span class="cnum">{{ '0' + (index + 1) }}</span>
                    <div>
                        <h3>{{ ch.name }}</h3>
                        <span class="range">{{ ch.range }}</span>
                    </div>
                </div>
                <ul>
                    <li v-for="(e, ei) in ch.events" :key="ei" v-reveal="{ delay: ei * 40 }">
                        <span class="when">{{ e.when }}</span>
                        <div class="what">
                            <h4 :class="{ danger: e.danger }">{{ e.title }}</h4>
                            <p>{{ e.text }}</p>
                        </div>
                    </li>
                </ul>
            </section>

            <!-- 结语 -->
            <div class="ending" v-reveal>
                <p>"服务器的历史到此, 而文明的历史才刚刚开始。"</p>
                <router-link class="btn-primary" to="/community">
                    <i class="iconfont icon-love"></i> 成为历史的一部分
                </router-link>
            </div>
        </div>
    </div>
</template>

<script setup>
import PageHead from '../components/PageHead.vue'
// 内容数据: 用本地管理工具(npm run admin)维护, 保存后 Vite 会自动热更新
import Chapters from '../data/chapters.json'

function goCh(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<style lang="less" scoped>
.body {
    max-width: 1000px;
    margin: 0 auto;
    padding: 64px 24px 96px;

    @media (max-width: 640px) {
        padding: 44px 16px 72px;
    }
}

// 章节锚点
.chapters {
    display: flex;
    flex-wrap: wrap;
    gap: 10px;
    margin-bottom: 48px;

    a {
        padding: 8px 18px;
        border: 1px solid var(--c-line);
        border-radius: 999px;
        background: var(--c-surface);
        font-size: .9rem;
        font-weight: 600;
        color: var(--c-text-2);
        cursor: pointer;
        transition: border-color .2s, color .2s, background .2s;

        &:hover {
            border-color: var(--c-accent);
            color: var(--c-accent);
            background: var(--hover-tint);
        }
    }
}

.chapter {
    padding: 40px 0;

    &+.chapter { border-top: 1px solid var(--c-line); }

    .ch-head {
        display: flex;
        align-items: center;
        gap: 18px;

        .cnum {
            font-size: 2.4rem;
            font-weight: 800;
            letter-spacing: -.04em;
            color: var(--c-text-3);
            opacity: .55;
            line-height: 1;
        }

        h3 {
            font-size: 1.45rem;
            font-weight: 800;
            letter-spacing: .02em;
        }

        .range {
            display: block;
            margin-top: 4px;
            font-size: .85rem;
            color: var(--c-text-3);
        }
    }

    ul {
        margin-top: 26px;
        padding-left: 20px;
        border-left: 2px solid var(--c-line);

        li {
            position: relative;
            padding: 0 0 26px 26px;
            transition: transform .3s var(--ease-island);

            // 时间轴节点
            &::before {
                content: '';
                position: absolute;
                left: -7px;
                top: 8px;
                width: 12px;
                height: 12px;
                border-radius: 50%;
                background: var(--c-accent);
                box-shadow: 0 0 0 4px var(--hover-tint);
                transition: transform .3s var(--ease-island), box-shadow .3s;
            }

            &:last-child { padding-bottom: 0; }

            // hover: 节点放大发光, 条目轻移
            &:hover {
                transform: translateX(4px);

                &::before { transform: scale(1.35); box-shadow: 0 0 0 6px var(--hover-tint), 0 0 14px var(--c-accent); }
            }

            .when {
                display: inline-block;
                padding: 2px 12px;
                font-size: .8rem;
                font-weight: 700;
                color: var(--c-accent);
                background: var(--hover-tint);
                border-radius: 999px;
                font-variant-numeric: tabular-nums;
            }

            .what {
                margin-top: 10px;

                h4 {
                    font-size: 1.08rem;
                    font-weight: 700;

                    &.danger { color: #ef4444; }
                }

                p {
                    margin-top: 6px;
                    font-size: .93rem;
                    line-height: 1.85;
                    color: var(--c-text-2);
                    max-width: 640px;
                }
            }
        }
    }

    // 未来章: 深空底 + 虚线边(保留样式, 供未来"文明史"分册使用)
    &.future {
        margin-top: 8px;
        padding: 40px 32px;
        border: 1px dashed var(--c-line-strong);
        border-radius: var(--r-lg);
        background: var(--c-sky);
        overflow: hidden;

        ul { border-left-color: var(--c-line-strong); }
    }

    @media (max-width: 640px) {
        &.future { padding: 32px 20px; }
    }
}

.ending {
    margin-top: 64px;
    text-align: center;

    p {
        font-size: 1.15rem;
        font-weight: 600;
        color: var(--c-text);
    }

    .btn-primary { margin-top: 22px; }
}
</style>
