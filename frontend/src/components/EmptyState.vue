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
  <div class="flex flex-col items-center justify-center border border-white/10 px-6 py-20 text-center">
    <div
      class="flex h-14 w-14 items-center justify-center border border-white/15 text-zinc-500"
    >
      <component :is="icon || SearchX" :size="24" />
    </div>
    <h3 class="mt-6 font-display text-2xl text-white">{{ title }}</h3>
    <p v-if="description" class="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">
      {{ description }}
    </p>
    <button v-if="actionLabel" type="button" class="btn-ghost mt-7" @click="$emit('action')">
      {{ actionLabel }}
    </button>
  </div>
</template>
