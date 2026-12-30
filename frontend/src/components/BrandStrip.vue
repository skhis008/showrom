<script setup>
import { computed } from 'vue'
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
    <div
      v-reveal
      class="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6"
    >
      <div class="shrink-0">
        <p class="text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
          Brand tersedia
        </p>
        <p class="mt-1 font-display text-sm font-semibold text-white">
          {{ brandCounts.length }} merek terpercaya
        </p>
      </div>

      <div class="flex flex-wrap items-center gap-2">
        <span
          v-for="brand in brandCounts"
          :key="brand.name"
          class="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 text-sm text-zinc-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-crimson-500/40 hover:bg-crimson-600/10 hover:text-white"
        >
          <CarFront :size="14" class="text-crimson-400" />
          <span class="font-medium">{{ brand.name }}</span>
          <span class="rounded-md bg-white/[0.06] px-1.5 py-0.5 text-[10px] font-semibold text-zinc-400">
            {{ brand.count }}
          </span>
        </span>
      </div>
    </div>
  </section>
</template>
