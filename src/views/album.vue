<template>
    <div class="page-album">
        <PageHead eyebrow="Server Album" title="服务器相册" sub="镜头里的云琉世界: 建筑、日落、和朋友们的每一次冒险" :img="BG.album" />

        <div class="body">
            <!-- 相册列表 -->
            <div v-if="!current" class="grid" v-reveal>
                <article v-for="(a, index) in Albums" :key="a.id" class="card"
                    v-reveal="{ delay: Math.min(index, 6) * 45 }" @click="openAlbum(a)">
                    <div class="cover">
                        <img v-if="a.cover" :src="a.cover" :alt="a.name" loading="lazy">
                        <div v-else class="no-cover"><i class="iconfont icon-photo"></i></div>
                        <span class="count">{{ a.photos.length }} 张</span>
                    </div>
                    <div class="meta">
                        <h3>{{ a.name }}</h3>
                        <p v-if="a.desc">{{ a.desc }}</p>
                    </div>
                </article>

                <!-- 空相册状态 -->
                <div v-if="!Albums.length" class="empty">
                    <i class="iconfont icon-photo"></i>
                    <p>相册还是空的</p>
                    <span>管理员正在整理照片, 敬请期待</span>
                </div>
            </div>

            <!-- 相册详情 -->
            <template v-else>
                <div class="detail-head" v-reveal>
                    <button class="back" @click="closeAlbum"><i class="iconfont icon-back"></i> 返回相册列表</button>
                    <div>
                        <h2>{{ current.name }}</h2>
                        <p v-if="current.desc">{{ current.desc }} · 共 {{ current.photos.length }} 张</p>
                    </div>
                </div>

                <div class="photo-grid">
                    <figure v-for="(p, index) in current.photos" :key="p.src" class="shot"
                        v-reveal="{ delay: Math.min(index, 8) * 40 }" @click="viewer = index">
                        <img :src="p.src" :alt="p.title || ''" loading="lazy">
                        <figcaption v-if="p.title || p.text">
                            <b>{{ p.title }}</b>
                            <span>{{ p.text }}</span>
                        </figcaption>
                    </figure>

                    <div v-if="!current.photos.length" class="empty">
                        <p>这个相册还没有照片</p>
                    </div>
                </div>
            </template>
        </div>

        <!-- 灯箱: 大图浏览 + 文案 -->
        <transition name="Lb">
            <div v-if="viewer !== null" class="lightbox" @click.self="viewer = null">
                <button class="lb-close" @click="viewer = null" aria-label="关闭">✕</button>
                <!-- 缩放操作按钮: 不依赖滚轮/双击手势也能缩放 -->
                <div class="lb-tools">
                    <button class="lb-tool" @click="zoomStep(1)" title="放大" aria-label="放大">＋</button>
                    <button class="lb-tool" @click="zoomStep(-1)" title="缩小" aria-label="缩小">－</button>
                    <button class="lb-tool" @click="resetZoom" title="还原 1:1" aria-label="还原">1:1</button>
                </div>
                <button v-if="cur.photos.length > 1" class="lb-nav prev" @click="step(-1)"
                    aria-label="上一张">‹</button>
                <figure class="lb-stage">
                    <!-- 缩放平移层: 滚轮/双指捏合缩放, 按住拖动平移, 双击放大还原 -->
                    <div class="lb-zoom" @wheel="wheelZoom" @pointerdown="onPtrDown" @pointermove="onPtrMove"
                        @pointerup="onPtrUp" @pointercancel="onPtrUp" @dblclick="onDbl" @click.stop
                        @touchstart="onTouchStart" @touchmove="onTouchMove" @touchend="onTouchEnd">
                        <img ref="imgEl" :src="cur.photos[viewer].src" :alt="cur.photos[viewer].title || ''"
                            :style="zoomStyle" @load="recalcBase" draggable="false">
                    </div>
                    <figcaption v-if="cur.photos[viewer].title || cur.photos[viewer].text">
                        <b>{{ cur.photos[viewer].title }}</b>
                        <span>{{ cur.photos[viewer].text }}</span>
                    </figcaption>
                    <span class="lb-num">{{ viewer + 1 }} / {{ cur.photos.length }} · 按钮或滚轮缩放 · 拖动平移 ·
                        双击放大</span>
                </figure>
                <button v-if="cur.photos.length > 1" class="lb-nav next" @click="step(1)"
                    aria-label="下一张">›</button>
            </div>
        </transition>
    </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onUnmounted } from 'vue'
