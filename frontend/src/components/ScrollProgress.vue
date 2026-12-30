<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { motion } from 'motion-v'

const progress = ref(0)

const update = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight
  progress.value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
}

onMounted(() => {
  window.addEventListener('scroll', update, { passive: true })
  window.addEventListener('resize', update)
  update()
})

onUnmounted(() => {
  window.removeEventListener('scroll', update)
  window.removeEventListener('resize', update)
})
</script>

<template>
  <motion.div
    class="fixed inset-x-0 top-0 z-[80] h-[2px] origin-left bg-gradient-to-r from-crimson-700 via-crimson-400 to-crimson-500"
    :animate="{ scaleX: progress }"
    :transition="{ type: 'spring', stiffness: 180, damping: 32, restDelta: 0.001 }"
  />
</template>
