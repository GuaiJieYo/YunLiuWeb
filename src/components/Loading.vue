<template>
    <transition name="Fade">
        <div v-if="IsLoaded" class="LoadingBox">
            <img class="logo" src="/imgs/logo.png" alt="YunLiuCraft" draggable="false">
            <div class="Text">
                <h2>网页加载中</h2>
                <p>加载图片等资源需要较长时间, 请耐心等待</p>
            </div>
        </div>
    </transition>
</template>

<script setup>
import { ref, onMounted } from 'vue'

let IsLoaded = ref(true)

function hiddenLoadingBox() {
    IsLoaded.value = false
}

onMounted(() => {
    window.onload = hiddenLoadingBox
})
</script>

<style lang="less" scoped>
.LoadingBox {
    z-index: 9999;
    width: 100vw;
    height: 100vh;
    position: fixed;
    top: 0;
    left: 0;
    background: var(--c-bg);

    .logo {
        position: relative;
        top: 40%;
        margin: 0 auto;
        display: block;
        width: 96px;
        height: 86px;
        object-fit: contain;
        animation: Float 2.4s ease-in-out infinite;
        transition: filter .45s var(--ease);
    }

    // 亮色白底: 香蕉云加暖投影, 与主题一起过渡
    html.light & {
        .logo {
            filter: drop-shadow(0 2px 8px rgba(120, 90, 40, .22));
        }
    }

    .Text {
        position: relative;
        top: 46%;
        left: 50%;
        transform: translateX(-50%);
        text-align: center;

        h2 {
            font-weight: 600;
            font-size: 1.4rem;
            margin-bottom: 6px;
            color: var(--c-text);
        }

        p {
            font-size: .92rem;
            color: var(--c-text-3);
        }
    }
}

// 香蕉云悬浮(带轻微摇摆)
@keyframes Float {

    0%, 100% {
        transform: translateY(0) rotate(-3deg);
    }

    50% {
        transform: translateY(-14px) rotate(3deg);
    }
}
</style>