import PageHead from '../components/PageHead.vue'
import { BACKGROUNDS as BG } from '../config'
// 相册数据: 用本地管理工具(npm run admin)维护, 保存后 Vite 会自动热更新
import Albums from '../data/albums.json'

// 当前打开的相册(单页内列表 ↔ 详情切换, hash 同步方便刷新直达)
const current = ref(null)
const viewer = ref(null) // 灯箱正在看的照片下标, null = 关闭

const cur = computed(() => current.value || { photos: [] })

function openAlbum(a) {
    current.value = a
    history.replaceState(null, '', '#a-' + a.id)
    window.scrollTo({ top: 0 })
}

function closeAlbum() {
    current.value = null
    viewer.value = null
    history.replaceState(null, '', location.pathname)
}

function step(d) {
    const n = cur.value.photos.length
    viewer.value = (viewer.value + d + n) % n
}

/* ---------- 灯箱缩放平移 ---------- */
// s 缩放倍数(1=适配窗口), x/y 平移量(相对中心, px)
// 关键: 显示尺寸 = 适配尺寸 × s, 浏览器按原始分辨率重采样 —— 放大是真实的放大, 不是拉伸缩小后的位图
const zoom = ref({ s: 1, x: 0, y: 0 })
const base = ref({ w: 0, h: 0 }) // scale=1 时的适配显示尺寸
const imgEl = ref(null)

const zoomStyle = computed(() => ({
    width: (base.value.w * zoom.value.s).toFixed(1) + 'px',
    height: (base.value.h * zoom.value.s).toFixed(1) + 'px',
    transform: `translate(${zoom.value.x}px, ${zoom.value.y}px)`
}))

function resetZoom() {
    zoom.value = { s: 1, x: 0, y: 0 }
}

// 图片加载/窗口变化时重算适配尺寸(小图不放大超过 1:1)
function recalcBase() {
    const el = imgEl.value
    if (!el || !el.naturalWidth) return
    const availW = Math.min(window.innerWidth - 140, 1060)
    const availH = window.innerHeight - 220
    const k = Math.min(availW / el.naturalWidth, availH / el.naturalHeight, 1)
    base.value = { w: el.naturalWidth * k, h: el.naturalHeight * k }
}

// 按钮步进缩放: 以图片中心为锚 ±1.3 倍
function zoomStep(d) {
    zoom.value = zoomAt(zoom.value.s * (d > 0 ? 1.3 : 1 / 1.3), 0, 0)
}

// 锚点缩放通用数学: 保持锚点(鼠标/双指中点)在屏幕上不动
function zoomAt(ns, mx, my, from = zoom.value) {
    ns = Math.min(8, Math.max(1, ns))
    if (ns === 1) return { s: 1, x: 0, y: 0 }
    return {
        s: ns,
        x: mx - (mx - from.x) * (ns / from.s),
        y: my - (my - from.y) * (ns / from.s)
    }
}

// 鼠标位置 → 相对图片容器中心的坐标
function anchor(e) {
    const r = e.currentTarget.getBoundingClientRect()
    return { mx: e.clientX - r.left - r.width / 2, my: e.clientY - r.top - r.height / 2 }
}

function wheelZoom(e) {
    e.preventDefault()
    const { mx, my } = anchor(e)
    const k = e.deltaY < 0 ? 1.15 : 1 / 1.15
    zoom.value = zoomAt(zoom.value.s * k, mx, my)
}

function onDbl(e) {
    const z = zoom.value
    if (z.s > 1) return resetZoom()
    const { mx, my } = anchor(e)
    zoom.value = zoomAt(2.5, mx, my)
}

// 按住拖动平移(pointer 事件统一鼠标/触屏单指)
let dragOn = false, lastP = null
function onPtrDown(e) {
    if (e.button !== 0) return
    dragOn = true
    lastP = { x: e.clientX, y: e.clientY }
    e.currentTarget.setPointerCapture(e.pointerId)
}
function onPtrMove(e) {
    if (!dragOn) return
    zoom.value = { s: zoom.value.s, x: zoom.value.x + e.clientX - lastP.x, y: zoom.value.y + e.clientY - lastP.y }
    lastP = { x: e.clientX, y: e.clientY }
}
function onPtrUp() { dragOn = false }

