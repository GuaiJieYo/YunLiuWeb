<template>
    <div class="page-community">
        <PageHead eyebrow="Community" title="加入社区" sub="QQ 群、KOOK、B 站、资讯投稿 —— 云琉玩家的每一个聚集地"
            :img="BG.community" />

        <div class="body">
            <div class="grid">
                <!-- 主卡: 第一个 QQ 群(带二维码) -->
                <div class="card primary glass" v-reveal>
                    <template v-if="main">
                        <i v-if="!main.icon" class="iconfont icon-qq big"></i>
                        <img v-else class="big img-icon" :src="main.icon" alt="">
                        <h2>{{ main.name }}</h2>
                        <p class="num">{{ main.num }}</p>
                        <p class="desc">{{ main.desc }}</p>
                        <a class="btn-primary" :href="main.link" target="_blank">一键加群</a>
                        <img v-if="main.qr" class="qr" v-lazy="main.qr" alt="QQ 群二维码">
                    </template>
                </div>

                <div class="stack">
                    <!-- 其余社区入口: 其他 QQ 群 / KOOK / B 站等, 管理台可自由添加 -->
                    <div class="card" v-for="(c, i) in rest" :key="c.id || i" v-reveal="{ delay: 60 + i * 60 }">
                        <i v-if="!c.icon" class="iconfont big" :class="iconOf(c)"></i>
                        <img v-else class="big img-icon" :src="c.icon" alt="">
                        <div class="txt">
                            <h3>{{ c.name }}</h3>
                            <p>{{ c.desc }}</p>
                            <p v-if="c.type === 'qq' && c.num" class="sub-num">群号 {{ c.num }}</p>
                        </div>
                        <a v-if="c.link" class="btn-secondary" :href="c.link" target="_blank">{{ c.type === 'qq' ? '一键加群' : '前往' }}</a>
                        <span v-else-if="c.type === 'qq' && c.num" class="qq-chip">QQ {{ c.num }}</span>
                    </div>

                    <!-- 投稿 -->
                    <div class="card" v-reveal="{ delay: 60 + rest.length * 60 }">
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
import { computed } from 'vue'
import PageHead from '../components/PageHead.vue'
// 社区入口: 用本地管理工具(npm run admin)"设置"页签维护 —— QQ 群可加多个, KOOK 等平台随意扩充
// 图标: 未上传图标时按类型自动匹配内置图标; 上传的图片图标自适应显示
import { SERVER, BACKGROUNDS as BG } from '../config'

const list = computed(() => SERVER.communities || [])
const main = computed(() => list.value.find(c => c.type === 'qq') || list.value[0])
const rest = computed(() => list.value.filter(c => c !== main.value))

// 内置图标映射(未上传自定义图标时使用)
const ICONS = { qq: 'icon-qq', bilibili: 'icon-bilibili', kook: 'icon-world', github: 'icon-github' }
const iconOf = c => ICONS[c.type] || 'icon-world'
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

    // 自定义上传的图标: 自适应尺寸, 与内置图标视觉对齐
    .big.img-icon {
        width: auto;
        height: 2.6rem;
        max-width: 5.2rem;
        object-fit: contain;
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
        top: 24px;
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

// 右列卡片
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

        .sub-num {
            color: var(--c-accent);
            font-weight: 700;
            font-variant-numeric: tabular-nums;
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
