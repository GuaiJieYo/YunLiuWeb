<template>
    <section id="mascot" class="mascot">
        <div class="wrap" v-reveal>
            <!-- 立绘预留位: 服务器娘登场后替换为立绘图 -->
            <div class="slot" aria-label="服务器娘立绘预留位">
                <PixelCloud class="c1" :pattern="cloudA" :size="14" :opacity=".14" />
                <PixelCloud class="c2" :pattern="cloudB" :size="10" :opacity=".09" />
                <div class="stars" aria-hidden="true"></div>
                <i class="iconfont icon-love"></i>
                <span class="slot-text">立绘预留位 · 绘制中</span>
            </div>

            <div class="intro">
                <span class="eyebrow">Mascot · 官方伙伴</span>
                <h2>服务器娘</h2>
                <p class="lead">
                    云琉世界正在筹备一位专属伙伴 —— 未来的她将站在这里,
                    迎接每一位踏入云琉的旅人, 陪你走遍龙渊的街巷、看遍四季的云。
                </p>
                <span class="wip">人设与立绘绘制中, 敬请留意她的登场</span>
            </div>
        </div>
    </section>
</template>

<script setup>
import PixelCloud from './PixelCloud.vue'

// 占位装饰用云
const cloudA = [
    [0, 1, 1, 0],
    [1, 1, 1, 1]
]
const cloudB = [
    [0, 1, 1, 1, 0, 0],
    [1, 1, 1, 1, 1, 1],
    [0, 1, 1, 1, 1, 0]
]
</script>

<style lang="less" scoped>
.mascot {
    max-width: 1200px;
    margin: 0 auto;
    padding: 104px 24px;

    .wrap {
        display: grid;
        grid-template-columns: 300px 1fr;
        gap: 48px;
        align-items: center;
        padding: 44px 48px;
        border: 1px solid var(--c-line);
        border-radius: var(--r-lg);
        background: var(--c-surface);

        @media (max-width: 860px) {
            grid-template-columns: 1fr;
            gap: 32px;
            padding: 32px 24px;
        }
    }

    // 立绘预留框: 虚线待填, 星空底
    .slot {
        position: relative;
        aspect-ratio: 3 / 4;
        max-height: 400px;
        border: 1px dashed var(--c-line-strong);
        border-radius: var(--r-md);
        background: var(--c-sky);
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 14px;
        overflow: hidden;

        .c1 {
            position: absolute;
            top: 10%;
            left: 8%;
            animation: MCloudDrift 26s ease-in-out infinite alternate;
        }

        .c2 {
            position: absolute;
            bottom: 12%;
            right: 8%;
            animation: MCloudDrift 32s ease-in-out infinite alternate-reverse;
        }

        .stars {
            position: absolute;
            inset: 0;
            pointer-events: none;

            &::after {
                content: '';
                position: absolute;
                top: 16%;
                left: 18%;
                width: 2px;
                height: 2px;
                border-radius: 50%;
                background: var(--c-star);
                box-shadow:
                    70px 34px 0 -0.5px var(--c-star),
                    150px 70px 0 0 var(--c-star),
                    40px 130px 0 -0.5px var(--c-star),
                    130px 180px 0 0 var(--c-star),
                    90px 240px 0 -0.5px var(--c-star);
                animation: MStar 3.2s ease-in-out infinite alternate;
            }
        }

        i {
            font-size: 2.1rem;
            color: var(--c-accent);
            opacity: .5;
            z-index: 1;
        }

        .slot-text {
            font-size: .85rem;
            font-weight: 600;
            letter-spacing: .08em;
            color: var(--c-text-3);
            z-index: 1;
        }
    }

    .intro {
        .eyebrow {
            font-size: .82rem;
            font-weight: 600;
            letter-spacing: .22em;
            text-transform: uppercase;
            color: var(--c-accent);
        }

        h2 {
            margin-top: 12px;
            font-size: clamp(1.9rem, 3.6vw, 2.4rem);
            font-weight: 800;
            letter-spacing: .04em;
        }

        .lead {
            margin-top: 16px;
            max-width: 560px;
            font-size: 1rem;
            line-height: 1.95;
            color: var(--c-text-2);
        }

        .wip {
            display: inline-block;
            margin-top: 22px;
            padding: 7px 16px;
            font-size: .85rem;
            font-weight: 600;
            color: var(--c-text-2);
            border: 1px dashed var(--c-line-strong);
            border-radius: 999px;
            background: var(--hover-tint);
        }
    }
}

@keyframes MCloudDrift {
    from { transform: translateX(-12px); }
    to { transform: translateX(12px); }
}

@keyframes MStar {
    from { opacity: .35; }
    to { opacity: 1; }
}
</style>
