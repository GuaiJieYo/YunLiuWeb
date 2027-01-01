<template>
    <header :class="{ scrolled: headerBg, island: isIsland }">
        <div class="bar">
            <router-link to="/" class="logo" aria-label="YunLiuCraft 首页">
                <!-- 暗色主题: 白字版 / 亮色主题: 黑字版 -->
                <img class="on-dark" src="/imgs/logo-word-on-dark.png" alt="YunLiuCraft" draggable="false">
                <img class="on-light" src="/imgs/logo-word-on-light.png" alt="YunLiuCraft" draggable="false">
            </router-link>

            <div class="right-area">
                <nav class="desktop">
                    <!-- 主页单按钮 + 探索页面平铺(短词) -->
                    <router-link to="/">主页</router-link>
                    <template v-for="p in pages" :key="p.path">
                        <a v-if="p.ext" :href="p.url" target="_blank" rel="noopener">{{ p.label }}
                            <i class="ext">↗</i></a>
                        <router-link v-else :to="p.path">{{ p.label }}</router-link>
                    </template>
                </nav>

                <!-- 明暗主题切换 -->
                <button class="theme-btn" @click="toggleTheme"
                    :title="theme === 'dark' ? '切换到亮色模式' : '切换到暗色模式'" aria-label="切换主题">
                    <!-- 暗色时显示太阳(点击切亮) -->
                    <svg v-if="theme === 'dark'" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="4.2" stroke="currentColor" stroke-width="1.8" />
                        <path
                            d="M12 2.5v2.4M12 19.1v2.4M2.5 12h2.4M19.1 12h2.4M4.9 4.9l1.7 1.7M17.4 17.4l1.7 1.7M19.1 4.9l-1.7 1.7M6.6 17.4l-1.7 1.7"
                            stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
                    </svg>
                    <!-- 亮色时显示月亮(点击切暗) -->
                    <svg v-else viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20.6 13.4A8.4 8.4 0 1 1 10.6 3.4a6.8 6.8 0 0 0 10 10z" stroke="currentColor"
                            stroke-width="1.8" stroke-linejoin="round" />
                    </svg>
                </button>

                <router-link class="cta desktop-only" to="/community">
                    <i class="iconfont icon-love"></i> 加入我们
                </router-link>

                <i ref="btn" @click="toggleMenu" class="iconfont btn" :class="menuOpen ? 'icon-x' : 'icon-list'"></i>
            </div>
        </div>

        <!-- 移动端下拉面板(亚克力) -->
        <transition name="Drop">
            <div v-if="menuOpen" class="panel">
                <router-link to="/" :style="`--i: 0`">主页</router-link>
                <span class="divider"></span>
                <div class="grid">
                    <template v-for="(p, index) in pages" :key="p.path">
                        <a v-if="p.ext" :href="p.url" target="_blank" rel="noopener" :style="`--i: ${index + 1}`">
                            {{ p.label }} <i class="ext">↗</i></a>
                        <router-link v-else :to="p.path" :style="`--i: ${index + 1}`">{{ p.label }}
                        </router-link>
                    </template>
                </div>
                <router-link class="cta" :style="`--i: ${pages.length + 1}`" to="/community">
                    <i class="iconfont icon-love"></i> 加入我们
                </router-link>
            </div>
        </transition>
    </header>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import { theme, toggleTheme } from '../composables/useTheme'
import { SERVER } from '../config'

// useRoute 必须在 setup 顶层同步调用(放进 watch getter 会报错中断渲染)
const route = useRoute()

const headerBg = ref('')
const isIsland = ref(false)
const menuOpen = ref(false)
let btn = ref()

// 导航页面: 主页单按钮, 探索区平铺短词
// 「资讯」= 资讯动态 + 服务器编年史; 「历史」= 玩家创造的文明史(两个独立页面)
// 排序: 站内信息页在前, 规则服务居中, 外部工具(带↗)殿后; "社区"由 CTA"加入我们"直达, 不重复占位
const pages = [
    { label: '资讯', path: '/news' },
    { label: '历史', path: '/history' },
    { label: '相册', path: '/album' },
    { label: '条约', path: '/rule' },
    { label: '反馈', path: '/feedback' },
    { label: '地图', ext: true, url: SERVER.mapUrl, path: 'ext-map' },
    { label: 'WIKI', ext: true, url: SERVER.wikiUrl, path: 'ext-wiki' }
]

