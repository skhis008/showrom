<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'motion-v'
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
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
    src: 'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1600&q=80',
  },
  {
    label: 'Sedan Eksekutif',
    src: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1600&q=80',
  },
  {
    label: 'Gran Turismo',
    src: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80',
  },
]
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

const tiltX = useMotionValue(0)
const tiltY = useMotionValue(0)
const rotateX = useSpring(useTransform(tiltY, [-0.5, 0.5], [5, -5]), {
  stiffness: 150,
  damping: 18,
})
const rotateY = useSpring(useTransform(tiltX, [-0.5, 0.5], [-7, 7]), {
  stiffness: 150,
  damping: 18,
})

const onStageMove = (event: MouseEvent): void => {
  const rect = (event.currentTarget as HTMLElement).getBoundingClientRect()
  tiltX.set((event.clientX - rect.left) / rect.width - 0.5)
  tiltY.set((event.clientY - rect.top) / rect.height - 0.5)
}

const onStageLeave = (): void => {
  tiltX.set(0)
  tiltY.set(0)
}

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
    <section class="relative overflow-hidden pb-14 pt-28 sm:pb-20 sm:pt-32 lg:pt-36">
      <div class="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          class="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_15%,transparent_72%)]"
        />
        <motion.div
          class="absolute left-1/2 top-[-10rem] h-[38rem] w-[38rem] -translate-x-1/2 rounded-full bg-crimson-600/20 blur-[140px]"
          :animate="{ opacity: [0.65, 1, 0.65], scale: [1, 1.08, 1] }"
          :transition="{ duration: 7, repeat: Infinity, ease: 'easeInOut' }"
        />
        <div
          class="absolute left-[4%] top-40 h-48 w-48 animate-float rounded-full bg-crimson-500/10 blur-3xl"
        />
        <div
          class="absolute right-[4%] top-24 h-60 w-60 animate-float-slow rounded-full bg-fuchsia-700/10 blur-3xl"
        />
      </div>

      <div class="container-wide relative">
        <div class="grid items-center gap-12 lg:grid-cols-[1.02fr_0.98fr] lg:gap-10">
          <div class="text-center lg:text-left">
            <motion.span
              class="eyebrow mx-auto w-fit lg:mx-0"
              :initial="{ opacity: 0, y: 16, scale: 0.94 }"
              :animate="{ opacity: 1, y: 0, scale: 1 }"
              :transition="{ duration: 0.6, ease }"
            >
              <Sparkles :size="13" />
              Showroom Mobil Premium
            </motion.span>

            <motion.h1
              class="mt-5 font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl xl:text-7xl"
              :initial="{ opacity: 0, y: 28 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ duration: 0.75, delay: 0.08, ease }"
            >
              Mobil Impian,
              <br />
              <span class="text-gradient-crimson">Siap Dikendarai.</span>
            </motion.h1>

            <motion.p
              class="mx-auto mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg lg:mx-0"
              :initial="{ opacity: 0, y: 22 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ duration: 0.7, delay: 0.18, ease }"
            >
              AutoPrime Showroom menghadirkan koleksi mobil terkurasi dari brand terpercaya —
              harga transparan, unit terinspeksi, dan proses kepemilikan yang cepat.
            </motion.p>

            <motion.form
              class="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-2xl border border-white/10 bg-ink-850/85 p-2 shadow-[0_24px_60px_-30px_rgba(225,29,72,0.55)] backdrop-blur-xl transition focus-within:border-crimson-500/50 lg:mx-0"
              role="search"
              :initial="{ opacity: 0, y: 22 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ duration: 0.7, delay: 0.28, ease }"
              @submit.prevent="scrollToCollection"
            >
              <Search :size="19" class="ml-3 shrink-0 text-zinc-500" />
              <input
                type="search"
                class="min-w-0 flex-1 bg-transparent px-2 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
                placeholder="Cari Avanza, Innova, Honda..."
                aria-label="Cari mobil di katalog"
                :value="store.filters.search"
                @input="onSearchInput"
              />
              <motion.button
                type="submit"
                class="btn-primary shrink-0 px-4 py-2.5 text-xs"
                :while-hover="{ scale: 1.04 }"
                :while-tap="{ scale: 0.96 }"
              >
                <Search :size="15" />
                <span class="hidden sm:inline">Cari</span>
              </motion.button>
            </motion.form>

            <motion.div
              class="mx-auto mt-5 flex max-w-xl flex-wrap items-center justify-center gap-3 lg:mx-0 lg:justify-start"
              :initial="{ opacity: 0, y: 22 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ duration: 0.7, delay: 0.36, ease }"
            >
              <motion.button
                type="button"
                class="btn-primary"
                :while-hover="{ scale: 1.04, y: -2 }"
                :while-tap="{ scale: 0.96 }"
                :transition="{ type: 'spring', stiffness: 400, damping: 22 }"
                @click="scrollToCollection"
              >
                Jelajahi Koleksi
                <ArrowRight :size="16" />
              </motion.button>
              <motion.a
                :href="waLink"
                target="_blank"
                rel="noopener"
                class="btn-ghost"
                :while-hover="{ scale: 1.04, y: -2 }"
                :while-tap="{ scale: 0.96 }"
                :transition="{ type: 'spring', stiffness: 400, damping: 22 }"
              >
                <MessageCircle :size="16" />
                Konsultasi Gratis
              </motion.a>
            </motion.div>

            <motion.div
              class="mx-auto mt-9 grid max-w-xl grid-cols-3 divide-x divide-white/10 rounded-2xl border border-white/10 bg-ink-850/70 py-4 backdrop-blur-xl lg:mx-0"
              :initial="{ opacity: 0, y: 22 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ duration: 0.7, delay: 0.46, ease }"
            >
              <div class="px-3 text-center lg:px-5 lg:text-left">
                <p class="font-display text-2xl font-bold text-white sm:text-3xl">
                  <AnimatedNumber :value="store.stats.total" />
                </p>
                <p
                  class="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500 sm:text-[11px]"
                >
                  Total Unit
                </p>
              </div>
              <div class="px-3 text-center lg:px-5 lg:text-left">
                <p class="font-display text-2xl font-bold text-emerald-400 sm:text-3xl">
                  <AnimatedNumber :value="store.stats.tersedia" />
                </p>
                <p
                  class="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500 sm:text-[11px]"
                >
                  Tersedia
                </p>
              </div>
              <div class="px-3 text-center lg:px-5 lg:text-left">
                <p class="font-display text-2xl font-bold text-white sm:text-3xl">
                  <AnimatedNumber :value="store.stats.brandCount" />
                </p>
                <p
                  class="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500 sm:text-[11px]"
                >
                  Brand
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            class="relative mx-auto w-full max-w-2xl lg:max-w-none"
            :initial="{ opacity: 0, y: 36, scale: 0.96 }"
            :animate="{ opacity: 1, y: 0, scale: 1 }"
            :transition="{ duration: 0.85, delay: 0.2, ease }"
            @mousemove="onStageMove"
            @mouseleave="onStageLeave"
          >
            <div
              class="pointer-events-none absolute -inset-8 rounded-[3rem] bg-gradient-to-tr from-crimson-600/25 via-crimson-500/5 to-transparent blur-2xl"
            />

            <div class="relative" style="perspective: 1400px">
              <motion.div
                class="relative overflow-hidden rounded-[2rem] border border-white/10 bg-ink-900 shadow-[0_50px_120px_-45px_rgba(225,29,72,0.7)]"
                :style="{ rotateX, rotateY, transformStyle: 'preserve-3d' }"
              >
                <div class="relative aspect-[16/10] w-full bg-ink-900 sm:aspect-[16/9]">
                  <AnimatePresence mode="wait">
                    <motion.img
                      :key="heroIndex"
                      :src="heroSlides[heroIndex].src"
                      :alt="`Mobil ${heroSlides[heroIndex].label} AutoPrime Showroom`"
                      class="absolute inset-0 h-full w-full object-cover"
                      :initial="{ opacity: 0, scale: 1.08 }"
                      :animate="{ opacity: 1, scale: 1 }"
                      :exit="{ opacity: 0, scale: 0.98 }"
                      :transition="{ duration: 0.8, ease }"
                    />
                  </AnimatePresence>
                  <div
                    class="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/20 to-ink-950/30"
                  />
                  <div
                    class="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink-950/50 via-transparent to-transparent"
                  />

                  <div class="absolute left-4 top-4 flex items-center gap-2">
                    <span
                      class="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-ink-950/60 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-100 backdrop-blur-md"
                    >
                      <span class="h-1.5 w-1.5 animate-pulse rounded-full bg-crimson-400" />
                      AutoPrime Showroom
                    </span>
                  </div>

                  <div
                    class="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 sm:inset-x-6 sm:bottom-6"
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        :key="heroIndex"
                        class="min-w-0"
                        :initial="{ opacity: 0, x: -18 }"
                        :animate="{ opacity: 1, x: 0 }"
                        :exit="{ opacity: 0, x: 14 }"
                        :transition="{ duration: 0.45, ease }"
                      >
                        <p
                          class="text-[10px] font-semibold uppercase tracking-[0.22em] text-crimson-300"
                        >
                          Koleksi Unggulan
                        </p>
                        <h2 class="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                          {{ heroSlides[heroIndex].label }}
                        </h2>
                        <p class="mt-1 hidden items-center gap-1.5 text-xs text-zinc-300 sm:flex">
                          <ShieldCheck :size="14" class="text-emerald-400" />
                          Inspeksi 150 titik • Garansi mesin
                        </p>
                      </motion.div>
                    </AnimatePresence>
                    <motion.button
                      type="button"
                      class="group inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-crimson-600 px-4 py-2.5 text-xs font-semibold text-white shadow-[0_14px_38px_-14px_rgba(225,29,72,0.9)] transition hover:bg-crimson-500"
                      :while-hover="{ scale: 1.05 }"
                      :while-tap="{ scale: 0.95 }"
                      @click="scrollToCollection"
                    >
                      Lihat Semua
                      <ArrowUpRight
                        :size="14"
                        class="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </motion.button>
                  </div>

                  <motion.div
                    :key="`progress-${heroIndex}`"
                    class="absolute inset-x-0 bottom-0 z-10 h-0.5 origin-left bg-gradient-to-r from-crimson-600 via-crimson-400 to-crimson-300"
                    :initial="{ scaleX: 0 }"
                    :animate="{ scaleX: 1 }"
                    :transition="{ duration: 6, ease: 'linear' }"
                  />
                </div>
              </motion.div>

              <motion.div
                class="absolute -left-5 top-1/2 hidden -translate-y-1/2 items-center gap-2.5 rounded-2xl border border-white/10 bg-ink-900/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:flex"
                :animate="{ y: [0, -10, 0] }"
                :transition="{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }"
              >
                <span
                  class="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                >
                  <ShieldCheck :size="17" />
                </span>
                <div>
                  <p class="text-xs font-semibold text-white">Inspeksi 150 Titik</p>
                  <p class="text-[10px] text-zinc-500">Unit terverifikasi</p>
                </div>
              </motion.div>

              <motion.div
                class="absolute -right-4 -top-5 hidden items-center gap-2.5 rounded-2xl border border-white/10 bg-ink-900/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:flex"
                :animate="{ y: [0, 9, 0] }"
                :transition="{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }"
              >
                <span
                  class="flex h-9 w-9 items-center justify-center rounded-xl border border-crimson-500/25 bg-crimson-600/10 text-crimson-300"
                >
                  <Star :size="17" />
                </span>
                <div>
                  <p class="text-xs font-semibold text-white">4.9/5 Rating</p>
                  <p class="text-[10px] text-zinc-500">500+ pelanggan</p>
                </div>
              </motion.div>
            </div>

            <div class="mt-5 flex items-center justify-between gap-4">
              <span class="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500">
                Galeri Showroom
              </span>
              <div class="flex items-center gap-2">
                <motion.button
                  v-for="(slide, i) in heroSlides"
                  :key="slide.label"
                  type="button"
                  class="relative h-14 w-20 overflow-hidden rounded-xl border transition sm:h-16 sm:w-24"
                  :class="
                    i === heroIndex
                      ? 'border-crimson-500 ring-2 ring-crimson-500/30'
                      : 'border-white/10 opacity-60 hover:opacity-100'
                  "
                  :aria-label="`Tampilkan ${slide.label}`"
                  :while-hover="{ y: -4, scale: 1.04 }"
                  :while-tap="{ scale: 0.95 }"
                  :transition="{ type: 'spring', stiffness: 350, damping: 22 }"
                  @click="selectHero(i)"
                >
                  <img :src="slide.src" :alt="slide.label" class="h-full w-full object-cover" />
                </motion.button>
              </div>
            </div>

            <div class="mx-auto mt-2 h-8 w-3/4 rounded-[100%] bg-crimson-600/20 blur-2xl" />
          </motion.div>
        </div>
      </div>
    </section>

    <BrandStrip />

    <section id="koleksi" ref="collectionEl" class="container-wide scroll-mt-24 pb-10 pt-10 sm:pt-14">
      <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <motion.div
          :initial="{ opacity: 0, y: 24 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :viewport="{ once: true, amount: 0.5 }"
          :transition="{ duration: 0.6, ease }"
        >
          <span class="eyebrow">Koleksi</span>
          <h2 class="mt-3 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Unit Pilihan
          </h2>
          <p class="mt-1.5 text-sm text-zinc-400">
            <template v-if="!store.loading && !store.error && store.sorted.length">
              Menampilkan {{ rangeStart }}–{{ rangeEnd }} dari {{ store.sorted.length }} unit
              <span v-if="store.activeFilterCount > 0">(difilter)</span>
            </template>
            <template v-else>Jelajahi koleksi mobil terbaik kami.</template>
          </p>
        </motion.div>
      </div>

      <motion.div
        :initial="{ opacity: 0, y: 20 }"
        :while-in-view="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, amount: 0.3 }"
        :transition="{ duration: 0.6, delay: 0.08, ease }"
      >
        <FilterBar />
      </motion.div>

      <div class="mt-6">
        <div
          v-if="store.loading"
          class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <SkeletonCard v-for="n in 8" :key="n" />
        </div>

        <div
          v-else-if="store.error"
          class="card flex flex-col items-center justify-center px-6 py-16 text-center"
        >
          <span
            class="flex h-16 w-16 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-400"
          >
            <AlertTriangle :size="28" />
          </span>
          <h3 class="mt-5 font-display text-lg font-semibold text-white">Gagal Memuat Data</h3>
          <p class="mt-2 max-w-md text-sm leading-relaxed text-zinc-400">{{ store.error }}</p>
          <button type="button" class="btn-primary mt-6" @click="store.fetchMobils(true)">
            <RefreshCw :size="16" />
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
          class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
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

      <div v-if="!store.loading && !store.error" class="mt-10">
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
