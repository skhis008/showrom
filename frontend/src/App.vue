<script setup lang="ts">
import { AnimatePresence, motion } from 'motion-v'
import BackgroundDecor from './components/BackgroundDecor.vue'
import ScrollProgress from './components/ScrollProgress.vue'
import AppHeader from './components/AppHeader.vue'
import AppFooter from './components/AppFooter.vue'
import ToastContainer from './components/ToastContainer.vue'
</script>

<template>
  <div class="relative flex min-h-screen flex-col">
    <ScrollProgress />
    <BackgroundDecor />
    <AppHeader />
    <main class="flex-1">
      <RouterView v-slot="{ Component, route }">
        <AnimatePresence mode="wait">
          <motion.div
            :key="route.path"
            :initial="{ opacity: 0, y: 16 }"
            :animate="{ opacity: 1, y: 0 }"
            :exit="{ opacity: 0, y: -10 }"
            :transition="{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }"
          >
            <component :is="Component" />
          </motion.div>
        </AnimatePresence>
      </RouterView>
    </main>
    <AppFooter />
    <ToastContainer />
  </div>
</template>
