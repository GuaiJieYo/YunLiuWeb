<template>
    <transition name="Fade">
        <div ref="back2top" v-show="visible" title="回到顶部" @click="Back2Top" class="back2top">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 20V5M12 5L5.5 11.5M12 5L18.5 11.5" stroke="currentColor" stroke-width="2.2"
                    stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </div>
    </transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const back2top = ref(null)
const visible = ref(false)

function Back2Top() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
}

function ShowButton() {
    const ScrollTop = window.scrollY || document.body.scrollTop
    visible.value = ScrollTop > 240
}

onMounted(() => {
    window.addEventListener('scroll', ShowButton, { passive: true })
})

onUnmounted(() => {
    window.removeEventListener('scroll', ShowButton)
})
</script>

<style lang="less" scoped>
.back2top {
    position: fixed;
    bottom: 28px;
    right: 28px;
    z-index: 999;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    color: var(--c-text);
    background: var(--glass-strong);
    border: 1px solid var(--c-line-strong);
    box-shadow: var(--shadow-sm);
    cursor: pointer;
    transition: transform .2s var(--ease), border-color .2s;

    // 亚克力回弹
    @supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
        backdrop-filter: var(--blur);
        -webkit-backdrop-filter: var(--blur);
    }

    svg { width: 20px; height: 20px; }

    &:hover {
        transform: translateY(-3px);
        border-color: var(--c-accent);
        color: var(--c-accent);
    }

    &:active { transform: scale(.92); }

    // 移动端: 贴边留距, 避开灵动岛与底部手势条
    @media (max-width: 640px) {
        bottom: 18px;
        right: 16px;
        width: 42px;
        height: 42px;
    }
}
</style>
