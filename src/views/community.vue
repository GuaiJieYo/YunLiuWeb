<template>
    <div class="page-community">
        <PageHead eyebrow="Community" title="加入社区" sub="QQ 群、B 站、资讯投稿 —— 云琉玩家的每一个聚集地"
            img="/imgs/banner/banner4.jpg" />

        <div class="body">
            <div class="grid">
                <!-- QQ 群 · 主推 -->
                <div class="card primary glass" v-reveal>
                    <i class="iconfont icon-qq big"></i>
                    <h2>官方 QQ ①群</h2>
                    <p class="num">{{ SERVER.qqGroup }}</p>
                    <p class="desc">申请白名单、反映问题、日常唠嗑 —— 一切从这里开始。群公告有最新服务器地址。</p>
                    <a class="btn-primary" :href="SERVER.qqGroupLink" target="_blank">一键加群</a>
                    <img class="qr" v-lazy="'/imgs/qrcode/QQGroup.png'" alt="QQ 群二维码">
                </div>

                <div class="stack">
                    <!-- B 站 -->
                    <div class="card" v-reveal="{ delay: 60 }">
                        <i class="iconfont icon-bilibili big"></i>
                        <div class="txt">
                            <h3>哔哩哔哩</h3>
                            <p>宣传片、服务器实录与更新视频, 关注不错过每一次开播。</p>
                        </div>
                        <a class="btn-secondary" :href="SERVER.bilibili" target="_blank">去关注</a>
                    </div>

                    <!-- 投稿 -->
                    <div class="card" v-reveal="{ delay: 120 }">
                        <i class="iconfont icon-feedback big"></i>
                        <div class="txt">
                            <h3>资讯投稿</h3>
                            <p>你的建筑、趣事、大事件值得被记录 —— 投稿有机会登上官网资讯页。</p>
                        </div>
                        <span class="qq-chip">QQ {{ SERVER.recruitQQ }}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import PageHead from '../components/PageHead.vue'
import { SERVER } from '../config'
</script>

<style lang="less" scoped>
.body {
    max-width: 1200px;
    margin: 0 auto;
    padding: 64px 24px 96px;
}

.grid {
    display: grid;
    grid-template-columns: 1.1fr 1fr;
    gap: 20px;
    align-items: stretch;

    @media (max-width: 860px) {
        grid-template-columns: 1fr;
    }
}

.card {
    border: 1px solid var(--c-line);
    border-radius: var(--r-lg);
    background: var(--c-surface);
    padding: 30px;
    transition: border-color .25s, transform .35s var(--ease-island), box-shadow .3s;

    &:hover {
        border-color: var(--c-line-strong);
        transform: translateY(-5px) scale(1.012);
        box-shadow: var(--shadow-sm);
    }

    .big {
        font-size: 2.2rem;
        color: var(--c-accent);
        transition: transform .35s var(--ease-island);
    }

    &:hover .big { transform: scale(1.16) rotate(-6deg); }

    h2 {
        margin-top: 14px;
        font-size: 1.4rem;
        font-weight: 800;
    }

    h3 {
        font-size: 1.1rem;
        font-weight: 700;
    }

    p.desc {
        margin-top: 10px;
        font-size: .92rem;
        line-height: 1.8;
        color: var(--c-text-2);
    }
}

// QQ 主卡
.primary {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    overflow: hidden;

    .num {
        margin-top: 8px;
        font-size: 2rem;
        font-weight: 800;
        letter-spacing: .04em;
        color: var(--c-accent);
        font-variant-numeric: tabular-nums;
    }

    .btn-primary { margin-top: 20px; }

    .qr {
        position: absolute;
        right: 24px;
        bottom: 24px;
        width: 108px;
        border-radius: 10px;
        border: 1px solid var(--c-line);
        background: #fff;

        @media (max-width: 560px) {
            position: static;
            margin-top: 20px;
        }
    }
}

// 右列两卡
.stack {
    display: flex;
    flex-direction: column;
    gap: 14px;

    .card {
        flex: 1;
        display: flex;
        align-items: center;
        gap: 18px;
        border-radius: var(--r-md);
        padding: 22px 24px;

        .txt { flex: 1; }

        p {
            margin-top: 6px;
            font-size: .88rem;
            line-height: 1.7;
            color: var(--c-text-2);
        }

        .btn-secondary {
            padding: 9px 18px;
            font-size: .88rem;
            flex-shrink: 0;
        }

        .qq-chip {
            padding: 8px 16px;
            border-radius: 999px;
            background: var(--hover-tint);
            border: 1px dashed var(--c-accent);
            color: var(--c-accent);
            font-weight: 700;
            font-size: .9rem;
            white-space: nowrap;
            flex-shrink: 0;
        }
    }
}
</style>
