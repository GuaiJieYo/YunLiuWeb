<template>
    <div class="notfound">
        <div class="inner">
            <p class="code">404</p>
            <h1>网页走丢了</h1>
            <p class="desc">你要找的页面不存在, 也许被苦力怕炸掉了</p>
            <router-link to="/" class="btn-primary">返回主页</router-link>
        </div>
    </div>
</template>

<script setup>

</script>

<style lang="less" scoped>
.notfound {
    position: absolute;
    width: 100%;
    min-height: 100vh;
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--c-bg);
    padding: 24px;
}

.inner {
    text-align: center;

    .code {
        font-size: clamp(5rem, 16vw, 9rem);
        font-weight: 800;
        letter-spacing: -.04em;
        line-height: 1;
        color: var(--c-text);
    }

    h1 {
        margin-top: 14px;
        font-size: 1.4rem;
        font-weight: 600;
        color: var(--c-text);
    }

    .desc {
        margin-top: 10px;
        font-size: .98rem;
        color: var(--c-text-3);
    }

    .btn-primary { margin-top: 30px; }
}
</style>
