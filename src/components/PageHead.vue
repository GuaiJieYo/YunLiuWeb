<template>
    <div class="page-head">
        <!-- 实景垫底 -->
        <div class="bg" :style="img ? { backgroundImage: 'url(' + img + ')' } : null" aria-hidden="true"></div>
        <div class="shade" aria-hidden="true"></div>

        <div class="inner">
            <span class="eyebrow">{{ eyebrow }}</span>
            <h1>{{ title }}</h1>
            <p v-if="sub">{{ sub }}</p>
        </div>
    </div>
</template>

<script setup>
defineProps({
    eyebrow: { type: String, default: '' },
    title: { type: String, required: true },
    sub: { type: String, default: '' },
    // 页头实景图(可选)
    img: { type: String, default: '' }
})
</script>

<style lang="less" scoped>
.page-head {
    position: relative;
    padding: 150px 24px 56px;
    background: var(--c-bg-soft);
    border-bottom: 1px solid var(--c-line);
    overflow: hidden;

    // 极淡实景垫底
    .bg {
        position: absolute;
        inset: 0;
        background-size: cover;
        background-position: center;
        opacity: .14;
        pointer-events: none;
    }

    // 底部渐隐融入页面底色
    .shade {
        position: absolute;
        inset: 0;
        background: linear-gradient(to bottom, transparent 30%, var(--c-bg-soft) 96%);
        pointer-events: none;
    }

    .inner {
        max-width: 1200px;
        margin: 0 auto;
        position: relative;
        z-index: 1;
    }

    h1 {
        margin-top: 12px;
        font-size: clamp(2rem, 4.6vw, 2.9rem);
        font-weight: 800;
        letter-spacing: .02em;
    }

    p {
        margin-top: 12px;
        max-width: 640px;
        font-size: 1rem;
        line-height: 1.8;
        color: var(--c-text-2);
    }

    // 移动端: 头部收薄, 留更多空间给正文
    @media (max-width: 640px) {
        padding: 110px 18px 38px;

        h1 { font-size: 1.75rem; }
        p { font-size: .92rem; margin-top: 10px; }
    }
}
</style>
