<!-- 本页以后可能会重写 -->
<template>
    <div class="page-root">
        <div class="page-head">
            <div class="bg" aria-hidden="true">
                <img src="/imgs/banner/banner4.jpg" alt="">
            </div>
            <div class="inner">
                <span class="eyebrow">Banlist</span>
                <h1>封禁列表</h1>
                <p class="meta">此页数据不一定为最新, 请以实际为准 · 列表可左右滑动</p>
            </div>
        </div>

        <div class="content" v-reveal>
            <div class="search glass">
                <i :class="searchInput == '' ? 'show' : ''" @click="resetSearch" class="iconfont icon-x"></i>
                <input @input="e => e.target.value == '' && resetSearch()" type="text" v-model="searchInput"
                    @keyup.enter="Search" placeholder="输入玩家名字来搜索吧~">
                <i @click="Search" class="iconfont icon-search"></i>
            </div>

            <i v-if="!isLoaded" class="iconfont icon-loader"></i>

            <div class="table">
                <table ref="tableel" v-if="isLoaded">
                    <tr class="head">
                        <td>头像</td>
                        <td>ID</td>
                        <td>原因</td>
                        <td>处理日期</td>
                        <td>封禁时长</td>
                        <td>封禁者</td>
                    </tr>
                    <tr v-if="isSearched" v-for="(sitem, sindex) in searchList" :key="sindex">
                        <td><img :src="`https://minotar.net/helm/${sitem.uuid}/50`" :title="sitem.uuid"></td>
                        <td>{{ sitem.name }}</td>
                        <td>{{ sitem.reason }}</td>
                        <td>{{ sitem.created }}</td>
                        <td>{{ sitem.expires }}</td>
                        <td>{{ sitem.source == 'Server' ? '控制台' : sitem.source }}</td>
                    </tr>
                    <tr v-if="!isSearched" v-for="( item, index) in BannedPlayerInfo" :key="index" :id="item.uuid">
                        <td><img v-lazy="`https://minotar.net/helm/${item.uuid}/50`" :title="item.uuid"></td>
                        <td>{{ item.name }}</td>
                        <td>{{ item.reason }}</td>
                        <td>{{ item.created }}</td>
                        <td>{{ item.expires }}</td>
                        <td>{{ item.source == 'Server' ? '控制台' : item.source }}</td>
                    </tr>
                </table>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toast-notification'

// 使Toast插件位于页面右上角
const Toast = useToast({ position: 'top-right', pauseOnHover: false })
let isLoaded = ref(false)
let isSearched = ref(false)
// 初始化封禁列表数据
let BannedPlayerInfo = ref([])
var searchInput = ref('') // 初始化搜索输入为空
let searchList = ref([])

function Search() {
    if (!isLoaded.value) {
        Toast.warning('数据还未加载完毕，请稍后重试！')
        return
    }

    if (!searchInput.value) {
        Toast.info('搜索框不能为空！')
        return
    }

    // 根据输入搜索匹配的结果
    const result = BannedPlayerInfo.value.filter(a => new RegExp(searchInput.value, 'i').test(a.name))

    if (result.length) {
        isSearched.value = true
        searchList.value = result
    } else {
        Toast.error('未搜索到内容！请检查内容是否正确！')
    }
}

function resetSearch() {
    // 清空搜索结果
    searchList.value = []
    searchInput.value = ''
    isSearched.value = false
}

function handleTimes(time) {
    const t = new Date(time)
    const year = t.getFullYear()
    const month = t.getMonth() + 1
    const day = t.getDate()
    const hour = t.getHours().toString().padStart(2, '0')
    const minute = t.getMinutes().toString().padStart(2, '0')
    const second = t.getSeconds().toString().padStart(2, '0')

    return `${year}年${month}月${day}日 ${hour}:${minute}:${second}`
}

