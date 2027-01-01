<template>
    <div v-if="item" class="announce">
        <!-- 公告详情层: 点击胶囊向上弹出, 全文完整显示 -->
        <transition name="Drop">
            <div v-if="mode === 'ann' && open" class="detail">
                <div class="d-item" v-for="(a, i) in list" :key="i" :class="{ hot: i === 0 }">
                    <span class="date">{{ a.date }}</span>
                    <p>{{ a.text }}</p>
                </div>
            </div>
        </transition>

        <div class="bar" :class="{ open }" @click="onClick">
            <span class="chip">
                <i class="iconfont" :class="mode === 'ann' ? 'icon-feedback' : 'icon-list'"></i>
                {{ mode === 'ann' ? '公告' : '资讯' }}
            </span>
            <span class="date">{{ item.date }}</span>
            <!-- 放不下的文字自动横向滚动(跑马灯), 悬停暂停 -->
            <div class="txt" ref="txtEl">
                <span class="scroll" ref="scrollEl" :class="{ run: marquee }"
                    :style="marquee ? { animationDuration: dur } : null">{{ item.text }}</span>
            </div>
            <span v-if="mode === 'news'" class="more">查看全部 <i class="arr">→</i></span>
            <span v-else class="more">
                {{ list.length > 1 ? `共 ${list.length} 条` : '详情' }}
                <i class="arr" :class="{ up: open }">▾</i>
            </span>
        </div>
    </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
// 数据均由本地管理工具(npm run admin)维护:
//   公告 → "公告"页签 (announcements.json, 首条即最新)
//   资讯 → "资讯"页签 (news.json, 倒序; soon 为未发布的预告项)
// 展示逻辑: 最新公告与最新已发布资讯, 谁的日期新就显示谁
import listJson from '../data/announcements.json'
import newsJson from '../data/news.json'

const router = useRouter()
const list = listJson
const open = ref(false)

// "2027.01.01" / "2026 · 08 · 06" → 20270101 / 20260806, 纯数字直接比大小
const stamp = s => parseInt(String(s ?? '').replace(/\D/g, ''), 10) || 0

// 最新已发布资讯(跳过"未来"的 soon 预告项)
const latestNews = computed(() => newsJson.find(n => !n.soon && stamp(n.date) > 0))

const mode = computed(() => {
    const a = list.length ? stamp(list[0].date) : 0
    const n = latestNews.value ? stamp(latestNews.value.date) : 0
    return n > a ? 'news' : 'ann'
})

const item = computed(() => {
    if (mode.value === 'news') return { date: latestNews.value.date, text: latestNews.value.title }
    return list[0]
})

function onClick() {
    if (mode.value === 'news') {
        router.push('/news')
        return
    }
    open.value = !open.value
}

/* ---------- 跑马灯: 文字放不下时自动横向滚动 ---------- */
const txtEl = ref(null)
const scrollEl = ref(null)
const marquee = ref(false)
const dur = ref('14s')

function measure() {
    nextTick(() => {
        if (!txtEl.value || !scrollEl.value) return
        const over = scrollEl.value.scrollWidth > txtEl.value.clientWidth + 4
        marquee.value = over
        if (over) {
            // 越长的文本滚得越慢, 保证可读性
            const len = String(item.value?.text || '').length
            dur.value = Math.round(Math.max(8, Math.min(32, len * 0.22))) + 's'
        }
    })
}

watch(() => item.value?.text, () => { open.value = false; measure() })
onMounted(() => { measure(); window.addEventListener('resize', measure) })
onBeforeUnmount(() => window.removeEventListener('resize', measure))
</script>

