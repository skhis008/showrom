<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { motion } from 'motion-v'
import { ArrowUpRight, ImageOff } from 'lucide-vue-next'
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
    class="group relative cursor-pointer"
    tabindex="0"
    role="button"
    :aria-label="`Lihat detail ${mobil.nama}`"
    :while-hover="{ y: -4 }"
    :while-tap="{ scale: 0.99 }"
    :transition="{ type: 'spring', stiffness: 340, damping: 28 }"
    @click="emit('select', mobil)"
    @keydown.enter.prevent="emit('select', mobil)"
    @keydown.space.prevent="emit('select', mobil)"
  >
    <div class="relative aspect-[4/3] overflow-hidden border border-white/15 bg-ink-850 shadow-[4px_4px_0_rgba(244,239,230,0.12)]">
      <img
        v-if="showImage"
        :src="mobil.foto"
        :alt="mobil.nama"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
        @error="imgError = true"
      />
      <div
        v-else
        class="flex h-full w-full flex-col items-center justify-center gap-2 text-zinc-600"
      >
        <ImageOff :size="30" />
        <span class="font-mono text-[10px] uppercase tracking-[0.2em]">Foto belum tersedia</span>
      </div>

      <div class="absolute left-3 top-3">
        <StatusBadge :status="mobil.status" />
      </div>

      <span
        class="absolute right-3 top-3 border border-white/20 bg-ink-950/90 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-200"
      >
        {{ mobil.brand }}
      </span>
    </div>

    <div class="pt-4">
      <p class="font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-500">
        No. {{ String(mobil.id).padStart(3, '0') }} · {{ mobil.brand }} · {{ mobil.tahun }}
      </p>

      <div class="mt-2 flex items-start justify-between gap-4">
        <h3
          class="line-clamp-2 min-h-[2.6rem] font-display text-xl leading-[1.15] text-white transition-colors duration-300 group-hover:text-crimson-500 sm:text-[22px]"
        >
          {{ mobil.nama }}
        </h3>
        <ArrowUpRight
          :size="16"
          class="mt-1.5 shrink-0 text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-crimson-400"
        />
      </div>

      <p class="mt-1.5 font-display text-lg leading-none text-crimson-600">
        {{ formatRupiah(mobil.harga) }}
      </p>

      <div
        class="mt-4 grid grid-cols-2 gap-x-5 gap-y-1.5 border-t border-dotted border-white/30 pt-3 font-mono text-[10px] uppercase tracking-[0.06em]"
      >
        <div class="flex items-center justify-between gap-2">
          <span class="text-zinc-600">Trans</span>
          <span class="truncate text-zinc-300">{{ mobil.transmisi }}</span>
        </div>
        <div class="flex items-center justify-between gap-2">
          <span class="text-zinc-600">Bahan</span>
          <span class="truncate text-zinc-300">{{ mobil.bahan_bakar }}</span>
        </div>
        <div class="flex items-center justify-between gap-2">
          <span class="text-zinc-600">Jarak</span>
          <span class="truncate text-zinc-300">{{ formatKm(mobil.kilometer) }}</span>
        </div>
        <div class="flex items-center justify-between gap-2">
          <span class="text-zinc-600">Warna</span>
          <span class="truncate text-zinc-300">{{ mobil.warna || '—' }}</span>
        </div>
      </div>
    </div>
  </motion.article>
</template>
