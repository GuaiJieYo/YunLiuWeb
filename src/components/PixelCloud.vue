<!--
    像素云装饰组件: 用 0/1 矩阵拼出方块云(Minecraft 像素美学)
    纯色方块, 零渐变零毛玻璃
-->
<template>
    <i class="px-cloud" :style="styleObj" aria-hidden="true">
        <b v-for="(on, i) in cells" :key="i" :class="{ on }"></b>
    </i>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
    // 0/1 矩阵, 1 处渲染方块
    pattern: { type: Array, required: true },
    // 每个像素格的边长(px)
    size: { type: Number, default: 14 },
    opacity: { type: Number, default: .12 },
    // 云的颜色(默认走主题变量, 明暗自动切换)
    color: { type: String, default: 'var(--c-cloud)' }
})

const cols = computed(() => Math.max(...props.pattern.map(r => r.length)))

const cells = computed(() => {
    const flat = []
    for (const row of props.pattern) {
        for (let x = 0; x < cols.value; x++) flat.push(row[x] || 0)
    }
    return flat
})

const styleObj = computed(() => ({
    display: 'grid',
    gridTemplateColumns: `repeat(${cols.value}, ${props.size}px)`,
    gridAutoRows: `${props.size}px`,
    opacity: props.opacity,
    color: props.color
}))
</script>

<style lang="less" scoped>
.px-cloud {
    display: grid;
    line-height: 1;
    pointer-events: none;
    user-select: none;

    b {
        display: block;
        width: 100%;
        height: 100%;

        &.on { background: currentColor; }
    }
}
</style>