<style lang="less" scoped>
// 绝对定位贴在轮播图最底部居中: 不占文档流, 不会顶走轮播中间的元素
// 注: 不用 v-reveal —— 它要求元素 12% 面积进入"视口-40px"区域, 贴底的公告永远够不着, 会永久隐身;
//     这里用自带入场动画替代(加载后延迟播放, 无需滚动监听)
.announce {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 16px;
    // width+max-width 拆写: Less 会把 min() 当编译期函数固化, calc 兜底会失效
    width: 620px;
    max-width: calc(100% - 32px);
    margin: 0 auto;
    z-index: 4;
    animation: annIn .7s var(--ease) .4s backwards;

    // 半透明毛玻璃胶囊
    .bar {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 9px 16px;
        border: 1px solid var(--c-line);
        border-radius: 999px;
        background: var(--glass-card);
        cursor: pointer;
        backdrop-filter: var(--blur);
        -webkit-backdrop-filter: var(--blur);
        transition: border-color .25s, box-shadow .3s, transform .35s var(--ease-island);

        &:hover {
            border-color: var(--c-line-strong);
            box-shadow: var(--shadow-sm);
            transform: translateY(-2px);

            .chip { transform: scale(1.05) rotate(-2deg); }

            // 悬停时暂停滚动, 方便阅读
            .scroll.run { animation-play-state: paused; }
        }

        .chip {
            flex-shrink: 0;
            display: inline-flex;
            align-items: center;
            gap: 5px;
            padding: 3px 11px;
            border-radius: 999px;
            background: var(--c-accent);
            color: var(--c-on-accent);
            font-size: .72rem;
            font-weight: 700;
            transition: transform .35s var(--ease-island);

            i { font-size: .9rem; }
        }

        .date {
            flex-shrink: 0;
            font-size: .76rem;
            font-weight: 700;
            color: var(--c-text-3);
            font-variant-numeric: tabular-nums;
        }

        // 跑马灯区域: 两端渐隐, 溢出时文字匀速滚动; 文字放得下时居中展示
        .txt {
            flex: 1;
            min-width: 0;
            overflow: hidden;
            white-space: nowrap;
            text-align: center;
            font-size: .84rem;
            color: var(--c-text-2);
            -webkit-mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent);
            mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent);

            .scroll {
                display: inline-block;

                &.run {
                    padding-right: 56px;
                    animation: marquee linear infinite;
                }
            }
        }

        .more {
            flex-shrink: 0;
            display: inline-flex;
            align-items: center;
            gap: 4px;
            font-size: .72rem;
            font-weight: 600;
            color: var(--c-accent);

            .arr {
                font-style: normal;
                transition: transform .3s var(--ease-island);

                &.up { transform: rotate(180deg); }
            }
        }

        @media (max-width: 640px) {
            gap: 8px;
            padding: 8px 13px;

            .date { display: none; }

            .txt { font-size: .78rem; }
        }
    }

    // 公告详情层: 从胶囊上方向下弹出, 全文完整 + 历史列表
    .detail {
        position: absolute;
        bottom: calc(100% + 10px);
        left: 0;
        right: 0;
        max-height: 46vh;
        overflow-y: auto;
        border: 1px solid var(--c-line);
        border-radius: var(--r-md);
        background: var(--glass-card);
        backdrop-filter: var(--blur);
        -webkit-backdrop-filter: var(--blur);
        box-shadow: var(--shadow-md, 0 12px 32px rgba(0, 0, 0, .14));
        z-index: 5;

        .d-item {
            padding: 12px 18px;

            &+.d-item { border-top: 1px solid var(--c-line); }

            &.hot { background: var(--hover-tint); }

            .date {
                display: block;
                font-size: .74rem;
                font-weight: 700;
                color: var(--c-accent);
                font-variant-numeric: tabular-nums;
            }

            p {
                margin-top: 4px;
                font-size: .84rem;
                line-height: 1.7;
                color: var(--c-text-2);
                white-space: normal;
            }
        }
    }
}

@keyframes marquee {

    0%, 6% { transform: translateX(0); }

    94%, 100% { transform: translateX(-100%); }
}

// 公告条入场: 自下而上的轻浮现(不依赖滚动监听)
@keyframes annIn {
    from {
        opacity: 0;
        transform: translateY(14px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}
</style>
