<template>
    <div class="page-feedback">
        <PageHead eyebrow="Feedback" title="意见反馈" sub="遇到 Bug、有好点子、或想举报违规行为 —— 都欢迎告诉我们"
            :img="BG.feedback" />

        <div class="body">
            <!-- 成功态 -->
            <div v-if="submitted" class="done" v-reveal>
                <span class="ok">✓</span>
                <h2>反馈已收到!</h2>
                <p>感谢你的反馈, 我们会尽快查看和处理。紧急问题建议直接在 QQ 群联系管理组。</p>
                <div class="acts">
                    <button class="btn-secondary" @click="resetForm">再提一条</button>
                    <router-link class="btn-primary" to="/">返回主页</router-link>
                </div>
            </div>

            <!-- 表单 -->
            <form v-else class="form glass" v-reveal @submit.prevent="submit">
                <!-- 类型 -->
                <div class="field">
                    <label>反馈类型 <b>*</b></label>
                    <div class="types">
                        <button v-for="t in types" :key="t.value" type="button" class="type-chip"
                            :class="{ active: form.type === t.value }" @click="form.type = t.value">
                            {{ t.label }}
                        </button>
                    </div>
                </div>

                <!-- 标题 -->
                <div class="field">
                    <label for="fb-title">标题 <b>*</b></label>
                    <input id="fb-title" v-model="form.title" type="text" maxlength="60" required
                        placeholder="一句话概括你的反馈">
                </div>

                <!-- 内容 -->
                <div class="field">
                    <label for="fb-body">详细描述 <b>*</b></label>
                    <textarea id="fb-body" v-model="form.body" rows="7" maxlength="2000" required
                        placeholder="越详细越好: 发生了什么? 在哪里发生的? 复现步骤是什么?"></textarea>
                    <small class="count">{{ form.body.length }} / 2000</small>
                </div>

                <!-- 联系方式 -->
                <div class="field">
                    <label for="fb-contact">联系方式(选填)</label>
                    <input id="fb-contact" v-model="form.contact" type="text" maxlength="40"
                        placeholder="QQ 号 / 游戏 ID, 方便我们回访">
                </div>

                <div class="actions">
                    <button class="btn-primary big" type="submit" :disabled="sending">
                        <i class="iconfont" :class="sending ? 'icon-loader' : 'icon-feedback'"></i>
                        {{ sending ? '提交中…' : '提交反馈' }}
                    </button>
                    <small class="privacy">提交即表示你已阅读并同意 <router-link to="/rule">玩家条约</router-link></small>
                </div>
            </form>

            <!-- 其他渠道 -->
            <div class="alt" v-reveal>
                <span>更喜欢即时沟通? <a :href="SERVER.qqGroupLink" target="_blank">QQ 群 {{ SERVER.qqGroup }}</a>
                    里管理组随时在线</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import PageHead from '../components/PageHead.vue'
import { SERVER, BACKGROUNDS as BG } from '../config'

// ============================================
// 后端接口预留
// 后端就绪后: 1) 把 API_ENDPOINT 改成真实接口地址
//           2) 删除 submit() 中的"模拟提交"分支即可, 字段格式已按 JSON body 设计
// 预期请求: POST { type, title, body, contact, page, time }
// ============================================
const API_ENDPOINT = '/api/feedback' // ← 预留接口地址, 当前无后端

const types = [
    { value: 'bug', label: '🐛 Bug 反馈' },
    { value: 'idea', label: '💡 建议' },
    { value: 'report', label: '🚨 举报违规' },
    { value: 'other', label: '💬 其他' }
]

const form = reactive({ type: 'bug', title: '', body: '', contact: '' })
const sending = ref(false)
const submitted = ref(false)

