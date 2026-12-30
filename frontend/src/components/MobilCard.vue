<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { motion } from 'motion-v'
import { ArrowUpRight, CalendarDays, Cog, Fuel, Gauge, ImageOff } from 'lucide-vue-next'
import { formatKm, formatRupiah } from '../utils/format'
import StatusBadge from './StatusBadge.vue'

const props = defineProps({
  mobil: { type: Object, required: true },
})

const emit = defineEmits(['select'])

const imgError = ref(false)
const showImage = computed(() => Boolean(props.mobil?.foto) && !imgError.value)

watch(
  () => props.mobil?.foto,
  () => {
    imgError.value = false
  },
)
</script>

<template>
  <motion.article
    class="card group relative cursor-pointer overflow-hidden transition-shadow duration-500 hover:border-white/15 hover:shadow-[0_30px_60px_-30px_rgba(225,29,72,0.45)]"
    tabindex="0"
    role="button"
    :aria-label="`Lihat detail ${mobil.nama}`"
    :while-hover="{ y: -8 }"
    :while-tap="{ scale: 0.985 }"
    :transition="{ type: 'spring', stiffness: 320, damping: 24 }"
    @click="emit('select', mobil)"
    @keydown.enter.prevent="emit('select', mobil)"
    @keydown.space.prevent="emit('select', mobil)"
  >
    <div class="relative aspect-video overflow-hidden bg-ink-900">
      <img
        v-if="showImage"
        :src="mobil.foto"
        :alt="mobil.nama"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]"
        @error="imgError = true"
      />
      <div
        v-else
        class="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-ink-800 to-ink-900 text-zinc-600"
      >
        <ImageOff :size="34" />
        <span class="text-[11px] uppercase tracking-widest">Foto belum tersedia</span>
      </div>

      <div class="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />
      <div
        class="pointer-events-none absolute inset-0 bg-gradient-to-tr from-crimson-600/15 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div class="absolute left-3 top-3">
        <StatusBadge :status="mobil.status" />
      </div>

      <span
        class="absolute right-3 top-3 inline-flex items-center rounded-full border border-white/10 bg-ink-950/70 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-200 backdrop-blur-md"
      >
        {{ mobil.brand }}
      </span>

      <div class="absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
        <div>
          <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">Harga</p>
          <p class="font-display text-lg font-bold leading-tight text-white">
            {{ formatRupiah(mobil.harga) }}
          </p>
        </div>
        <span
          class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:border-crimson-500 group-hover:bg-crimson-600"
        >
          <ArrowUpRight :size="16" />
        </span>
      </div>
    </div>

    <div class="p-4 sm:p-5">
      <div class="flex items-start justify-between gap-3">
        <h3 class="line-clamp-1 font-display text-base font-semibold text-white">
          {{ mobil.nama }}
        </h3>
        <span
          class="shrink-0 rounded-lg border border-white/10 bg-white/[0.03] px-2 py-1 text-[11px] font-medium text-zinc-300"
        >
          {{ mobil.tahun }}
        </span>
      </div>

      <div class="mt-4 grid grid-cols-2 gap-x-3 gap-y-2.5 text-xs text-zinc-400">
        <div class="flex items-center gap-2">
          <Cog :size="14" class="shrink-0 text-crimson-400" />
          <span class="truncate">{{ mobil.transmisi }}</span>
        </div>
        <div class="flex items-center gap-2">
          <Fuel :size="14" class="shrink-0 text-crimson-400" />
          <span class="truncate">{{ mobil.bahan_bakar }}</span>
        </div>
        <div class="flex items-center gap-2">
          <Gauge :size="14" class="shrink-0 text-crimson-400" />
          <span class="truncate">{{ formatKm(mobil.kilometer) }}</span>
        </div>
        <div class="flex items-center gap-2">
          <CalendarDays :size="14" class="shrink-0 text-crimson-400" />
          <span class="truncate">{{ mobil.warna || '-' }}</span>
        </div>
      </div>
    </div>
  </motion.article>
</template>