// 移动端双指捏合缩放(以两指中点为锚)
const tDist = e => Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY)
let pinch0 = null
function onTouchStart(e) {
    if (e.touches.length === 2) pinch0 = { d: tDist(e), z: { ...zoom.value } }
}
function onTouchMove(e) {
    if (!pinch0 || e.touches.length !== 2) return
    e.preventDefault()
    const r = e.currentTarget.getBoundingClientRect()
    const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2 - r.left - r.width / 2
    const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2 - r.top - r.height / 2
    zoom.value = zoomAt(pinch0.z.s * tDist(e) / pinch0.d, cx, cy, pinch0.z)
}
function onTouchEnd() { pinch0 = null }

// 加载时读 hash 直接进入相册(#a-相册id)
onMounted(() => {
    const m = /^#a-(.+)$/.exec(location.hash)
    if (m) {
        const hit = Albums.find(a => a.id === m[1])
        if (hit) current.value = hit
    }
})

// 灯箱打开时锁住页面滚动, Esc 关闭, ←→ 切换; 换图重置缩放
watch(viewer, v => { document.body.style.overflow = v !== null ? 'hidden' : ''; resetZoom() })
function onKey(e) {
    if (viewer.value === null) return
    if (e.key === 'Escape') viewer.value = null
    if (e.key === 'ArrowLeft') step(-1)
    if (e.key === 'ArrowRight') step(1)
}
onMounted(() => {
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', recalcBase)
})
onUnmounted(() => {
    window.removeEventListener('keydown', onKey)
    window.removeEventListener('resize', recalcBase)
    document.body.style.overflow = ''
})
</script>

<style lang="less" scoped>
.body {
    max-width: 1100px;
    margin: 0 auto;
    padding: 64px 24px 96px;

    @media (max-width: 640px) {
        padding: 44px 16px 72px;
    }
}

/* 相册列表网格 */
.grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 22px;
}

.card {
    border-radius: 16px;
    overflow: hidden;
    background: var(--c-card, rgba(255, 255, 255, .04));
    border: 1px solid var(--c-line);
    cursor: pointer;
    transition: transform .25s, border-color .25s, box-shadow .25s;

    &:hover {
        transform: translateY(-4px);
        border-color: var(--c-accent, var(--c-accent2, #e9a23b));
        box-shadow: 0 14px 34px rgba(0, 0, 0, .25);
    }

    .cover {
        position: relative;
        aspect-ratio: 16/10;
        background: var(--c-surface2, rgba(255, 255, 255, .06));

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }

        .no-cover {
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--c-text-3);
            font-size: 2.2rem;
            opacity: .5;
        }

        .count {
            position: absolute;
            right: 10px;
            bottom: 10px;
            padding: 3px 12px;
            border-radius: 999px;
            font-size: .78rem;
            font-weight: 700;
            color: #fff;
            background: rgba(0, 0, 0, .55);
            backdrop-filter: blur(6px);
        }
    }

    .meta {
        padding: 16px 18px 18px;

        h3 {
            font-size: 1.08rem;
            font-weight: 800;
            letter-spacing: .02em;
        }

        p {
            margin-top: 6px;
            font-size: .86rem;
            color: var(--c-text-2, var(--c-text-3));
            line-height: 1.55;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }
    }
}

/* 空状态 */
.empty {
    grid-column: 1 / -1;
    text-align: center;
    padding: 80px 20px;
    color: var(--c-text-3);

    i {
        font-size: 2.6rem;
        opacity: .4;
        display: block;
        margin-bottom: 14px;
    }

    p {
        font-size: 1.05rem;
        font-weight: 700;
        color: var(--c-text-2, var(--c-text-3));
    }

    span {
        display: block;
        margin-top: 8px;
        font-size: .88rem;
    }
}

