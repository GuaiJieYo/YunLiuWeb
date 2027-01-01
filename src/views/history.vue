<template>
    <div class="page-history">
        <PageHead eyebrow="Civilization" title="文明史" sub="服务器的历史由服主书写, 而这一页 —— 只记录玩家亲手创造的一切"
            :img="BG.history" />

        <div class="body">
            <!-- 章节锚点 -->
            <nav class="chapters" v-reveal>
                <a v-for="(ch, index) in Chapters" :key="ch.id" @click.prevent="goCh(ch.id)" :href="'#' + ch.id">
                    {{ '0' + (index + 1) }} · {{ ch.name }}
                </a>
            </nav>

            <!-- 章节时间轴 -->
            <Timeline :chapters="Chapters" />

            <!-- 结语 -->
            <div class="ending" v-reveal>
                <p>"服务器的历史仍在续写, 而玩家创造的文明才刚刚翻开第一页 —— 下一章, 由你来写。"</p>
                <router-link class="btn-primary" to="/community">
                    <i class="iconfont icon-love"></i> 成为文明的一部分
                </router-link>
            </div>
        </div>
    </div>
</template>

<script setup>
import PageHead from '../components/PageHead.vue'
import Timeline from '../components/Timeline.vue'
import { BACKGROUNDS as BG } from '../config'
// 内容数据: 用本地管理工具(npm run admin)维护, 保存后 Vite 会自动热更新
import Chapters from '../data/civilization.json'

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
