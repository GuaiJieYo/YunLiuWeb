<template>
    <section id="team" class="team">
        <div class="section-head" v-reveal>
            <span class="eyebrow">Team</span>
            <h2>我们的团队</h2>
            <p class="sub">{{ total }} 名成员 · 用爱发电 · 皮肤头像来自 minotar.net</p>
        </div>

        <!-- 核心成员 -->
        <div class="core" v-reveal>
            <div class="core-card glass">
                <img class="avatar" v-lazy="avatarSrc(core)" :alt="core.id" @error="onAvatarError">
                <div class="info">
                    <span class="role">Founder · 服主</span>
                    <h3>{{ core.name }}</h3>
                    <p>{{ core.bio }}</p>
                </div>
                <i class="iconfont icon-qq deco"></i>
            </div>
        </div>

        <!-- 职能分组 -->
        <div class="groups">
            <div v-for="g in Groups" :key="g.name" class="group" v-reveal>
                <div class="g-head">
                    <span class="g-name">{{ g.name }}</span>
                    <small>{{ g.members.length }} 人</small>
                </div>
                <ul class="chips">
                    <li v-for="m in g.members" :key="m.id" :title="m.name || m.id">
                        <img v-lazy="avatarSrc(m)" :alt="m.id" loading="lazy" @error="onAvatarError">
                        <span>{{ m.name || m.id }}</span>
                    </li>
                </ul>
            </div>
        </div>

        <p class="recruit" v-reveal>有意向加入我们吗？欢迎联系 <span>QQ 2982909597</span> 🍌</p>
    </section>
</template>

<script setup>
import { computed } from 'vue'
// 团队数据: 用本地管理工具(npm run admin)维护, 保存后 Vite 会自动热更新
// 头像规则: 填了 MCID → minotar API 实时(皮肤更新自动跟随); 手动上传(-upload 文件)或外链 → 直接使用
import teamData from '../data/team.json'
import avatarDefault from '/imgs/avatar-default.png'

const core = teamData.core
const Groups = teamData.groups
const total = computed(() => Groups.reduce((n, g) => n + g.members.length, 0) + 1)

// 旧版"按 ID 抓取"落盘的快照( /imgs/avatars/{id}.png, 无 -upload 标记)一律忽略, 走 minotar 实时
function avatarSrc(m) {
    if (m.avatar && !/^\/imgs\/avatars\/(?!.*-upload)/.test(m.avatar)) return m.avatar
    return 'https://minotar.net/helm/' + (m.uuid || m.id)
}

// 头像加载失败(minotar 不可达/离线服查不到)时回退本地像素云默认头像
function onAvatarError(e) {
    const img = e.target
    if (!img.dataset.fallback) {
        img.dataset.fallback = '1'
        img.src = avatarDefault
    }
}
</script>

<style lang="less" scoped>
.team {
    max-width: 1200px;
    margin: 0 auto;
    padding: 96px 24px;

    // 核心: 服主大卡
    .core {
        margin-top: 48px;

        .core-card {
            display: flex;
            align-items: center;
            gap: 26px;
            padding: 34px 36px;
            border: 1px solid var(--c-line);
            border-radius: var(--r-lg);
            position: relative;
            overflow: hidden;

            .avatar {
                width: 92px;
                height: 92px;
                image-rendering: pixelated;
                border-radius: var(--r-md);
                border: 2px solid var(--c-accent);
                background: var(--c-surface-2);
                flex-shrink: 0;
            }

            .info {
                .role {
                    font-size: .8rem;
                    font-weight: 600;
                    letter-spacing: .14em;
                    text-transform: uppercase;
                    color: var(--c-accent);
                }

                h3 {
                    margin-top: 6px;
                    font-size: 1.5rem;
                    font-weight: 800;
                }

                p {
                    margin-top: 10px;
                    font-size: .95rem;
                    line-height: 1.85;
                    color: var(--c-text-2);
                    max-width: 640px;
                }
            }

            .deco {
                position: absolute;
                right: -14px;
                bottom: -18px;
                font-size: 7rem;
                color: var(--c-accent);
                opacity: .07;
                transform: rotate(-12deg);
            }
        }
    }

    // 移动端: 服主大卡改纵向, 头像居中
    @media (max-width: 640px) {
        .core .core-card {
            flex-direction: column;
            text-align: center;
            padding: 28px 20px;
            gap: 16px;

            .avatar {
                width: 72px;
                height: 72px;
            }

            .info p { font-size: .9rem; }

            .deco { font-size: 5rem; right: -10px; bottom: -12px; }
        }
    }

    // 职能分组
    .groups {
        margin-top: 44px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 18px;

        @media (max-width: 860px) {
            grid-template-columns: 1fr;
        }
    }

    .group {
        padding: 20px 22px;
        border: 1px solid var(--c-line);
        border-radius: var(--r-md);
        background: var(--c-surface);
        transition: border-color .25s;

        &:hover { border-color: var(--c-line-strong); }

        .g-head {
            display: flex;
            align-items: baseline;
            gap: 10px;
            margin-bottom: 14px;

            .g-name {
                font-size: 1.02rem;
                font-weight: 700;
                color: var(--c-text);

                // 组名前的琥珀圆点
                &::before {
                    content: '';
                    display: inline-block;
                    width: 7px;
                    height: 7px;
                    margin-right: 9px;
                    border-radius: 50%;
                    background: var(--c-accent);
                    vertical-align: 2px;
                }
            }

            small { color: var(--c-text-3); font-size: .82rem; }
        }

        .chips {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;

            li {
                display: inline-flex;
                align-items: center;
                gap: 8px;
                padding: 6px 12px 6px 6px;
                border: 1px solid var(--c-line);
                border-radius: 999px;
                background: var(--c-surface-2);
                cursor: default;
                transition: border-color .2s, transform .3s var(--ease-island), background .2s;

                &:hover {
                    border-color: var(--c-accent);
                    background: var(--hover-tint);
                    transform: translateY(-4px) rotate(-1.5deg);

                    img { transform: scale(1.18) rotate(8deg); }
                    span { color: var(--c-text); }
                }

                img {
                    width: 26px;
                    height: 26px;
                    image-rendering: pixelated;
                    border-radius: 50%;
                    background: var(--c-surface);
                    transition: transform .3s var(--ease-island);
                }

                span {
                    font-size: .88rem;
                    font-weight: 500;
                    color: var(--c-text-2);
                    white-space: nowrap;
                    transition: color .2s;
                }
            }
        }
    }

    .recruit {
        margin-top: 34px;
        text-align: center;
        font-size: .98rem;
        color: var(--c-text-2);

        span {
            color: var(--c-accent);
            font-weight: 700;
        }
    }
}
</style>
