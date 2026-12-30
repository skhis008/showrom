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
    iconBox: 'border-crimson-500/25 bg-crimson-600/15 text-crimson-300',
    glow: 'bg-crimson-600/20',
    accent: 'from-crimson-500 to-crimson-700',
  },
  emerald: {
    iconBox: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-300',
    glow: 'bg-emerald-500/15',
    accent: 'from-emerald-400 to-emerald-600',
  },
  red: {
    iconBox: 'border-red-500/25 bg-red-500/10 text-red-300',
    glow: 'bg-red-500/15',
    accent: 'from-red-400 to-red-600',
  },
  amber: {
    iconBox: 'border-amber-500/25 bg-amber-500/10 text-amber-300',
    glow: 'bg-amber-500/15',
    accent: 'from-amber-400 to-amber-600',
  },
  sky: {
    iconBox: 'border-sky-500/25 bg-sky-500/10 text-sky-300',
    glow: 'bg-sky-500/15',
    accent: 'from-sky-400 to-sky-600',
  },
}

const tone = computed(() => tones[props.tone] || tones.crimson)
</script>

<template>
  <motion.div
    class="card group relative overflow-hidden p-5 transition-colors duration-500 hover:border-white/15"
    :while-hover="{ y: -6 }"
    :transition="{ type: 'spring', stiffness: 300, damping: 22 }"
  >
    <div
      class="pointer-events-none absolute -right-8 -top-10 h-28 w-28 rounded-full blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      :class="[tone.glow, 'opacity-60']"
    />
    <div class="relative flex items-start justify-between gap-4">
      <div class="min-w-0">
        <p class="text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
          {{ label }}
        </p>
        <p
          class="mt-2 truncate font-display text-2xl font-bold tracking-tight text-white sm:text-[26px]"
          :title="String(value)"
        >
          <AnimatedNumber v-if="typeof value === 'number'" :value="value" />
          <template v-else>{{ value }}</template>
        </p>
        <p v-if="hint" class="mt-1.5 text-xs text-zinc-500">{{ hint }}</p>
      </div>
      <span
        class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border"
        :class="tone.iconBox"
      >
        <component :is="icon" :size="20" />
      </span>
    </div>
    <span
      class="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r opacity-70"
      :class="tone.accent"
    />
  </motion.div>
</template>
