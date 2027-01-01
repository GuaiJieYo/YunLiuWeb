<template>
    <!-- 纯属整活 -->
    <div class="fullscreen">
        <transition name="Fade">
            <div v-show="load" class="video-wrap">
                <h1>你被骗了LOL</h1>
                <video ref="video" loop controls>
                    <source src="https://vdse.bdstatic.com/192d9a98d782d9c74c96f09db9378d93.mp4" type="video/mp4" />
                </video>
                <router-link to="/" class="exit-btn">退出</router-link>
            </div>
        </transition>
        <div class="ask" v-show="!load">
            <h1>是否查看惊喜?🤡</h1>
            <div class="actions">
                <button @click="enter" class="btn-primary">进入</button>
                <router-link to="/" class="btn-secondary">退出</router-link>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useToast } from 'vue-toast-notification'

const Toast = useToast({ position: 'top' })
const video = ref()
let load = ref(false)

function enter() {
    load.value = true
    video.value.play() // 播放视频
    document.title = '你被骗了LOL'
    Toast.success('你被骗了 LOL')
}
</script>

<style lang="less" scoped>
.fullscreen {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    background: var(--c-bg);
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;

    .video-wrap {
        position: relative;
        width: fit-content;
        text-align: center;

        h1 {
            margin: 0 0 16px;
            font-size: 1.9rem;
            font-weight: 700;
            color: var(--c-text);
        }

        video {
            max-width: 92vw;
            border-radius: var(--r-md);
            border: 1px solid var(--c-line);
        }

        .exit-btn {
            display: inline-block;
            margin-top: 18px;
            padding: 10px 28px;
            border-radius: var(--r-sm);
            border: 1px solid var(--c-line-strong);
            background: var(--c-surface);
            color: var(--c-text);
            font-size: .98rem;
            transition: border-color .2s;

            &:hover { border-color: var(--c-accent); }
        }
    }

    .ask {
        text-align: center;

        h1 {
            font-size: 1.9rem;
            font-weight: 700;
            color: var(--c-text);
        }

        .actions {
            margin-top: 24px;
            display: flex;
            gap: 12px;
            justify-content: center;
        }
    }
}
</style>
