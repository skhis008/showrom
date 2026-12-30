<script setup lang="ts">
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { AnimatePresence, motion } from 'motion-v'
import {
  CalendarDays,
  Cog,
  Fuel,
  Gauge,
  ImageOff,
  MessageCircle,
  Palette,
  Tag,
  X,
} from 'lucide-vue-next'
import { formatKm, formatRupiah } from '../utils/format'
import type { Mobil } from '../types/mobil'
import StatusBadge from './StatusBadge.vue'

const props = withDefaults(defineProps<{ mobil?: Mobil | null }>(), { mobil: null })

const emit = defineEmits(['close'])

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const panelVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1 },
}

const imgError = ref(false)
const showImage = computed(() => Boolean(props.mobil?.foto) && !imgError.value)

watch(
  () => props.mobil?.foto,
  () => {
    imgError.value = false
  },
)

const waLink = computed(() => {
  const nama = props.mobil?.nama || 'unit ini'
  return `https://wa.me/6281234567890?text=${encodeURIComponent(
    `Halo AutoPrime Showroom, saya tertarik dengan ${nama}.`,
  )}`
})

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'Escape') emit('close')
}

watch(
  () => props.mobil,
  (value) => {
    if (value) {
      document.body.style.overflow = 'hidden'
      window.addEventListener('keydown', onKeydown)
    } else {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeydown)
    }
  },
)

onBeforeUnmount(() => {
  document.body.style.overflow = ''
  window.removeEventListener('keydown', onKeydown)
})

const specs = computed(() => {
  const m = props.mobil
  if (!m) return []
  return [
    { label: 'Tahun', value: m.tahun, icon: CalendarDays },
    { label: 'Transmisi', value: m.transmisi, icon: Cog },
    { label: 'Bahan Bakar', value: m.bahan_bakar, icon: Fuel },
    { label: 'Kilometer', value: formatKm(m.kilometer), icon: Gauge },
    { label: 'Warna', value: m.warna || '-', icon: Palette },
    { label: 'Plat Nomor', value: m.plat_nomor || '-', icon: Tag },
  ]
})
</script>

<template>
  <Teleport to="body">
    <AnimatePresence>
      <motion.div
        v-if="mobil"
        key="detail-modal"
        class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        :aria-label="`Detail ${mobil.nama}`"
        :variants="overlayVariants"
        initial="hidden"
        animate="visible"
        exit="hidden"
        :transition="{ duration: 0.25 }"
      >
        <div class="absolute inset-0 bg-black/75 backdrop-blur-md" @click="emit('close')" />

        <motion.div
          class="modal-panel relative z-10 grid max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/10 bg-ink-900/95 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)] md:grid-cols-[1.05fr_1fr] md:overflow-hidden"
          :variants="panelVariants"
          :transition="{ type: 'spring', stiffness: 300, damping: 28 }"
        >
          <button
            type="button"
            class="absolute right-4 top-4 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-ink-950/70 text-zinc-300 backdrop-blur-md transition hover:bg-white/10 hover:text-white"
            aria-label="Tutup detail"
            @click="emit('close')"
          >
            <X :size="18" />
          </button>

          <div class="relative aspect-[4/3] overflow-hidden bg-ink-950 md:aspect-auto md:min-h-[580px]">
            <img
              v-if="showImage"
              :src="mobil.foto || undefined"
              :alt="mobil.nama"
              class="absolute inset-0 h-full w-full object-cover"
              @error="imgError = true"
            />
            <div
              v-else
              class="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-ink-800 to-ink-950 text-zinc-600"
            >
              <ImageOff :size="40" />
              <span class="text-[11px] uppercase tracking-widest">Foto belum tersedia</span>
            </div>

            <div class="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-transparent" />

            <div class="absolute left-4 top-4 flex items-center gap-2">
              <StatusBadge :status="mobil.status" size="md" />
            </div>

            <div class="absolute inset-x-5 bottom-5">
              <p class="text-[10px] font-semibold uppercase tracking-[0.24em] text-crimson-300">
                {{ mobil.brand }}
              </p>
              <p class="mt-1 font-display text-lg font-semibold text-white">{{ mobil.nama }}</p>
            </div>
          </div>

          <div class="flex flex-col p-6 sm:p-8 md:max-h-[92vh] md:overflow-y-auto">
            <span class="eyebrow w-fit">{{ mobil.brand }}</span>
            <h2 class="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {{ mobil.nama }}
            </h2>

            <div class="mt-3 flex flex-wrap items-center gap-2">
              <span class="chip">
                <CalendarDays :size="13" class="text-crimson-400" />
                {{ mobil.tahun }}
              </span>
              <span class="chip">
                <Cog :size="13" class="text-crimson-400" />
                {{ mobil.transmisi }}
              </span>
              <span class="chip">
                <Fuel :size="13" class="text-crimson-400" />
                {{ mobil.bahan_bakar }}
              </span>
            </div>

            <div
              class="mt-6 rounded-2xl border border-crimson-500/20 bg-gradient-to-r from-crimson-600/15 to-transparent p-5"
            >
              <p class="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
                Harga
              </p>
              <p class="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                {{ formatRupiah(mobil.harga) }}
              </p>
              <p class="mt-1 text-xs text-zinc-500">Harga dapat berubah sewaktu-waktu.</p>
            </div>

            <p class="mt-6 text-sm leading-relaxed text-zinc-400">
              {{
                mobil.deskripsi ||
                'Belum ada deskripsi untuk unit ini. Silakan hubungi tim kami untuk informasi lebih lanjut.'
              }}
            </p>

            <div class="mt-6">
              <h3 class="font-display text-sm font-semibold text-white">Spesifikasi</h3>
              <div class="mt-3 grid grid-cols-2 gap-2.5">
                <motion.div
                  v-for="(spec, index) in specs"
                  :key="spec.label"
                  class="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3.5"
                  :initial="{ opacity: 0, y: 14 }"
                  :animate="{ opacity: 1, y: 0 }"
                  :transition="{ duration: 0.35, delay: 0.08 + index * 0.05, ease: [0.16, 1, 0.3, 1] }"
                >
                  <div class="flex items-center gap-2 text-[11px] uppercase tracking-wider text-zinc-500">
                    <component :is="spec.icon" :size="13" class="text-crimson-400" />
                    {{ spec.label }}
                  </div>
                  <p class="mt-1.5 truncate text-sm font-semibold text-zinc-100">
                    {{ spec.value }}
                  </p>
                </motion.div>
              </div>
            </div>

            <div class="mt-7 flex flex-col gap-3 sm:flex-row">
              <a :href="waLink" target="_blank" rel="noopener" class="btn-primary flex-1">
                <MessageCircle :size="16" />
                Hubungi Sales
              </a>
              <button type="button" class="btn-ghost sm:flex-1" @click="emit('close')">
                Tutup
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  </Teleport>
</template>
