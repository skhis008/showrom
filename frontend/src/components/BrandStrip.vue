<script setup lang="ts">
import { computed } from 'vue'
import { motion } from 'motion-v'
import { CarFront } from 'lucide-vue-next'
import { useMobilStore } from '../stores/mobil'

const store = useMobilStore()

const brandCounts = computed(() => {
  const map = new Map()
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
  <section v-if="brandCounts.length" class="container-wide">
    <motion.div
      :initial="{ opacity: 0, y: 24 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :viewport="{ once: true, amount: 0.4 }"
      :transition="{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }"
      class="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:gap-6 sm:p-6"
    >
      <div class="shrink-0 sm:border-r sm:border-white/[0.07] sm:pr-6">
        <p class="text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
          Brand tersedia
        </p>
        <p class="mt-1 font-display text-sm font-semibold text-white">
          {{ brandCounts.length }} merek terpercaya
        </p>
      </div>

      <div class="marquee relative min-w-0 flex-1 overflow-hidden">
        <div class="marquee-track flex w-max items-center gap-2.5 py-1">
          <template v-for="pass in 2" :key="pass">
            <span
              v-for="brand in brandCounts"
              :key="`${pass}-${brand.name}`"
              :aria-hidden="pass === 2"
              class="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-zinc-300 transition-all duration-300 hover:border-crimson-500/40 hover:bg-crimson-600/10 hover:text-white"
            >
              <CarFront :size="14" class="text-crimson-400" />
              <span class="font-medium">{{ brand.name }}</span>
              <span
                class="rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-semibold text-zinc-400"
              >
                {{ brand.count }}
              </span>
            </span>
          </template>
        </div>
      </div>
    </motion.div>
  </section>
</template>

<style scoped>
.marquee {
  mask-image: linear-gradient(to right, transparent, black 7%, black 93%, transparent);
}

.marquee-track {
  animation: brandMarquee 30s linear infinite;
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
