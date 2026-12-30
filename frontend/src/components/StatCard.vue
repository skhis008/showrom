<script setup lang="ts">
import { computed } from 'vue'
import type { Component } from 'vue'
import { motion } from 'motion-v'
import AnimatedNumber from './AnimatedNumber.vue'

type ToneName = 'crimson' | 'emerald' | 'red' | 'amber' | 'sky'

const props = withDefaults(
  defineProps<{
    label: string
    value: string | number
    hint?: string
    icon: Component
    tone?: ToneName
  }>(),
  { hint: '', tone: 'crimson' },
)

const tones = {
  crimson: {
    iconBox: 'border-crimson-500/30 text-crimson-400',
    accent: 'bg-crimson-500',
  },
  emerald: {
    iconBox: 'border-emerald-500/30 text-emerald-400',
    accent: 'bg-emerald-400',
  },
  red: {
    iconBox: 'border-red-500/30 text-red-400',
    accent: 'bg-red-500',
  },
  amber: {
    iconBox: 'border-amber-500/30 text-amber-400',
    accent: 'bg-amber-400',
  },
  sky: {
    iconBox: 'border-sky-500/30 text-sky-400',
    accent: 'bg-sky-400',
  },
}

const tone = computed(() => tones[props.tone] || tones.crimson)
</script>

<template>
  <motion.div
    class="card group relative overflow-hidden p-5 transition-colors duration-300 hover:border-white/20"
    :while-hover="{ y: -4 }"
    :transition="{ type: 'spring', stiffness: 300, damping: 24 }"
  >
    <div class="flex items-start justify-between gap-4">
      <p class="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
        {{ label }}
      </p>
      <span
        class="flex h-9 w-9 shrink-0 items-center justify-center border"
        :class="tone.iconBox"
      >
        <component :is="icon" :size="16" />
      </span>
    </div>
    <p
      class="mt-5 truncate font-display text-4xl leading-none text-white sm:text-[40px]"
      :title="String(value)"
    >
      <AnimatedNumber v-if="typeof value === 'number'" :value="value" />
      <template v-else>{{ value }}</template>
    </p>
    <p v-if="hint" class="mt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500">
      {{ hint }}
    </p>
    <span class="absolute inset-x-0 bottom-0 h-px" :class="tone.accent" />
  </motion.div>
</template>
