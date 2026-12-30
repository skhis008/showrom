<script setup lang="ts">
import { SearchX } from 'lucide-vue-next'

defineProps({
  title: { type: String, default: 'Tidak ada data' },
  description: { type: String, default: '' },
  icon: { type: [Object, Function], default: null },
  actionLabel: { type: String, default: '' },
})

defineEmits(['action'])
</script>

<template>
  <div class="card flex flex-col items-center justify-center px-6 py-16 text-center">
    <div
      class="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-500"
    >
      <component :is="icon || SearchX" :size="28" />
    </div>
    <h3 class="mt-5 font-display text-lg font-semibold text-white">{{ title }}</h3>
    <p v-if="description" class="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
      {{ description }}
    </p>
    <button v-if="actionLabel" type="button" class="btn-ghost mt-6" @click="$emit('action')">
      {{ actionLabel }}
    </button>
  </div>
</template>
