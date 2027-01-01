<template>
    <div class="server-status" :class="{ online: isOnline && !loading, pending: loading, off: !loading && !isOnline }"
        role="status" :aria-label="'服务器实时状态: ' + statusText">
        <span class="dot" aria-hidden="true"></span>
        <span class="txt">{{ statusText }}</span>
        <span v-if="!loading && isOnline && versionText" class="ver">{{ versionText }}</span>
        <span class="refresh" title="点击刷新" @click="fetchStatus">⟳</span>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { SERVER } from '../config'

const loading = ref(true)
const isOnline = ref(false)
const online = ref(null) // 当前在线人数(不展示上限)
const versionText = ref('')
let timer = null

const statusText = computed(() => {
    if (loading.value) return '正在查询服务器状态…'
    if (isOnline.value && online.value !== null) {
        return `正在运行 · 在线 ${online.value} 人`
    }
    return '服务器暂未开放'
})

async function fetchStatus() {
    loading.value = true
    try {
        const res = await fetch(`https://api.mcstatus.io/v2/status/java/${SERVER.address}`, {
            signal: AbortSignal.timeout(8000)
        })
        const data = await res.json()
        isOnline.value = !!data.online
        if (data.players) online.value = data.players.online ?? 0
        versionText.value = data.version?.name_clean || ''
    } catch (e) {
        // 查询失败: 显示未开放(可能是本机断网或 API 不可达)
        isOnline.value = false
        online.value = null
        versionText.value = ''
    } finally {
        loading.value = false
    }
}

onMounted(() => {
    fetchStatus()
    // 每 5 分钟自动刷新
    timer = setInterval(fetchStatus, 5 * 60 * 1000)
})

onUnmounted(() => clearInterval(timer))
</script>

<style lang="less" scoped>
.server-status {
    display: inline-flex;
    align-items: center;
    gap: 9px;
    padding: 9px 18px;
    border: 1px solid var(--c-line);
    border-radius: 999px;
    background: var(--glass-card);
    font-size: .9rem;
    color: var(--c-text-2);
    backdrop-filter: var(--blur);
    -webkit-backdrop-filter: var(--blur);
    transition: border-color .25s, transform .3s var(--ease-island), box-shadow .3s;

    &:hover {
        border-color: var(--c-line-strong);
        transform: translateY(-2px);
        box-shadow: var(--shadow-sm);

        .dot { transform: scale(1.3); }
    }

    .dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        background: var(--c-text-3);
        flex-shrink: 0;
        transition: transform .3s var(--ease-island);
    }

    .ver {
        padding: 2px 9px;
        border-radius: 999px;
        background: var(--hover-tint);
        font-size: .8rem;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
        color: var(--c-text-2);
    }

    .refresh {
        cursor: pointer;
        color: var(--c-text-3);
        font-size: 1rem;
        transition: color .2s, transform .4s var(--ease);

        &:hover {
            color: var(--c-accent);
            transform: rotate(180deg);
        }
    }

    &.online {
        .dot {
            background: #4ade80;
            box-shadow: 0 0 0 0 rgba(74, 222, 128, .5);
            animation: Pulse 2s ease-out infinite;
        }
    }

    &.off .dot { background: #9ca3af; }

    &.pending .dot {
        background: var(--c-text-3);
        animation: Blink 1.2s ease-in-out infinite alternate;
    }
}

@keyframes Pulse {
    0% { box-shadow: 0 0 0 0 rgba(74, 222, 128, .45); }
    100% { box-shadow: 0 0 0 9px rgba(74, 222, 128, 0); }
}

@keyframes Blink {
    from { opacity: .3; }
    to { opacity: 1; }
}
</style>
