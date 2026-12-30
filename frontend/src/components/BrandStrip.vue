<script setup lang="ts">
import { computed } from 'vue'
import { motion } from 'motion-v'
import { useMobilStore } from '../stores/mobil'

const store = useMobilStore()

const brandCounts = computed(() => {
  const map = new Map<string, number>()
  for (const mobil of store.items) {
    if (!mobil.brand) continue
    map.set(mobil.brand, (map.get(mobil.brand) || 0) + 1)
  }
  return [...map.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }))
})
</script>

<template>
  <section v-if="brandCounts.length" class="section-ink border-y border-white/10">
    <motion.div
      :initial="{ opacity: 0 }"
      :while-in-view="{ opacity: 1 }"
      :viewport="{ once: true, amount: 0.4 }"
      :transition="{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }"
      class="container-wide flex items-center gap-6 py-5 sm:gap-10"
    >
      <p class="shrink-0 font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">
        Merek
        <span class="ml-1 text-zinc-600">/ {{ String(brandCounts.length).padStart(2, '0') }}</span>
      </p>

      <div class="marquee relative min-w-0 flex-1 overflow-hidden">
        <div class="marquee-track flex w-max items-center">
          <template v-for="pass in 2" :key="pass">
            <template v-for="brand in brandCounts" :key="`${pass}-${brand.name}`">
              <span
                :aria-hidden="pass === 2"
                class="inline-flex shrink-0 items-baseline gap-1.5 px-5 transition-colors duration-300 hover:text-white"
              >
                <span class="font-display text-2xl text-zinc-300">{{ brand.name }}</span>
                <sup class="font-mono text-[9px] tracking-wide text-zinc-600">{{ brand.count }}</sup>
              </span>
              <span aria-hidden="true" class="font-display text-xl text-zinc-700">/</span>
            </template>
          </template>
        </div>
      </div>
    </motion.div>
  </section>
</template>

<style scoped>
.marquee {
  mask-image: linear-gradient(to right, transparent, black 6%, black 94%, transparent);
}

.marquee-track {
  animation: brandMarquee 38s linear infinite;
}

.marquee:hover .marquee-track {
  animation-play-state: paused;
}

@keyframes brandMarquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee-track {
    animation: none;
  }
}
</style>
