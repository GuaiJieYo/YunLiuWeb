<template>
    <section id="team" class="team">
        <div class="section-head" v-reveal>
            <span class="eyebrow">Team</span>
            <h2>我们的团队</h2>
            <p class="sub">27 名成员 · 用爱发电 · 皮肤头像来自 minotar.net</p>
        </div>

        <!-- 核心成员 -->
        <div class="core" v-reveal>
            <div class="core-card glass">
                <img class="avatar" v-lazy="'https://minotar.net/helm/' + core.uuid" :alt="core.id"
                    @error="onAvatarError">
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
                        <img v-lazy="'https://minotar.net/helm/' + m.uuid" :alt="m.id" loading="lazy"
                            @error="onAvatarError">
                        <span>{{ m.name || m.id }}</span>
                    </li>
                </ul>
            </div>
        </div>

        <p class="recruit" v-reveal>有意向加入我们吗？欢迎联系 <span>QQ 2982909597</span> 🍌</p>
    </section>
</template>

<script setup>
// 名单来源: serverdoc《服务器团队成员(截止至2026年7月31日)》
// 头像来自 minotar.net; 加载失败(minotar 不可达/离线服查不到)时回退本地像素云默认头像
import avatarDefault from '/imgs/avatar-default.png'

function onAvatarError(e) {
    const img = e.target
    if (!img.dataset.fallback) {
        img.dataset.fallback = '1'
        img.src = avatarDefault
    }
}

const core = {
    id: 'BananaQwQ',
    name: '你的小蕉呀',
    uuid: 'a00f79d6057e41e6bd737800d1bca7ec',
    bio: '云琉世界创始人。2019 年从 10 岁时的第一个服务器起步, 历经 BFC、一周目、四年停服, 到 2026 年带领团队打赢"复活赛"—— 四年坚守, 只为把一个温馨的服务器交到玩家手上。'
}

const Groups = [
    {
        name: '技术组',
        members: [
            { id: 'MSDNicrosoft', uuid: 'MSDNicrosoft' },
            { id: 'GuaiJie', name: '怪杰', uuid: 'GuaiJie' },
            { id: 'Yun_mo_an', name: '云默安', uuid: 'Yun_mo_an' },
            { id: 'QingzhengLuyu', name: '清蒸鲈鱼', uuid: 'MHF_Steve' },
            { id: 'HiTech0926', uuid: 'MHF_Steve' }
        ]
    },
    {
        name: '生存组',
        members: [
            { id: 'WojiaoLiuyue', name: '我叫六月', uuid: 'MHF_Steve' },
            { id: 'YLC0704', name: '星思', uuid: 'MHF_Steve' },
            { id: 'bilibili_jieke', name: 'Jack', uuid: 'MHF_Steve' },
            { id: 'awashen', name: 'shen', uuid: 'MHF_Steve' }
        ]
    },
    {
        name: '建筑组',
        members: [
            { id: 'DDMTDXW', uuid: 'MHF_Steve' },
            { id: 'Young2023', name: 'Young', uuid: 'MHF_Steve' },
            { id: 'Deep2023', name: 'Deep', uuid: 'MHF_Steve' },
            { id: 'DFish2023', name: 'DFish', uuid: 'MHF_Steve' },
            { id: 'KING2023', name: 'KING', uuid: 'MHF_Steve' }
        ]
    },
    {
        name: '策划组',
        members: [
            { id: 'StarTie233', uuid: 'MHF_Steve' },
            { id: 'Ak1Towa', name: '千秋', uuid: 'MHF_Steve' },
            { id: 'Asaba_Kureha', name: '暮白', uuid: 'MHF_Steve' }
        ]
    },
    {
        name: '宣传组',
        members: [
            { id: 'lizhimo', name: '帅气默哥', uuid: 'MHF_Steve' },
            { id: 'XiaoQu2022', name: '小趣', uuid: 'MHF_Steve' }
        ]
    },
    {
        name: '后勤组',
        members: [
            { id: 'Jared2021', uuid: 'MHF_Steve' },
            { id: 's_weswer', name: '三味书屋', uuid: 'MHF_Steve' },
            { id: 'tian_qi_', name: '天启', uuid: 'MHF_Steve' },
            { id: 'SuXuan_Dev', name: 'HF', uuid: 'MHF_Steve' },
            { id: 'dada_qwq', uuid: 'MHF_Steve' },
            { id: 'MontionBlur', name: '月光水含', uuid: 'MHF_Steve' },
            { id: 'Admire_Link', name: 'Admire思慕', uuid: 'MHF_Steve' }
        ]
    }
]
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
                transition: border-color .2s, transform .2s var(--ease);

                &:hover {
                    border-color: var(--c-accent);
                    transform: translateY(-2px);
                }

                img {
                    width: 26px;
                    height: 26px;
                    image-rendering: pixelated;
                    border-radius: 50%;
                    background: var(--c-surface);
                }

                span {
                    font-size: .88rem;
                    font-weight: 500;
                    color: var(--c-text-2);
                    white-space: nowrap;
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
