<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'

const props = defineProps({
  value: { type: Number, default: 0 },
  duration: { type: Number, default: 1400 },
})

const displayed = ref(0)
let frame: number | null = null

const easeOutExpo = (t: number): number => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

const run = (from: number, to: number): void => {
  if (frame) cancelAnimationFrame(frame)
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    displayed.value = to
    return
  }
  const start = performance.now()
  const tick = (now: number): void => {
    const t = Math.min(1, (now - start) / props.duration)
    displayed.value = Math.round(from + (to - from) * easeOutExpo(t))
    if (t < 1) frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
}

onMounted(() => run(0, props.value))

watch(
  () => props.value,
  (next, prev) => run(prev ?? 0, next),
)

onUnmounted(() => {
  if (frame) cancelAnimationFrame(frame)
})
</script>

<template>
  <span>{{ displayed.toLocaleString('id-ID') }}</span>
</template>
