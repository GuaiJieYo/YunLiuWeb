<template>
    <div class="page-news">
        <PageHead eyebrow="News & Chronicle" title="资讯与编年史" sub="服务器的大事小情, 以及它一路走来的全部历史"
            :img="BG.news" />

        <div class="body">
            <!-- 资讯动态 -->
            <section id="news" class="block">
                <div class="block-head" v-reveal>
                    <span class="num">01</span>
                    <div>
                        <h2>资讯动态</h2>
                        <span class="range">重启之后的大事小情</span>
                    </div>
                </div>

                <div class="list">
                    <article v-for="(n, index) in News" :key="n.title" class="card" :class="{ soon: n.soon }"
                        v-reveal="{ delay: Math.min(index, 6) * 45 }">
                        <div class="when">
                            <span class="date">{{ n.date }}</span>
                            <span class="tag" :class="n.type">{{ n.typeName }}</span>
                        </div>
                        <div class="what">
                            <h3>{{ n.title }}</h3>
                            <p>{{ n.text }}</p>
                        </div>
                    </article>
                </div>

                <div class="tip" v-reveal>
                    <i class="iconfont icon-feedback"></i>
                    有新闻要爆料? 欢迎通过 QQ <b>{{ SERVER.recruitQQ }}</b> 投稿, 我们会择优刊登
                </div>
            </section>

            <!-- 服务器编年史 -->
            <section id="chronicle" class="block">
                <div class="block-head" v-reveal>
                    <span class="num">02</span>
                    <div>
                        <h2>服务器编年史</h2>
                        <span class="range">从 2019 年 10 岁的第一个服务器, 到 2026 年打赢复活赛</span>
                    </div>
                </div>

                <Timeline :chapters="Chapters" />
            </section>
        </div>
    </div>
</template>

<script setup>
import PageHead from '../components/PageHead.vue'
import Timeline from '../components/Timeline.vue'
import { SERVER, BACKGROUNDS as BG } from '../config'
// 内容数据: 用本地管理工具(npm run admin)维护, 保存后 Vite 会自动热更新
import News from '../data/news.json'
import Chapters from '../data/chapters.json'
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

// 两个大区块
.block {
    &+.block {
        margin-top: 88px;
        padding-top: 64px;
        border-top: 1px solid var(--c-line);
    }
}

.block-head {
    display: flex;
    align-items: center;
    gap: 18px;
    margin-bottom: 40px;

    .num {
        font-size: 2.6rem;
        font-weight: 800;
        letter-spacing: -.04em;
        color: var(--c-text-3);
        opacity: .55;
        line-height: 1;
    }

    h2 {
        font-size: 1.6rem;
        font-weight: 800;
        letter-spacing: .02em;
    }

    .range {
        display: block;
        margin-top: 4px;
        font-size: .88rem;
        color: var(--c-text-3);
    }
}

// ---- 资讯列表: 一行一条 ----
.list {
    display: flex;
    flex-direction: column;
    gap: 12px;
}

.card {
    display: grid;
    grid-template-columns: 170px 1fr;
    gap: 22px;
    align-items: start;
    padding: 22px 26px;
    border: 1px solid var(--c-line);
    border-radius: var(--r-md);
    background: var(--c-surface);
    transition: border-color .25s, transform .35s var(--ease-island), box-shadow .3s;

    &:hover {
        border-color: var(--c-line-strong);
        transform: translateX(5px) scale(1.008);
        box-shadow: var(--shadow-sm);

        .date { color: var(--c-accent); }
        .tag { transform: scale(1.06); }
    }

    // 预告条目: 虚线框 + 深空底
    &.soon {
        border-style: dashed;
        background: var(--c-sky);

        h3 { color: var(--c-text); }
        p { color: var(--c-text-2); }
    }

    .when {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding-top: 2px;

        .date {
            font-size: .85rem;
            font-weight: 700;
            color: var(--c-text-3);
            font-variant-numeric: tabular-nums;
            white-space: nowrap;
            transition: color .25s;
        }

        .tag {
            align-self: flex-start;
            padding: 3px 12px;
            font-size: .78rem;
            font-weight: 700;
            border-radius: 999px;
            color: var(--c-on-accent);
            background: var(--c-accent);
            transition: transform .3s var(--ease-island);

            &.tech, &.promo, &.test { background: var(--c-text-3); }
            &.rule, &.wiki, &.reform { background: var(--c-text-2); }
            &.next {
                background: transparent;
                color: var(--c-accent);
                border: 1px dashed var(--c-accent);
            }
        }
    }

    h3 {
        font-size: 1.12rem;
        font-weight: 700;
        letter-spacing: -.01em;
    }

    p {
        margin-top: 7px;
        font-size: .92rem;
        line-height: 1.8;
        color: var(--c-text-2);
    }

    @media (max-width: 640px) {
        grid-template-columns: 1fr;
        gap: 10px;

        .when {
            flex-direction: row;
            align-items: center;
        }
    }
}

.tip {
    margin-top: 40px;
    padding: 18px 24px;
    display: flex;
    align-items: center;
    gap: 12px;
    border: 1px solid var(--c-line);
    border-radius: var(--r-md);
    background: var(--c-bg-soft);
    color: var(--c-text-2);
    font-size: .95rem;

    i { color: var(--c-accent); font-size: 1.2rem; }
    b { color: var(--c-accent); }
}
</style>
