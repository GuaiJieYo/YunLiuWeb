<template>
    <section id="longyuan" class="longyuan" v-reveal>
        <!-- 全屏通铺背景 · 桌面视差固定(管理台"设置"页签可替换) -->
        <div class="bg" :style="bgStyle" aria-hidden="true"></div>
        <div class="veil" aria-hidden="true"></div>

        <div class="inner">
            <div class="content" v-reveal="{ delay: 80 }">
                <span class="eyebrow">The City · 灾缘之城</span>
                <h2>龙渊城</h2>
                <p class="lead" v-html="leadHtml"></p>

                <ul class="facts">
                    <li v-for="f in Facts" :key="f.label">
                        <b>{{ f.value }}</b>
                        <span>{{ f.label }}</span>
                    </li>
                </ul>

                <a class="btn-secondary" :href="SERVER.wikiUrl" target="_blank" rel="noopener">
                    <i class="iconfont icon-index"></i> 去 WIKI 了解更多
                </a>
            </div>
        </div>
    </section>
</template>

<script setup>
import { SERVER, BACKGROUNDS } from '../config'
// 龙渊城数据: 用本地管理工具(npm run admin)"首页"页签维护, lead 支持 <b> 标签, 换行自动转 <br>
import { longyuan } from '../data/home.json'

const Longyuan = longyuan
// 背景图: 管理台"设置"页签的 backgrounds.longyuan, 动态绑定(默认保持原 CSS 兜底)
const bgStyle = { background: `url('${BACKGROUNDS.longyuan || '/imgs/longyuan.jpg'}') center 38% / cover no-repeat` }
// lead 多行文本: \n 转 <br>(编辑时直接回车即可换行)
const leadHtml = longyuan.lead.replace(/\n/g, '<br>')
// 数据化(原取自世界观与《龙渊城史》): 灾变年份 / 小蕉接管 / 地标之最
const Facts = longyuan.facts
</script>

<style lang="less" scoped>
// 全宽通铺: 突破 1200 容器, 左右直接顶满屏幕
.longyuan {
    position: relative;
    width: 100%;
    min-height: 640px;
    display: flex;
    align-items: center;
    overflow: hidden;
    border-bottom: 1px solid var(--c-line);

    // 背景图 · 桌面固定视差(背景图本体由 :style 注入, 管理台可替换)
    .bg {
        position: absolute;
        inset: 0;
        background-attachment: fixed;

        @media (max-width: 960px) {
            // 移动端 fixed 体验差, 降级为随滚动
            background-attachment: scroll;
        }
    }

    // 遮罩: 从左往右由深到浅, 保证左侧文字可读、右侧露出城市
    .veil {
        position: absolute;
        inset: 0;
        background: linear-gradient(90deg,
                rgba(10, 8, 5, .82) 0%,
                rgba(10, 8, 5, .55) 45%,
                rgba(10, 8, 5, .22) 100%);

        html.light & {
            background: linear-gradient(90deg,
                    rgba(250, 247, 241, .88) 0%,
                    rgba(250, 247, 241, .6) 45%,
                    rgba(250, 247, 241, .25) 100%);
        }
    }

    .inner {
        width: 100%;
        max-width: 1200px;
        margin: 0 auto;
        padding: 110px 24px;
        position: relative;
        z-index: 1;
    }

    .content {
        max-width: 560px;

        h2 {
            margin-top: 14px;
            font-size: clamp(2.4rem, 5.4vw, 3.6rem);
            font-weight: 800;
            letter-spacing: .06em;
            text-shadow: 0 4px 24px rgba(0, 0, 0, .18);
        }

        .lead {
            margin-top: 20px;
            font-size: 1.02rem;
            line-height: 2;
            color: var(--c-text-2);

            b { color: var(--c-accent); font-weight: 700; }
        }

        .facts {
            margin-top: 34px;
            display: grid;
            grid-template-columns: repeat(3, auto);
            gap: 12px 36px;
            justify-content: start;

            li {
                b {
                    display: block;
                    font-size: 1.25rem;
                    font-weight: 800;
                    color: var(--c-accent);
                    white-space: nowrap;
                }

                span {
                    display: block;
                    margin-top: 3px;
                    font-size: .8rem;
                    color: var(--c-text-3);
                    white-space: nowrap;
                }
            }
        }

        .btn-secondary {
            margin-top: 36px;
        }
    }

    @media (max-width: 720px) {
        min-height: 560px;

        .inner { padding: 72px 20px; }

        .content .facts {
            grid-template-columns: repeat(2, auto);
            gap: 18px 40px;
        }

        .content .btn-secondary { margin-top: 26px; }
    }
}
</style>
