<script setup lang="ts">
import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-vue-next'
import { useToastStore } from '../stores/toast'

const toast = useToastStore()

const config = {
  success: {
    icon: CheckCircle2,
    ring: 'ring-emerald-500/25',
    iconColor: 'text-emerald-400',
    bar: 'bg-emerald-400',
  },
  error: {
    icon: AlertTriangle,
    ring: 'ring-red-500/25',
    iconColor: 'text-red-400',
    bar: 'bg-red-400',
  },
  info: {
    icon: Info,
    ring: 'ring-sky-500/25',
    iconColor: 'text-sky-400',
    bar: 'bg-sky-400',
  },
}
</script>

<template>
  <TransitionGroup
    name="toast"
    tag="div"
    class="pointer-events-none fixed right-4 top-20 z-[70] flex w-[min(92vw,22rem)] flex-col gap-3"
  >
    <div
      v-for="item in toast.items"
      :key="item.id"
      class="card pointer-events-auto relative overflow-hidden bg-ink-900/95 p-4 shadow-2xl ring-1"
      :class="config[item.type]?.ring || config.info.ring"
    >
      <div class="flex items-start gap-3">
        <component
          :is="config[item.type]?.icon || Info"
          :size="18"
          class="mt-0.5 shrink-0"
          :class="config[item.type]?.iconColor || 'text-sky-400'"
        />
        <div class="min-w-0 flex-1">
          <p v-if="item.title" class="text-sm font-semibold text-white">{{ item.title }}</p>
          <p class="mt-0.5 text-sm leading-snug text-zinc-400">{{ item.message }}</p>
        </div>
        <button
          type="button"
          class="shrink-0 rounded-md p-1 text-zinc-500 transition hover:bg-white/5 hover:text-white"
          aria-label="Tutup notifikasi"
          @click="toast.remove(item.id)"
        >
          <X :size="14" />
        </button>
      </div>
      <span
        class="absolute bottom-0 left-0 h-0.5 w-full opacity-60"
        :class="config[item.type]?.bar || 'bg-sky-400'"
      />
    </div>
  </TransitionGroup>
</template>
