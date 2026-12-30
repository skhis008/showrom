<script setup lang="ts">
import { CarFront } from 'lucide-vue-next'
</script>

<template>
  <RouterLink to="/" class="group inline-flex items-center gap-2.5" aria-label="AutoPrime Showroom">
    <span
      class="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-crimson-500 to-crimson-700 shadow-[0_8px_24px_-8px_rgba(225,29,72,0.9)] ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105"
    >
      <CarFront :size="20" :stroke-width="2.2" class="text-white" />
    </span>
    <span class="font-display text-lg font-bold leading-none tracking-tight text-white">
      Auto<span class="text-gradient-crimson">Prime</span>
      <span
        class="mt-1 block text-[9px] font-semibold uppercase tracking-[0.3em] text-zinc-500"
        >Showroom</span
      >
    </span>
  </RouterLink>
</template>
