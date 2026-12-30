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
    class="inline-flex items-center gap-1.5 rounded-full border font-semibold backdrop-blur-md"
    :class="[
      isAvailable
        ? 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300'
        : 'border-red-400/30 bg-red-500/15 text-red-300',
      size === 'sm' ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs',
    ]"
  >
    <span
      class="h-1.5 w-1.5 rounded-full"
      :class="
        isAvailable
          ? 'bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]'
          : 'bg-red-400 shadow-[0_0_8px_2px_rgba(248,113,113,0.6)]'
      "
    />
    {{ isAvailable ? 'Tersedia' : 'Terjual' }}
  </span>
</template>