/* 相册详情 */
.detail-head {
    display: flex;
    align-items: flex-end;
    gap: 20px;
    margin-bottom: 30px;
    flex-wrap: wrap;

    .back {
        padding: 9px 18px;
        border-radius: 999px;
        border: 1px solid var(--c-line);
        background: transparent;
        color: var(--c-text-2, var(--c-text-3));
        font-size: .88rem;
        cursor: pointer;
        transition: .2s;
        white-space: nowrap;

        &:hover {
            border-color: var(--c-accent, var(--c-accent2, #e9a23b));
            color: var(--c-accent, var(--c-accent2, #e9a23b));
        }
    }

    h2 {
        font-size: 1.5rem;
        font-weight: 800;
        letter-spacing: .02em;
    }

    p {
        margin-top: 6px;
        font-size: .9rem;
        color: var(--c-text-3);
    }
}

.photo-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 16px;
}

.shot {
    position: relative;
    border-radius: 14px;
    overflow: hidden;
    cursor: zoom-in;
    border: 1px solid var(--c-line);
    background: var(--c-surface2, rgba(255, 255, 255, .06));

    img {
        width: 100%;
        aspect-ratio: 4/3;
        object-fit: cover;
        display: block;
        transition: transform .3s;
    }

    &:hover img {
        transform: scale(1.04);
    }

    figcaption {
        position: absolute;
        left: 0;
        right: 0;
        bottom: 0;
        padding: 30px 14px 12px;
        background: linear-gradient(transparent, rgba(0, 0, 0, .72));
        color: #fff;

        b {
            display: block;
            font-size: .92rem;
        }

        span {
            display: block;
            margin-top: 3px;
            font-size: .78rem;
            opacity: .85;
            line-height: 1.5;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }
    }
}

/* 灯箱 */
.lightbox {
    position: fixed;
    inset: 0;
    z-index: 900;
    background: rgba(8, 6, 4, .9);
    backdrop-filter: blur(10px);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 18px;
    padding: 48px 60px;
}

.lb-stage {
    max-width: min(1060px, calc(100vw - 140px));
    max-height: calc(100vh - 96px);
    display: flex;
    flex-direction: column;
    align-items: center;
}

/* 缩放平移层: 固定可用空间(不随图片放大而跳动), touch-action 禁掉浏览器默认手势 */
.lb-zoom {
    width: min(1060px, calc(100vw - 140px));
    height: calc(100vh - 220px);
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    touch-action: none;
    cursor: grab;
    user-select: none;

    &:active {
        cursor: grabbing;
    }

    img {
        display: block;
        border-radius: 10px;
        box-shadow: 0 24px 70px rgba(0, 0, 0, .5);
        will-change: transform;
        /* 尺寸由 JS 按缩放倍数实时给出, 不用 CSS 约束(约束会把重采样压回小尺寸) */
        max-width: none;
        max-height: none;
    }
}

.lb-stage figcaption {
    margin-top: 16px;
    text-align: center;
    color: #fff;
    max-width: 720px;

    b {
        font-size: 1.02rem;
    }

    span {
        display: block;
        margin-top: 6px;
        font-size: .88rem;
        opacity: .8;
        line-height: 1.6;
    }
}

.lb-num {
    margin-top: 8px;
    font-size: .78rem;
    color: rgba(255, 255, 255, .55);
}

.lb-close {
    position: absolute;
    top: 20px;
    right: 26px;
    width: 42px;
    height: 42px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, .25);
    background: rgba(255, 255, 255, .08);
    color: #fff;
    font-size: 1.05rem;
    cursor: pointer;
    transition: .2s;

    &:hover {
        background: rgba(255, 255, 255, .18);
    }
}

/* 缩放操作按钮列(关闭按钮下方) */
.lb-tools {
    position: absolute;
    top: 74px;
    right: 26px;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.lb-tool {
    width: 42px;
    height: 42px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, .25);
    background: rgba(255, 255, 255, .08);
    color: #fff;
    font-size: .95rem;
    font-weight: 700;
    cursor: pointer;
    transition: .2s;
    line-height: 1;

    &:hover {
        background: rgba(255, 255, 255, .18);
        border-color: rgba(255, 255, 255, .45);
    }
}

.lb-nav {
    width: 46px;
    height: 46px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, .25);
    background: rgba(255, 255, 255, .08);
    color: #fff;
    font-size: 1.5rem;
    line-height: 1;
    cursor: pointer;
    transition: .2s;
    flex-shrink: 0;

    &:hover {
        background: rgba(255, 255, 255, .18);
    }
}

/* 灯箱出入场 */
.Lb-enter-active,
.Lb-leave-active {
    transition: opacity .22s;
}

.Lb-enter-from,
.Lb-leave-to {
    opacity: 0;
}

@media (max-width: 640px) {
    .lightbox {
        padding: 24px 12px;
        gap: 8px;
    }

    .lb-nav {
        width: 38px;
        height: 38px;
    }

    .lb-stage {
        max-width: calc(100vw - 104px);
    }

    .lb-tools {
        top: auto;
        bottom: 18px;
        right: 50%;
        transform: translateX(50%);
        flex-direction: row;
    }
}
</style>
