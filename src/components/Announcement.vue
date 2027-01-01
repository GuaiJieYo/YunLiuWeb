<template>
    <div v-if="item" class="announce" v-reveal>
        <!-- 历史公告 · 向上弹出, 不挤压轮播布局 -->
        <transition name="Drop">
            <ul v-if="mode === 'ann' && expanded && list.length > 1" class="history">
                <li v-for="(a, i) in list" :key="i" v-show="i > 0">
                    <span class="date">{{ a.date }}</span>
                    <p>{{ a.text }}</p>
                </li>
            </ul>
        </transition>

        <div class="bar" :class="{ open: expanded }" @click="onClick">
            <span class="chip">
                <i class="iconfont" :class="mode === 'ann' ? 'icon-feedback' : 'icon-list'"></i>
                {{ mode === 'ann' ? '公告' : '资讯' }}
            </span>
            <span class="date">{{ item.date }}</span>
            <p class="txt">{{ item.text }}</p>
            <span v-if="mode === 'news'" class="more">查看全部 <i class="arr">→</i></span>
            <span v-else-if="list.length > 1" class="more">
                {{ expanded ? '收起' : `共 ${list.length} 条` }}
                <i class="arr" :class="{ up: expanded }">▾</i>
            </span>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
// 数据均由本地管理工具(npm run admin)维护:
//   公告 → "公告"页签 (announcements.json, 首条即最新)
//   资讯 → "资讯"页签 (news.json, 倒序; soon 为未发布的预告项)
// 展示逻辑: 最新公告与最新已发布资讯, 谁的日期新就显示谁
import listJson from '../data/announcements.json'
import newsJson from '../data/news.json'

const router = useRouter()
const list = listJson
const expanded = ref(false)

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
    if (list.length > 1) expanded.value = !expanded.value
}
</script>

<style lang="less" scoped>
// 位于首页轮播(root-slide)的 flex column 中:
// margin-top: auto 把自己推到轮播图最底部, 内容溢出时也不会遮挡其他元素
.announce {
    position: relative;
    width: min(620px, 100%);
    margin: 24px auto 0;
    margin-top: auto;
    padding: 0 0 18px;
    z-index: 4;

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

        .txt {
            flex: 1;
            min-width: 0;
            font-size: .84rem;
            color: var(--c-text-2);
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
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

    // 历史公告: 从胶囊上方向下弹出
    .history {
        position: absolute;
        bottom: calc(100% + 8px);
        left: 0;
        width: 100%;
        margin: 0;
        padding: 0;
        list-style: none;
        border: 1px solid var(--c-line);
        border-radius: var(--r-md);
        background: var(--glass-card);
        backdrop-filter: var(--blur);
        -webkit-backdrop-filter: var(--blur);
        box-shadow: var(--shadow-md, 0 12px 32px rgba(0, 0, 0, .12));
        overflow: hidden;
        z-index: 5;

        li {
            display: flex;
            align-items: baseline;
            gap: 12px;
            padding: 10px 16px;

            &+li { border-top: 1px solid var(--c-line); }

            .date {
                flex-shrink: 0;
                font-size: .74rem;
                font-weight: 700;
                color: var(--c-text-3);
                font-variant-numeric: tabular-nums;
            }

            p { font-size: .8rem; color: var(--c-text-2); }
        }
    }
}
</style>
