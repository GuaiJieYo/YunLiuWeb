<template>
    <footer class="Footer">
        <div class="inner">
            <div class="brand">
                <div class="logo">
                    <!-- 完整版带字 LOGO(图形 + YunLiuCraft): 黑字版(亮色主题) / 白字版(暗色主题), 双图叠放交叉溶解 -->
                    <img class="on-dark" src="/imgs/logo-word-on-dark.png" alt="YunLiuCraft" draggable="false">
                    <img class="on-light" src="/imgs/logo-word-on-light.png" alt="YunLiuCraft" draggable="false">
                </div>
                <p class="slogan">跃迁门已经打开, 云琉一号正在等你。<br>这里的故事, 由你创造。</p>
            </div>

            <div class="col">
                <p class="title">页面</p>
                <router-link to="/">主页</router-link>
                <router-link to="/news">资讯</router-link>
                <router-link to="/history">文明史</router-link>
                <router-link to="/community">社区</router-link>
            </div>

            <div class="col">
                <p class="title">支持</p>
                <router-link to="/rule">玩家条约</router-link>
                <router-link to="/feedback">反馈</router-link>
                <a :href="SERVER.wikiUrl" target="_blank" rel="noopener">WIKI 百科 <i class="ext">↗</i></a>
                <a :href="SERVER.mapUrl" target="_blank" rel="noopener">服务器地图 <i class="ext">↗</i></a>
            </div>

            <div class="col">
                <p class="title">社区</p>
                <div class="social">
                    <a v-for="item in List" :key="item.title" :href="item.link" target="_blank" :title="item.title">
                        <i class="iconfont" :class="item.icon"></i>
                        <img v-lazy="`/imgs/qrcode/${item.title}.png`" :alt="item.title">
                    </a>
                </div>
            </div>
        </div>

        <div class="bottom">
            <p>该网站已安静地运行了 <b class="days">{{ days }}</b> 天 · Copyright &copy; 2019 - {{ year }} <b>YunLiuStudio</b> · 网页由 <a href="https://github.com/GuaiJieYo/YunLiuWeb"
                    target="_blank">GuaiJie</a> 编写, 已开源至 <a href="https://github.com/GuaiJieYo/YunLiuWeb"
                    target="_blank"><i class="iconfont icon-github"></i> GitHub</a></p>
            <p v-if="$version && $version.sid">版本 <span class="ver">{{ $version.sid }}</span> · 更新于 {{ $version.date }}</p>
        </div>
    </footer>
</template>

<script setup>
import { SERVER } from '../config'

const year = new Date().getFullYear()

// 网站运行天数: 由 vite.config.js 构建时注入的首次 commit 时间戳起算, 按自然日取各自本地零点相减(每天零点 +1, 而非按 24 小时满额在生日钟点翻日)
const BIRTH = new Date(Number(__SITE_BIRTH__))
const midnight = d => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime()
const days = Math.max(1, Math.round((midnight(new Date()) - midnight(BIRTH)) / 86400000))

const List = [
    { title: 'BiliBili', link: 'https://space.bilibili.com/436928745', icon: 'icon-bilibili' },
    { title: 'Github', link: 'https://github.com/GuaiJieYo/YunLiuWeb', icon: 'icon-github' },
    { title: 'QQGroup', link: 'https://dwz.win/a5me', icon: 'icon-qq' }
]
</script>

<style lang="less" scoped>
.Footer {
    border-top: 1px solid var(--c-line);
    background: var(--c-surface);
    padding: 56px 24px 0;

    .inner {
        max-width: 1200px;
        margin: 0 auto;
        display: grid;
        grid-template-columns: 1.4fr 1fr 1fr 1fr;
        gap: 48px;

        @media (max-width: 960px) {
            grid-template-columns: 1fr 1fr;
            gap: 36px;
        }

        @media (max-width: 560px) {
            grid-template-columns: 1fr;
        }
    }

    .brand {
        .logo {
            // 双图叠放: 黑字版与白字版同位叠放, 主题切换时交叉溶解
            display: grid;
            align-items: center;

            img {
                grid-area: 1 / 1;
                // 带字完整版为横长构图(约 3.4:1), 44px 高与顶栏 38px 形成主次层次
                height: 44px;
                width: auto;
                object-fit: contain;
                user-select: none;
                transition: opacity .45s var(--ease), transform .35s var(--ease);

                &.on-light { opacity: 0; }
            }

            &:hover img { transform: rotate(-3deg) scale(1.04); }
        }

        // 亮色主题: 切换为黑字版
        html.light & {
            .logo img {
                &.on-dark { opacity: 0; }
                &.on-light { opacity: 1; }
            }
        }

        .slogan {
            margin-top: 14px;
            font-size: .95rem;
            line-height: 1.8;
            color: var(--c-text-3);
        }
    }

    .col {
        .title {
            font-size: .85rem;
            font-weight: 600;
            letter-spacing: .1em;
            text-transform: uppercase;
            color: var(--c-text-3);
            margin-bottom: 14px;
        }

        a {
            position: relative;
            display: block;
            padding: 5px 0;
            font-size: .95rem;
            color: var(--c-text-2);
            transition: color .2s, transform .3s var(--ease-island);

            // hover 前缀: 一个小箭头从左侧滑入护送视线
            &::before {
                content: '›';
                position: absolute;
                left: -12px;
                opacity: 0;
                color: var(--c-accent);
                font-weight: 700;
                transition: opacity .2s, left .3s var(--ease-island);
            }

            .ext {
                font-style: normal;
                font-size: .8em;
                margin-left: 3px;
                opacity: .55;
                transition: transform .3s var(--ease-island);
            }

            &:hover {
                color: var(--c-accent);
                transform: translateX(3px);

                &::before { opacity: 1; left: -10px; }
                .ext { transform: translate(2px, -2px); }
            }
        }

            .social {
                display: flex;
                gap: 18px;

                a {
                    display: block;
                    padding: 0;

                    i {
                        font-size: 1.6rem;
                        color: var(--c-text-2);
                        transition: color .2s, transform .3s var(--ease-island);

                        &:hover {
                            color: var(--c-text);
                            transform: translateY(-3px) rotate(-6deg);
                        }
                    }

                    img {
                        display: block;
                        margin-top: 8px;
                        width: 92px;
                        border-radius: 8px;
                        border: 1px solid var(--c-line);
                        transition: border-color .2s, transform .3s var(--ease-island), box-shadow .3s;

                        &:hover {
                            border-color: var(--c-line-strong);
                            transform: translateY(-5px) rotate(-1deg);
                            box-shadow: var(--shadow-sm);
                        }
                    }
                }
            }
    }

    .bottom {
        max-width: 1200px;
        margin: 44px auto 0;
        padding: 18px 0 22px;
        border-top: 1px solid var(--c-line);
        display: flex;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
        font-size: .85rem;
        color: var(--c-text-3);

        p {
            a {
                color: var(--c-text-2);
                font-weight: 500;
                transition: color .2s;

                &:hover { color: var(--c-accent); }

                i { font-size: .95em; }
            }

            // 运行天数: 琥珀微高亮
            .days {
                padding: 2px 9px;
                border-radius: 999px;
                background: var(--hover-tint);
                border: 1px solid var(--c-line);
                color: var(--c-accent);
                font-weight: 700;
                font-size: .85rem;
                font-variant-numeric: tabular-nums;
            }

            .ver {
                padding: 2px 9px;
                border-radius: 999px;
                background: var(--hover-tint);
                border: 1px solid var(--c-line);
                color: var(--c-accent);
                font-weight: 700;
                font-size: .8rem;
            }
        }
    }
}
</style>