function toggleMenu() {
    menuOpen.value = !menuOpen.value
}

// 路由切换时自动收起移动端菜单
watch(() => route.fullPath, () => {
    if (menuOpen.value) menuOpen.value = false
})

function handleScroll() {
    const y = window.pageYOffset || document.body.scrollTop
    headerBg.value = y > 8 ? 'scrolled' : ''
    // 滞回阈值: 44px 才进岛 / 退回 24px 以下才还原, 避免边界来回抖动
    // 移动端(≤860px)不启用灵动岛, 保持普通顶栏
    const mobile = window.matchMedia('(max-width: 860px)').matches
    if (!isIsland.value && y > 44 && !mobile) isIsland.value = true
    else if (isIsland.value && y < 24) isIsland.value = false
}

onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
})

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
})
</script>

<style lang="less" scoped>
header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 64px;
    z-index: 99;
    background: var(--glass-header);
    // 四边统一 1px 透明框: 顶态只有下边显色, 岛态四边显色, 宽度不变零跳动
    border: 1px solid transparent;
    border-radius: 0;
    // 灵动岛 morph: 专用曲线前快后缓, 阴影延迟 60ms 落地, 层次更自然
    transition:
        top .45s var(--ease-island),
        left .45s var(--ease-island),
        width .45s var(--ease-island),
        height .45s var(--ease-island),
        transform .45s var(--ease-island),
        border-radius .45s var(--ease-island),
        box-shadow .4s var(--ease-island) .06s,
        background .25s,
        border-color .25s;

    // 亚克力: 导航栏模糊(不支持时自动降级为更实的底色)
    @supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
        backdrop-filter: var(--blur-nav);
        -webkit-backdrop-filter: var(--blur-nav);
    }

    @supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
        background: var(--c-bg);
    }

    &.scrolled {
        background: var(--glass-header-scrolled);
        border-bottom-color: var(--c-line);
    }

    // 灵动岛: 悬浮胶囊
    &.island {
        top: 10px;
        left: 50%;
        transform: translateX(-50%);
        width: min(940px, calc(100% - 20px));
        height: 56px;
        border-radius: 999px;
        border-color: var(--c-line);
        background: var(--glass-strong);
        box-shadow: var(--shadow-lg);
        will-change: transform, width;

        // 面板紧贴胶囊下沿(相对 header 内部坐标: 岛高 56)
        .panel { top: 56px; }
    }

    // 移动端: 不启用灵动岛形态, 恒为普通顶栏(面板直接挂在顶栏下)
    @media (max-width: 860px) {
        &.island {
            top: 0;
            left: 0;
            width: 100%;
            height: 64px;
            transform: none;
            border-radius: 0;
            border-color: transparent;
            box-shadow: none;
            will-change: auto;

            .panel { top: 64px; }
        }
    }

    .bar {
        height: 100%;
        max-width: 1200px;
        margin: 0 auto;
        padding: 0 24px;
        display: flex;
        align-items: center;
        justify-content: space-between;
    }

    .logo {
        display: grid;
        place-items: center;

        img {
            grid-area: 1 / 1;
            height: 38px;
            width: auto;
            object-fit: contain;
            user-select: none;
            transition: transform .35s var(--ease), opacity .45s var(--ease);

            &.on-dark { opacity: 1; }
            &.on-light { opacity: 0; pointer-events: none; }
        }

        &:hover img { transform: rotate(-3deg) scale(1.05); }
    }

    // 亮色主题: 双图交叉溶解过渡(而非硬切)
    html.light & {
        .logo img {
            &.on-dark { opacity: 0; }
            &.on-light { opacity: 1; }
        }
    }

    .right-area {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .desktop {
        display: flex;
        align-items: center;
        gap: 6px;

        @media (max-width: 860px) { display: none; }

        a {
            position: relative;
            padding: 8px 12px;
            font-size: .95rem;
            font-weight: 500;
            color: var(--c-text-2);
            border-radius: var(--r-sm);
            transition: color .2s, background .2s, transform .3s var(--ease-island);
            cursor: pointer;

            // hover 时底部胶囊从中间长出, 像一颗琥珀种子发芽
            &::after {
                content: '';
                position: absolute;
                left: 50%;
                bottom: 3px;
                width: 0;
                height: 3px;
                border-radius: 999px;
                background: var(--c-accent);
                transform: translateX(-50%);
                transition: width .3s var(--ease-island);
            }

            &:hover {
                color: var(--c-text);
                background: var(--hover-tint);
                transform: translateY(-1px);

                &::after { width: 55%; }
            }
        }

        .divider {
            width: 1px;
            height: 16px;
            background: var(--c-line-strong);
            margin: 0 8px;
        }

        // 平铺按钮上的外链标记
        .ext {
            font-style: normal;
            font-size: .74em;
            margin-left: 2px;
            opacity: .5;
        }
    }

    .theme-btn {
        width: 38px;
        height: 38px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: none;
        border-radius: 50%;
        background: transparent;
        color: var(--c-text-2);
        cursor: pointer;
        transition: color .2s, background .2s, transform .3s var(--ease);

        svg { width: 20px; height: 20px; }

        &:hover {
            color: var(--c-accent);
            background: var(--hover-tint);
            transform: rotate(24deg);
        }

        &:active { transform: scale(.9); }
    }

    .cta {
        padding: 8px 16px;
        background: var(--c-accent);
        color: var(--c-on-accent);
        font-weight: 700;
        font-size: .92rem;
        border-radius: var(--r-sm);
        transition: transform .2s var(--ease), box-shadow .2s, background .2s;

        i { margin-right: 2px; }

        &:hover {
            background: var(--c-accent-strong);
            transform: translateY(-1px);
            box-shadow: var(--btn-shadow);
        }
    }

    .desktop-only {
        @media (max-width: 860px) { display: none; }
    }

    .btn {
        display: none;
        color: var(--c-text);
        font-size: 1.5rem;
        cursor: pointer;
        padding: 6px;

        @media (max-width: 860px) { display: block; }
    }

    .panel {
        position: absolute;
        top: 64px;
        right: 12px;
        left: 12px;
        padding: 10px;
        background: var(--glass-strong);
        border: 1px solid var(--c-line);
        border-radius: var(--r-md);
        box-shadow: var(--shadow-lg);
        display: flex;
        flex-direction: column;

        @supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
            backdrop-filter: var(--blur);
            -webkit-backdrop-filter: var(--blur);
        }

        a {
            padding: 12px 14px;
            font-size: .98rem;
            font-weight: 500;
            color: var(--c-text-2);
            border-radius: var(--r-sm);
            opacity: 0;
            transform: translateY(-6px);
            animation: ItemIn .3s var(--ease) forwards;
            animation-delay: calc(.045s * var(--i));
            cursor: pointer;

            .ext {
                font-style: normal;
                font-size: .78em;
                margin-left: 4px;
                opacity: .55;
            }

            &:hover { background: var(--hover-tint); }
        }

        // 站内页面两列排布
        .grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2px;

            a {
                font-size: .92rem;
                padding: 10px 14px;
            }
        }

        .divider {
            height: 1px;
            background: var(--c-line);
            margin: 6px 8px;
        }

        .cta {
            margin-top: 6px;
            text-align: center;
        }
    }
}

@keyframes ItemIn {
    to {
        opacity: 1;
        transform: none;
    }
}

// 下拉面板过渡
.Drop-enter-active,
.Drop-leave-active { transition: opacity .2s var(--ease), transform .2s var(--ease); }

.Drop-enter-from,
.Drop-leave-to {
    opacity: 0;
    transform: translateY(-8px);
}
</style>
