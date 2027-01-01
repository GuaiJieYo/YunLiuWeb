<template>
    <div v-if="list.length" class="announce" v-reveal>
        <div class="inner">
            <div class="bar" @click="expanded = !expanded" :class="{ open: expanded }">
                <span class="chip"><i class="iconfont icon-feedback"></i> 公告</span>
                <span class="date">{{ latest.date }}</span>
                <p class="txt">{{ latest.text }}</p>
                <span v-if="list.length > 1" class="more">
                    {{ expanded ? '收起' : `共 ${list.length} 条` }}
                    <i class="arr" :class="{ up: expanded }">▾</i>
                </span>
            </div>

            <!-- 历史公告展开 -->
            <transition name="Drop">
                <ul v-if="expanded && list.length > 1" class="history">
                    <li v-for="(a, i) in list" :key="i" v-show="i > 0">
                        <span class="date">{{ a.date }}</span>
                        <p>{{ a.text }}</p>
                    </li>
                </ul>
            </transition>
        </div>
    </div>
</template>

<script setup>
import { ref, computed } from 'vue'
// 公告数据: 用本地管理工具(npm run admin)"公告"页签维护, 首条即最新
import listJson from '../data/announcements.json'

const list = listJson
const latest = computed(() => list[0] || {})
const expanded = ref(false)
</script>

<style lang="less" scoped>
.announce {
    max-width: 1200px;
    margin: 0 auto;
    padding: 26px 24px 0;

    .inner {
        max-width: 1000px;
        margin: 0 auto;
    }

    // 公告横条: 琥珀左标 + 毛玻璃
    .bar {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 14px 20px;
        border: 1px solid var(--c-line);
        border-left: 3px solid var(--c-accent);
        border-radius: var(--r-md);
        background: var(--c-surface);
        cursor: pointer;
        overflow: hidden;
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
            gap: 6px;
            padding: 4px 14px;
            border-radius: 999px;
            background: var(--c-accent);
            color: var(--c-on-accent);
            font-size: .82rem;
            font-weight: 700;
            transition: transform .35s var(--ease-island);

            i { font-size: 1rem; }
        }

        .date {
            flex-shrink: 0;
            font-size: .85rem;
            font-weight: 700;
            color: var(--c-text-3);
            font-variant-numeric: tabular-nums;
        }

        .txt {
            flex: 1;
            min-width: 0;
            font-size: .95rem;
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
            font-size: .82rem;
            font-weight: 600;
            color: var(--c-accent);

            .arr {
                font-style: normal;
                transition: transform .3s var(--ease-island);

                &.up { transform: rotate(180deg); }
            }
        }

        @media (max-width: 640px) {
            flex-wrap: wrap;
            gap: 8px 12px;
            padding: 12px 16px;

            .txt { flex: 1 1 100%; white-space: normal; }
        }
    }

    // 历史公告列表
    .history {
        margin-top: 10px;
        border: 1px solid var(--c-line);
        border-radius: var(--r-md);
        background: var(--c-bg-soft);
        overflow: hidden;

        li {
            display: flex;
            align-items: baseline;
            gap: 14px;
            padding: 12px 20px;

            &+li { border-top: 1px solid var(--c-line); }

            .date {
                flex-shrink: 0;
                font-size: .82rem;
                font-weight: 700;
                color: var(--c-text-3);
                font-variant-numeric: tabular-nums;
            }

            p { font-size: .9rem; color: var(--c-text-2); }
        }
    }
}
</style>