async function submit() {
    if (!form.title.trim() || !form.body.trim()) return
    sending.value = true

    const payload = {
        type: form.type,
        title: form.title.trim(),
        body: form.body.trim(),
        contact: form.contact.trim(),
        page: location.pathname,
        time: new Date().toISOString()
    }

    try {
        // ===== 后端接入后启用 =====
        // const res = await fetch(API_ENDPOINT, {
        //     method: 'POST',
        //     headers: { 'Content-Type': 'application/json' },
        //     body: JSON.stringify(payload)
        // })
        // if (!res.ok) throw new Error('HTTP ' + res.status)

        // ===== 模拟提交(当前无后端, 接口预留) =====
        console.log('[feedback] 预留接口待接入, payload:', payload)
        await new Promise(r => setTimeout(r, 600))

        submitted.value = true
        window.scrollTo({ top: 0, behavior: 'smooth' })
    } catch (e) {
        alert('提交失败, 请稍后再试或直接在 QQ 群反馈: ' + e.message)
    } finally {
        sending.value = false
    }
}

function resetForm() {
    submitted.value = false
    form.title = ''
    form.body = ''
    form.contact = ''
    form.type = 'bug'
}
</script>

<style lang="less" scoped>
.body {
    max-width: 760px;
    margin: 0 auto;
    padding: 64px 24px 96px;

    @media (max-width: 640px) {
        padding: 40px 16px 72px;
    }
}

.form {
    padding: 36px 34px;
    border: 1px solid var(--c-line);
    border-radius: var(--r-lg);

    @media (max-width: 640px) {
        padding: 26px 18px;
        border-radius: var(--r-md);
    }

    .field {
        &+.field { margin-top: 22px; }

        label {
            display: block;
            font-size: .92rem;
            font-weight: 700;
            margin-bottom: 10px;

            b { color: var(--c-accent); }
        }

        input, textarea {
            width: 100%;
            padding: 13px 16px;
            font-family: var(--font-stack);
            font-size: .95rem;
            color: var(--c-text);
            background: var(--c-bg);
            border: 1px solid var(--c-line-strong);
            border-radius: var(--r-sm);
            outline: none;
            transition: border-color .2s, box-shadow .2s;
            resize: vertical;

            &::placeholder { color: var(--c-text-3); }

            &:focus {
                border-color: var(--c-accent);
                box-shadow: 0 0 0 3px var(--hover-tint);
            }
        }

        // 多行的详细描述框不用药丸圆角, 收成常规圆角更耐看
        textarea { border-radius: 12px; }

        .count {
            display: block;
            margin-top: 6px;
            text-align: right;
            font-size: .78rem;
            color: var(--c-text-3);
        }
    }

    .types {
        display: flex;
        flex-wrap: wrap;
        gap: 10px;
    }

    .type-chip {
        padding: 9px 18px;
        font-size: .9rem;
        font-weight: 600;
        font-family: var(--font-stack);
        color: var(--c-text-2);
        background: var(--c-bg);
        border: 1px solid var(--c-line-strong);
        border-radius: 999px;
        cursor: pointer;
        transition: border-color .2s, background .2s, color .2s;

        &:hover { border-color: var(--c-accent); }

        &.active {
            color: var(--c-on-accent);
            background: var(--c-accent);
            border-color: var(--c-accent);
        }
    }

    .actions {
        margin-top: 28px;
        display: flex;
        align-items: center;
        gap: 16px;
        flex-wrap: wrap;

        .privacy {
            color: var(--c-text-3);
            font-size: .82rem;

            a { color: var(--c-accent); }
        }
    }
}

// 成功态
.done {
    max-width: 520px;
    margin: 40px auto;
    padding: 56px 32px;
    text-align: center;
    border: 1px solid var(--c-line);
    border-radius: var(--r-lg);
    background: var(--c-surface);

    .ok {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 64px;
        height: 64px;
        font-size: 1.8rem;
        font-weight: 800;
        color: var(--c-on-accent);
        background: var(--c-accent);
        border-radius: 50%;
        box-shadow: var(--btn-shadow);
    }

    h2 {
        margin-top: 22px;
        font-size: 1.4rem;
        font-weight: 800;
    }

    p {
        margin-top: 12px;
        font-size: .95rem;
        line-height: 1.8;
        color: var(--c-text-2);
    }

    .acts {
        margin-top: 28px;
        display: flex;
        gap: 12px;
        justify-content: center;
        flex-wrap: wrap;
    }
}

.alt {
    margin-top: 28px;
    text-align: center;
    font-size: .92rem;
    color: var(--c-text-2);

    a {
        color: var(--c-accent);
        font-weight: 700;

        &:hover { text-decoration: underline; }
    }
}
</style>
