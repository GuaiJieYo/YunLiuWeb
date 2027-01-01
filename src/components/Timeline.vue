<template>
    <div class="timeline">
        <section v-for="(ch, index) in chapters" :key="ch.id" :id="ch.id" class="chapter"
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
                        <h4 :class="{ danger: e.danger }">
                            {{ e.title }}
                            <span v-if="e.creator" class="by">建造者 · {{ e.creator }}</span>
                        </h4>
                        <p>{{ e.text }}</p>
                    </div>
                </li>
            </ul>
        </section>
    </div>
</template>

<script setup>
// 章节时间轴: 编年史(资讯页)与文明史共用
defineProps({
    chapters: { type: Array, default: () => [] }
})
</script>

<style lang="less" scoped>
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

                    // 建造者署名(文明史专用)
                    .by {
                        margin-left: 10px;
                        padding: 2px 10px;
                        font-size: .74rem;
                        font-weight: 600;
                        color: var(--c-accent);
                        border: 1px dashed var(--c-accent);
                        border-radius: 999px;
                        opacity: .9;
                        vertical-align: 2px;
                    }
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

    // 未来章: 深空底 + 虚线边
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
</style>
