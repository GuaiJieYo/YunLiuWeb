<template>
    <section id="join" class="join">
        <div class="box glass" v-reveal>
            <!-- 实景背景(管理台"设置"页签可替换) -->
            <div class="bg" aria-hidden="true">
                <img :src="JoinBg" alt="">
                <div class="shade"></div>
            </div>
            <PixelCloud class="d1" :pattern="cloudA" :size="12" :opacity=".14" />
            <PixelCloud class="d2" :pattern="cloudB" :size="10" :opacity=".09" />
            <h2>{{ Join.title }}</h2>
            <p>{{ Join.text }}</p>
            <small>
                在游玩之前, 您需要先阅读我们的
                <router-link to="/rule?doc=group">群聊规则</router-link> 与
                <router-link to="/rule?doc=game">玩家条约</router-link>
            </small>
            <div class="actions">
                <router-link class="btn-primary big" to="/community">
                    <i class="iconfont icon-love"></i> 加入我们
                </router-link>
                <a class="btn-secondary big" :href="QQ.link" target="_blank" rel="noopener">
                    <i class="iconfont icon-qq"></i> QQ 群 {{ QQ.num }}
                </a>
            </div>
        </div>
    </section>
</template>

<script setup>
import PixelCloud from './PixelCloud.vue'
import { SERVER, BACKGROUNDS } from '../config'
// 文案数据: 用本地管理工具(npm run admin)"首页"页签维护
import { join } from '../data/home.json'

const Join = join
const JoinBg = BACKGROUNDS.join || '/imgs/banner/banner5.jpg'
const QQ = { num: SERVER.qqGroup, link: SERVER.qqGroupLink }

const cloudA = [
    [0, 1, 1, 0],
    [1, 1, 1, 1]
]
const cloudB = [
    [0, 1, 1, 1, 0],
    [1, 1, 1, 1, 1]
]
</script>

<style lang="less" scoped>
.join {
    padding: 40px 24px 120px;

    // 移动端: 卡片收薄, 装饰云收进边角不挤文字
    @media (max-width: 640px) {
        padding: 24px 16px 80px;

        .box {
            padding: 52px 20px;
            border-radius: var(--r-md);

            .d1 { top: 14px; right: 18px; }
            .d2 { bottom: 16px; left: 16px; }

            p { font-size: .98rem; }
        }
    }

    .box {
        position: relative;
        max-width: 860px;
        margin: 0 auto;
        padding: 76px 32px;
        text-align: center;
        border: 1px solid var(--c-line);
        border-radius: var(--r-lg);
        overflow: hidden;

        // 实景背景 · 低调垫底
        .bg {
            position: absolute;
            inset: 0;
            z-index: 0;
            pointer-events: none;

            img {
                width: 100%;
                height: 100%;
                object-fit: cover;
                opacity: .26;
            }

            // 底部渐隐, 融入卡片
            .shade {
                position: absolute;
                inset: 0;
                background: radial-gradient(ellipse at 50% 45%, transparent 30%, rgba(0, 0, 0, .38) 100%);
            }
        }

        .d1 {
            position: absolute;
            top: 26px;
            right: 36px;
        }

        .d2 {
            position: absolute;
            bottom: 30px;
            left: 32px;
        }

        h2 {
            font-size: clamp(1.9rem, 4vw, 2.6rem);
            font-weight: 700;
            letter-spacing: -.02em;
            position: relative;
        }

        p {
            margin-top: 14px;
            font-size: 1.06rem;
            color: var(--c-text-2);
            position: relative;
        }

        small {
            display: block;
            margin-top: 10px;
            font-size: .9rem;
            color: var(--c-text-3);
            position: relative;

            a {
                color: var(--c-accent);
                transition: color .2s;

                &:hover {
                    color: var(--c-accent-deep);
                    text-decoration: underline;
                }
            }
        }

        .actions {
            margin-top: 30px;
            position: relative;
            display: flex;
            gap: 12px;
            justify-content: center;
            flex-wrap: wrap;

            .big {
                padding: 14px 36px;
                font-size: 1.05rem;
            }
        }
    }
}
</style>
