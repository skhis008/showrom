<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { AnimatePresence, motion } from 'motion-v'
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  RefreshCw,
  Search,
} from 'lucide-vue-next'
import { useMobilStore } from '../stores/mobil'
import type { Mobil } from '../types/mobil'
import BrandStrip from '../components/BrandStrip.vue'
import FilterBar from '../components/FilterBar.vue'
import MobilCard from '../components/MobilCard.vue'
import MobilDetailModal from '../components/MobilDetailModal.vue'
import Pagination from '../components/Pagination.vue'
import SkeletonCard from '../components/SkeletonCard.vue'
import EmptyState from '../components/EmptyState.vue'
import FeatureHighlights from '../components/FeatureHighlights.vue'
import TestimonialsSection from '../components/TestimonialsSection.vue'
import FaqSection from '../components/FaqSection.vue'
import CtaBanner from '../components/CtaBanner.vue'
import AnimatedNumber from '../components/AnimatedNumber.vue'

const store = useMobilStore()
const selected = ref<Mobil | null>(null)
const collectionEl = ref<HTMLElement | null>(null)

store.fetchMobils()

const waLink =
  'https://wa.me/6281234567890?text=' +
  encodeURIComponent('Halo AutoPrime Showroom, saya ingin konsultasi mencari mobil.')

const heroSlides = [
  {
    label: 'Sport & Premium',
    src: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=2200&q=80',
  },
  {
    label: 'Sedan Eksekutif',
    src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=2200&q=80',
  },
  {
    label: 'Gran Turismo',
    src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2200&q=80',
  },
]

const pad = (value: number): string => String(value + 1).padStart(2, '0')

const heroIndex = ref(0)
let heroTimer: ReturnType<typeof setInterval> | undefined

const startHeroTimer = () => {
  clearInterval(heroTimer)
  heroTimer = setInterval(() => {
    heroIndex.value = (heroIndex.value + 1) % heroSlides.length
  }, 6000)
}

const selectHero = (index: number): void => {
  heroIndex.value = index
  startHeroTimer()
}

onMounted(startHeroTimer)

onUnmounted(() => {
  clearInterval(heroTimer)
})

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

const onSearchInput = (event: Event): void => {
  store.setFilter('search', (event.target as HTMLInputElement).value)
}

const rangeStart = computed<number>(() => {
  if (!store.sorted.length) return 0
  return (Math.min(store.page, store.totalPages) - 1) * store.perPage + 1
})

const rangeEnd = computed(() =>
  Math.min(Math.min(store.page, store.totalPages) * store.perPage, store.sorted.length),
)

