/*
 *  v-reveal 滚动渐入指令
 *  用法: v-reveal            默认上移渐入
 *        v-reveal="'left'"   左侧滑入 ('left' | 'right' | 'zoom')
 *        v-reveal="{ type: 'zoom', delay: 150 }"  带交错延迟
 */

const revealDirective = {
    mounted(el, binding) {
        // 解析参数
        let type = ''
        let delay = 0
        const arg = binding.value
        if (typeof arg === 'string') {
            type = arg
        } else if (arg && typeof arg === 'object') {
            type = arg.type || ''
            delay = arg.delay || 0
        }

        const valid = ['left', 'right', 'zoom']
        el.classList.add('reveal')
        if (valid.includes(type)) el.classList.add(`reveal-${type}`)
        if (delay) el.style.transitionDelay = `${delay}ms`

        // 进入视口后触发渐入，一次性
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    el.classList.add('reveal-visible')
                    io.unobserve(el)
                }
            })
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })

        io.observe(el)
        // 组件卸载时自动断开监听
        el.__revealIO = io
    },
    unmounted(el) {
        el.__revealIO && el.__revealIO.disconnect()
    }
}

export default revealDirective
