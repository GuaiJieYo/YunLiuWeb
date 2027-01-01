<template>
    <div class="page-rule">
        <div class="page-head">
            <div class="bg" aria-hidden="true">
                <img :src="BG.rule" alt="">
            </div>
            <div class="inner">
                <span class="eyebrow">Documents</span>
                <h1>玩家条约 | 群聊守则</h1>
                <p class="meta">
                    <span>{{ Txtlength }}</span>
                    <span class="dot"></span>
                    <span>此条约不一定为最新, 请到QQ群内查看最新版本</span>
                </p>
            </div>
        </div>

        <div class="content">
            <div class="toc glass" v-reveal>
                <p class="toc-title"><i class="iconfont icon-folder"></i>文档目录</p>
                <ul ref="Folderel">
                    <li v-for="(doc, i) in Docs" :key="doc.key" @click="switchDoc(doc.key)"
                        :class="{ active: activeKey === doc.key }">{{ i + 1 }}. {{ doc.label }}</li>
                </ul>
                <div class="toc-divider"></div>
                <p class="toc-title"><i class="iconfont icon-list"></i>章节</p>
                <ul>
                    <li v-if="IsLoaded" class="iconfont icon-loader"></li>
                    <li @click="tocScrollTo(index)" v-for="(item, index) in toclist" :key="index">{{ item }}</li>
                </ul>
            </div>
            <div class="mdcontent" v-html="Mdcontent"></div>
        </div>
        <BackToTop />
    </div>
</template>

<script setup>
import BackToTop from '../components/BackToTop.vue'
import { ref, computed, onMounted } from "vue"
import { useRoute } from "vue-router"
import markdownIt from "markdown-it"
import { useToast } from 'vue-toast-notification'
import '../styles/markdown.less'
import { BACKGROUNDS as BG } from '../config'
// 文档目录数据: 用本地管理工具(npm run admin)"条约"页签维护(可新增文档)
import rulesData from '../data/rules.json'

const route = useRoute()
const Docs = rulesData

let Mdcontent = ref(`<h1>文档读取中...</h1><div class="iconfont icon-loader" style="width: fit-content;margin: 10px auto;font-size: 3rem;color:var(--c-text-3);animation: Roate 2.5s infinite linear;"></div>`)
let toclist = ref([])
let Folderel = ref(null)
let IsLoaded = ref(true)
// 当前文档 key: 支持 /rule?doc=group 深链(首页"群聊规则/玩家条约"直达), 缺省为第一篇
const validKey = Docs.some(d => d.key === route.query.doc) ? route.query.doc : Docs[0]?.key
const activeKey = ref(validKey)
const currentDoc = computed(() => Docs.find(d => d.key === activeKey.value) || Docs[0])
let Txtlength = ref('')

// 默认使Toast位于右上角
const Toast = useToast({ position: 'top-right', pauseOnHover: false })
const Mdrender = new markdownIt()

async function renderMarkdown() {
    const doc = currentDoc.value
    if (!doc) return
    // 显示Loader 清空toc列表
    toclist.value = []
    Mdcontent.value = `<h1>文档读取中...</h1><div class="iconfont icon-loader" style="width: fit-content;margin: 10px auto;font-size: 3rem;color:var(--c-text-3);animation: Roate 2.5s infinite linear;"></div>`
    IsLoaded.value = true
    // 异步加载文档文件
    await fetch(`/rules/${doc.file}`)
        .then(response => response.text())
        .then((data) => {
            Txtlength.value = `本篇文档约 ${Math.round(data.replace(/\n|\r/gi, "").length / 100) / 10}K 字`
            Mdcontent.value = Mdrender.render(data)
            // 将字符串解析为DOM
            const MDdom = new DOMParser().parseFromString(Mdcontent.value, "text/html")
            for (let i = 0; i < MDdom.querySelectorAll('h2').length; i++) {
                toclist.value.push(i + 1 + '. ' + MDdom.querySelectorAll('h2')[i].innerHTML)
            }
            // 加载完毕隐藏loader
            IsLoaded.value = false
        })
        .catch(error => {
            Toast.error('数据获取失败，请检查网络是否连接正常！')
        })
}

// 滚动到某个元素处 (不依赖具体层级路径,避免结构调整后失效)
function tocScrollTo(id) {
    document.querySelectorAll('.mdcontent > h2')[id].scrollIntoView({ behavior: 'smooth', block: "center" })
}

// 切换文档(按 rules.json 的 key)
function switchDoc(key) {
    if (activeKey.value === key) return
    document.querySelector('.mdcontent').scrollIntoView(true, { behavior: 'smooth' })
    activeKey.value = key
    renderMarkdown()
}

onMounted(() => {
    renderMarkdown()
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
            display: flex;
            align-items: center;
            gap: 10px;
            font-size: .92rem;
            color: var(--c-text-3);

            .dot {
                width: 3px;
                height: 3px;
                border-radius: 50%;
                background: var(--c-text-3);
            }
        }
    }
}

.content {
    max-width: 1200px;
    margin: 48px auto 72px;
    padding: 0 24px;
    display: flex;
    justify-content: center;
    gap: 24px;
    position: relative;

    @media (max-width: 425px) {
        flex-wrap: wrap;
    }

    .toc {
        @media (max-width: 768px) { width: 132px; }

        @media (max-width: 425px) {
            position: unset;
            padding: 18px;
            width: 100%;
            margin-bottom: 8px;
        }

        position: sticky;
        top: 84px;
        left: 0;
        width: 230px;
        height: fit-content;
        padding: 16px;
        border-radius: var(--r-md);
        border: 1px solid var(--c-line);

        .toc-title {
            font-size: .95rem;
            font-weight: 600;
            color: var(--c-text);

            i {
                margin-right: 6px;
                color: var(--c-accent);
            }
        }

        .toc-divider {
            height: 1px;
            background: var(--c-line);
            margin: 14px 0;
        }

        ul li {
            color: var(--c-text-2);
            transition: color .2s, background .2s;
            margin: 2px 0;
            padding: 6px 8px;
            border-radius: var(--r-sm);
            cursor: pointer;
            font-size: .88rem;
            line-height: 1.5;

            &.icon-loader {
                margin: 12px auto;
                font-size: 2.4rem;
                color: var(--c-text-3);
                animation: Roate 2.5s infinite linear;
            }

            &.active {
                color: var(--c-text);
                font-weight: 600;
                background: var(--c-surface-2);
            }

            &:not(.active, .icon-loader):hover {
                color: var(--c-text);
                background: var(--c-surface-2);
            }
        }
    }

    .mdcontent {
        margin: auto;
        border-radius: var(--r-lg);
        padding: 40px;
        width: min(64vw, 840px);

        @media (max-width: 425px) {
            width: 100%;
            padding: 24px;
        }

        // 为了防止闪屏才设置的minheight
        min-height: 100vh;
        background: var(--c-surface);
        border: 1px solid var(--c-line);
    }
}
</style>