async function getBannedPlayerInfo() {
    let data = await fetch('banned-players.json')
    data = await data.json()

    return data.map(item => ({
        "uuid": item.uuid,
        "name": item.name,
        "created": handleTimes(item.created),
        "source": item.source,
        "expires": item.expires,
        "reason": item.reason
    }))
}

onMounted(async () => {
    try {
        BannedPlayerInfo.value = await getBannedPlayerInfo()
        isLoaded.value = true
    } catch (error) {
        Toast.error('数据获取失败，请检查网络是否连接正常！')
    }
    Toast.warning('警告: 本页面尚未完工,可能会出现未知的问题！')
})
</script>

<style lang="less" scoped>
.page-head {
    position: relative;
    padding: 150px 24px 56px;
    background: var(--c-bg-soft);
    border-bottom: 1px solid var(--c-line);
    overflow: hidden;

    // 实景背景 · 极淡垫底
    .bg {
        position: absolute;
        inset: 0;
        pointer-events: none;

        img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            opacity: .14;
        }

        &::after {
            content: '';
            position: absolute;
            inset: 0;
            background: linear-gradient(to bottom, transparent 30%, var(--c-bg) 135%);
        }
    }

    .inner {
        position: relative;
        max-width: 1200px;
        margin: 0 auto;

        h1 {
            margin-top: 14px;
            font-size: clamp(1.9rem, 4vw, 2.6rem);
            font-weight: 700;
            letter-spacing: -.02em;
        }

        .meta {
            margin-top: 14px;
            font-size: .92rem;
            color: var(--c-text-3);
        }
    }
}

.content {
    max-width: 1100px;
    margin: 48px auto 80px;
    padding: 32px 28px;
    width: calc(100% - 48px);
    background: var(--c-surface);
    border: 1px solid var(--c-line);
    border-radius: var(--r-lg);

    @media (max-width: 768px) {
        padding: 20px 14px;
        width: calc(100% - 24px);
    }

    .search {
        margin: 0 auto 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        width: fit-content;
        padding: 4px 8px;
        border-radius: var(--r-sm);
        border: 1px solid var(--c-line);
        transition: border-color .2s;

        &:focus-within { border-color: var(--c-accent); }

        input {
            outline-style: none;
            border: none;
            background-color: transparent;
            padding: 8px 4px;
            font-size: 1rem;
            width: 300px;
            color: var(--c-text);

            @media (max-width: 425px) {
                width: 100%;
                font-size: .95rem;
            }

            &::placeholder { color: var(--c-text-3); }
        }

        i {
            margin: 0 8px;
            font-size: 1.15rem;
            color: var(--c-text-2);
            cursor: pointer;
            transition: color .2s, opacity .2s, transform .2s;

            &.show {
                transform: scale(.5);
                opacity: 0;
                pointer-events: none;
            }

            &:hover { color: var(--c-accent); }
        }
    }

    .icon-loader {
        display: block;
        margin: 28px auto;
        font-size: 2.8rem;
        color: var(--c-text-3);
        animation: Roate 2.5s infinite linear;
    }

    .table {
        width: 100%;
        overflow-x: auto;

        table {
            width: 100%;
            border-collapse: collapse;

            .head {
                font-size: .82rem;
                font-weight: 600;
                color: var(--c-text-3);
                text-transform: uppercase;
                letter-spacing: .06em;
            }

            tr {
                text-align: left;
                font-size: .96rem;
                color: var(--c-text);

                td {
                    padding: 12px 10px;
                    border-bottom: 1px solid var(--c-line);
                }

                &:first-child td { border-bottom: 1px solid var(--c-line-strong); }

                &:not(.head):hover { background: var(--hover-tint); }

                img {
                    width: 34px;
                    height: 34px;
                    object-fit: cover;
                    image-rendering: pixelated;
                    border-radius: var(--r-sm);
                    border: 1px solid var(--c-line);
                    vertical-align: middle;
                }
            }
        }
    }
}
</style>
