<template>
  <nav>
    <NavBar />
  </nav>
  <main>
    <!-- 路由切换过渡:轻淡入 -->
    <router-view v-slot="{ Component }">
      <transition name="Page" mode="out-in" appear>
        <component :is="Component" />
      </transition>
    </router-view>
  </main>
  <footer>
    <Foot />
  </footer>
  <Loading />
</template>
<script setup>
import NavBar from './components/NavBar.vue'
import Foot from './components/Foot.vue'
import Loading from './components/Loading.vue'
import './plugins/surprise.js'
</script>

<style lang="less">
// 路由页面切换动画(轻量淡入)
.Page-enter-active {
  transition: opacity .3s var(--ease);
}

.Page-leave-active {
  transition: opacity .2s ease;
}

.Page-enter-from {
  opacity: 0;
}

.Page-leave-to {
  opacity: 0;
}
</style>
