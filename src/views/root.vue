<template>
    <div class="page-root">
        <Hero />
        <Announcement />
        <Features />
        <Lore />
        <Longyuan />
        <Team />
        <Join />
        <BackToTop />
    </div>
</template>

<script setup>
import Hero from '../components/root-slide.vue'
import Announcement from '../components/Announcement.vue'
import Features from '../components/root-features.vue'
import Lore from '../components/root-lore.vue'
import Longyuan from '../components/root-longyuan.vue'
import Team from '../components/root-team.vue'
import Join from '../components/root-join.vue'
import BackToTop from '../components/BackToTop.vue'
</script>
