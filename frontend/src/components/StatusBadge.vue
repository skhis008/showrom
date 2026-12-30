<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps({
  status: { type: String, default: 'tersedia' },
  size: { type: String, default: 'sm' },
})

const isAvailable = computed(() => props.status === 'tersedia')
</script>

<template>
  <span
    class="inline-flex items-center gap-2 border border-white/20 bg-ink-950/90 px-2 py-1 font-mono font-medium uppercase tracking-[0.18em] text-white"
    :class="size === 'sm' ? 'text-[9px]' : 'text-[10px]'"
  >
    <span class="relative flex h-1.5 w-1.5">
      <span
        v-if="isAvailable"
        class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60"
      />
      <span
        class="relative inline-flex h-1.5 w-1.5 rounded-full"
        :class="isAvailable ? 'bg-emerald-400' : 'bg-red-500'"
      />
    </span>
    {{ isAvailable ? 'Tersedia' : 'Terjual' }}
  </span>
</template>
