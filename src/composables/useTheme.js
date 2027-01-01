/*
 *  明暗主题切换(单例)
 *  - localStorage 持久化, 无记录时跟随系统偏好
 *  - 切换时给 <html> 加 .theme-fade, 350ms 内所有颜色平滑过渡
 */
import { ref } from 'vue'

const THEME_KEY = 'yl-theme'

// 'dark' | 'light'
const theme = ref('dark')

function apply(t) {
    document.documentElement.classList.toggle('light', t === 'light')
    // 同步浏览器顶栏颜色
    const meta = document.querySelector('meta[name="theme-color"]')
    if (meta) meta.setAttribute('content', t === 'light' ? '#faf7f1' : '#0e0b08')
}

function initTheme() {
    let saved = null
    try { saved = localStorage.getItem(THEME_KEY) } catch (e) { /* 忽略隐私模式 */ }
    if (saved !== 'dark' && saved !== 'light') {
        saved = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
            ? 'light' : 'dark'
    }
    theme.value = saved
    apply(saved)
}

function toggleTheme() {
    // 颜色过渡只在切换瞬间开启, 不干扰日常动画
    const root = document.documentElement
    root.classList.add('theme-fade')
    setTimeout(() => root.classList.remove('theme-fade'), 360)

    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    try { localStorage.setItem(THEME_KEY, theme.value) } catch (e) { /* 忽略 */ }
    apply(theme.value)
}

// 系统主题变化时动态跟随(仅当用户未手动选择过主题时): 明系统→明, 暗系统→暗
const mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null
const onSysChange = e => {
    let saved = null
    try { saved = localStorage.getItem(THEME_KEY) } catch (err) { /* 忽略隐私模式 */ }
    if (saved !== 'dark' && saved !== 'light') {
        theme.value = e.matches ? 'light' : 'dark'
        apply(theme.value)
    }
}
if (mq) {
    if (mq.addEventListener) mq.addEventListener('change', onSysChange)
    else if (mq.addListener) mq.addListener(onSysChange) // 兼容旧版 Safari
}

export { theme, initTheme, toggleTheme }