const scrollToCollection = () => {
  collectionEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const onPageChange = (page: number): void => {
  store.setPage(page)
  scrollToCollection()
}

const emptyAction = (): void => {
  if (store.activeFilterCount > 0) store.resetFilters()
  else store.fetchMobils(true)
}

const emptyTitle = computed<string>(() =>
  store.activeFilterCount > 0 ? 'Tidak ada mobil yang cocok' : 'Belum ada unit mobil',
)

const emptyDescription = computed<string>(() =>
  store.activeFilterCount > 0
    ? 'Coba ubah kata kunci atau longgarkan filter pencarian agar lebih banyak unit yang tampil.'
    : 'Katalog masih kosong. Tambahkan unit baru melalui dashboard admin.',
)

const emptyActionLabel = computed<string>(() =>
  store.activeFilterCount > 0 ? 'Reset Filter' : 'Muat Ulang',
)
</script>

<template>
  <div>
    <section class="relative flex min-h-[94svh] flex-col overflow-hidden border-b border-white/10">
      <div class="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.img
            :key="heroIndex"
            :src="heroSlides[heroIndex].src"
            :alt="`Mobil ${heroSlides[heroIndex].label} — AutoPrime Showroom`"
            class="absolute inset-0 h-full w-full object-cover"
            :initial="{ opacity: 0, scale: 1.06 }"
            :animate="{ opacity: 1, scale: 1 }"
            :exit="{ opacity: 0 }"
            :transition="{ duration: 1.2, ease }"
          />
        </AnimatePresence>
        <div class="absolute inset-0 bg-gradient-to-r from-ink-950 via-ink-950/80 to-ink-950/20" />
        <div class="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/10 to-ink-950/70" />
      </div>

      <div class="container-wide relative z-10 flex flex-1 flex-col justify-end pb-10 pt-32 sm:pb-14 sm:pt-36">
        <motion.div
          class="flex items-center justify-between gap-4 border-b border-white/15 pb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-400"
          :initial="{ opacity: 0, y: -12 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.6, ease }"
        >
          <span>AutoPrime Showroom — Est. 2012</span>
          <span class="hidden sm:inline">Jakarta, Indonesia</span>
        </motion.div>

        <div class="mt-10 max-w-5xl sm:mt-14">
          <motion.h1
            class="font-display text-[clamp(2.4rem,7.4vw,6.4rem)] leading-[0.95] tracking-[-0.03em] text-white"
            :initial="{ opacity: 0, y: 36 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.9, delay: 0.1, ease }"
          >
            Mobil impian,
            <br />
            <em class="italic text-crimson-400">tanpa kompromi.</em>
          </motion.h1>

          <motion.p
            class="mt-6 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base"
            :initial="{ opacity: 0, y: 24 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.8, delay: 0.22, ease }"
          >
            Koleksi mobil terkurasi dari merek terpercaya. Harga transparan, unit terinspeksi
            150 titik, dan proses kepemilikan yang tenang dari awal hingga serah terima.
          </motion.p>

          <motion.form
            class="mt-8 flex max-w-md items-center gap-4 border-b border-white/30 pb-1 transition-colors focus-within:border-crimson-400"
            role="search"
            :initial="{ opacity: 0, y: 20 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.8, delay: 0.32, ease }"
            @submit.prevent="scrollToCollection"
          >
            <Search :size="17" class="shrink-0 text-zinc-400" />
            <input
              type="search"
              class="min-w-0 flex-1 bg-transparent py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              placeholder="Cari Avanza, Innova, Honda…"
              aria-label="Cari mobil di katalog"
              :value="store.filters.search"
              @input="onSearchInput"
            />
            <button
              type="submit"
              class="shrink-0 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-white transition-colors hover:text-crimson-400"
            >
              Cari
            </button>
          </motion.form>

          <motion.div
            class="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4"
            :initial="{ opacity: 0, y: 20 }"
            :animate="{ opacity: 1, y: 0 }"
            :transition="{ duration: 0.8, delay: 0.4, ease }"
          >
            <motion.button
              type="button"
              class="btn-primary"
              :while-hover="{ x: 4 }"
              :while-tap="{ scale: 0.98 }"
              :transition="{ type: 'spring', stiffness: 360, damping: 24 }"
              @click="scrollToCollection"
            >
              Jelajahi Koleksi
              <ArrowRight :size="15" />
            </motion.button>
            <a
              :href="waLink"
              target="_blank"
              rel="noopener"
              class="group inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-300 transition-colors hover:text-white"
            >
              <MessageCircle :size="14" class="text-crimson-400" />
              Konsultasi via WhatsApp
              <ArrowUpRight
                :size="13"
                class="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </motion.div>
        </div>

        <motion.div
          class="mt-12 grid items-end gap-8 border-t border-white/15 pt-6 lg:grid-cols-12"
          :initial="{ opacity: 0, y: 24 }"
          :animate="{ opacity: 1, y: 0 }"
          :transition="{ duration: 0.8, delay: 0.5, ease }"
        >
          <div class="grid grid-cols-3 gap-6 sm:gap-10 lg:col-span-6">
            <div>
              <p class="font-display text-4xl leading-none text-white sm:text-5xl">
                <AnimatedNumber :value="store.stats.total" />
              </p>
              <p class="mt-2 font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-400 sm:text-[10px]">
                Unit terdaftar
              </p>
            </div>
            <div>
              <p class="font-display text-4xl leading-none text-white sm:text-5xl">
                <AnimatedNumber :value="store.stats.tersedia" />
              </p>
              <p class="mt-2 font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-400 sm:text-[10px]">
                Siap dibawa
              </p>
            </div>
            <div>
              <p class="font-display text-4xl leading-none text-white sm:text-5xl">
                <AnimatedNumber :value="store.stats.brandCount" />
              </p>
              <p class="mt-2 font-mono text-[9px] uppercase tracking-[0.22em] text-zinc-400 sm:text-[10px]">
                Merek resmi
              </p>
            </div>
          </div>

          <div class="lg:col-span-6 lg:flex lg:flex-col lg:items-end">
            <div class="flex w-full items-end justify-between gap-8 lg:w-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  :key="heroIndex"
                  :initial="{ opacity: 0, x: -14 }"
                  :animate="{ opacity: 1, x: 0 }"
                  :exit="{ opacity: 0, x: 10 }"
                  :transition="{ duration: 0.45, ease }"
                >
                  <p class="font-mono text-[9px] uppercase tracking-[0.24em] text-zinc-400">
                    Koleksi unggulan
                  </p>
                  <p class="mt-1 font-display text-2xl italic text-white sm:text-[28px]">
                    {{ heroSlides[heroIndex].label }}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div class="flex shrink-0 items-center gap-3">
                <button
                  v-for="(slide, i) in heroSlides"
                  :key="slide.label"
                  type="button"
                  class="border-b pb-1 font-mono text-[10px] tracking-[0.18em] transition-colors"
                  :class="
                    i === heroIndex
                      ? 'border-crimson-500 text-white'
                      : 'border-transparent text-zinc-500 hover:text-zinc-200'
                  "
                  :aria-label="`Tampilkan ${slide.label}`"
                  @click="selectHero(i)"
                >
                  {{ pad(i) }}
                </button>
              </div>
            </div>
            <div class="mt-4 h-px w-full overflow-hidden bg-white/15 lg:w-56">
              <motion.div
                :key="`progress-${heroIndex}`"
                class="h-full origin-left bg-crimson-500"
                :initial="{ scaleX: 0 }"
                :animate="{ scaleX: 1 }"
                :transition="{ duration: 6, ease: 'linear' }"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>

    <BrandStrip />

    <section id="koleksi" ref="collectionEl" class="container-wide scroll-mt-20 py-20 sm:py-24">
      <div class="mb-10 grid items-end gap-6 lg:grid-cols-12">
        <motion.div
          class="lg:col-span-7"
          :initial="{ opacity: 0, y: 26 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :viewport="{ once: true, amount: 0.5 }"
          :transition="{ duration: 0.7, ease }"
        >
          <span class="eyebrow">01 — Koleksi</span>
          <h2 class="mt-5 font-display text-4xl leading-[0.95] text-white sm:text-5xl lg:text-6xl">
            Unit pilihan,
            <br />
            <span class="italic text-zinc-400">siap dikendarai.</span>
          </h2>
        </motion.div>
        <motion.p
          class="text-sm leading-relaxed text-zinc-400 lg:col-span-5 lg:justify-self-end lg:text-right"
          :initial="{ opacity: 0, y: 20 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :viewport="{ once: true, amount: 0.5 }"
          :transition="{ duration: 0.7, delay: 0.1, ease }"
        >
          <template v-if="!store.loading && !store.error && store.sorted.length">
            Menampilkan {{ rangeStart }}–{{ rangeEnd }} dari {{ store.sorted.length }} unit
            <span v-if="store.activeFilterCount > 0">(difilter)</span>.
          </template>
          <template v-else>Jelajahi koleksi mobil terkurasi kami.</template>
        </motion.p>
      </div>

      <motion.div
        :initial="{ opacity: 0, y: 20 }"
        :while-in-view="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, amount: 0.3 }"
        :transition="{ duration: 0.6, delay: 0.08, ease }"
      >
        <FilterBar />
      </motion.div>

      <div class="mt-10">
        <div
          v-if="store.loading"
          class="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <SkeletonCard v-for="n in 8" :key="n" />
        </div>

        <div
          v-else-if="store.error"
          class="card flex flex-col items-center justify-center px-6 py-20 text-center"
        >
          <span
            class="flex h-14 w-14 items-center justify-center border border-red-500/30 text-red-400"
          >
            <AlertTriangle :size="24" />
          </span>
          <h3 class="mt-6 font-display text-2xl text-white">Gagal memuat data</h3>
          <p class="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">{{ store.error }}</p>
          <button type="button" class="btn-primary mt-7" @click="store.fetchMobils(true)">
            <RefreshCw :size="15" />
            Coba Lagi
          </button>
        </div>

        <EmptyState
          v-else-if="!store.sorted.length"
          :title="emptyTitle"
          :description="emptyDescription"
          :action-label="emptyActionLabel"
          @action="emptyAction"
        />

        <TransitionGroup
          v-else
          tag="div"
          name="list"
          class="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <MobilCard
            v-for="(mobil, index) in store.paged"
            :key="mobil.id"
            v-reveal="{ delay: (index % 8) * 55 }"
            :mobil="mobil"
            @select="selected = $event"
          />
        </TransitionGroup>
      </div>

      <div v-if="!store.loading && !store.error" class="mt-14">
        <Pagination
          :page="Math.min(store.page, store.totalPages)"
          :total-pages="store.totalPages"
          @update:page="onPageChange"
        />
      </div>
    </section>

    <FeatureHighlights />
    <TestimonialsSection />
    <FaqSection />
    <CtaBanner />

    <MobilDetailModal :mobil="selected" @close="selected = null" />
  </div>
</template>
