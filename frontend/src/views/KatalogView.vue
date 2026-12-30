<script setup>
import { computed, ref } from 'vue'
import { AlertTriangle, RefreshCw, Search, Sparkles } from 'lucide-vue-next'
import { useMobilStore } from '../stores/mobil'
import FilterBar from '../components/FilterBar.vue'
import MobilCard from '../components/MobilCard.vue'
import MobilDetailModal from '../components/MobilDetailModal.vue'
import Pagination from '../components/Pagination.vue'
import SkeletonCard from '../components/SkeletonCard.vue'
import EmptyState from '../components/EmptyState.vue'

const store = useMobilStore()
const selected = ref(null)
const collectionEl = ref(null)

store.fetchMobils()

const rangeStart = computed(() => {
  if (!store.sorted.length) return 0
  return (Math.min(store.page, store.totalPages) - 1) * store.perPage + 1
})

const rangeEnd = computed(() =>
  Math.min(Math.min(store.page, store.totalPages) * store.perPage, store.sorted.length),
)

const scrollToCollection = () => {
  collectionEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const onPageChange = (page) => {
  store.setPage(page)
  scrollToCollection()
}

const emptyAction = () => {
  if (store.activeFilterCount > 0) store.resetFilters()
  else store.fetchMobils(true)
}

const emptyTitle = computed(() =>
  store.activeFilterCount > 0 ? 'Tidak ada mobil yang cocok' : 'Belum ada unit mobil',
)

const emptyDescription = computed(() =>
  store.activeFilterCount > 0
    ? 'Coba ubah kata kunci atau longgarkan filter pencarian agar lebih banyak unit yang tampil.'
    : 'Katalog masih kosong. Tambahkan unit baru melalui dashboard admin.',
)

const emptyActionLabel = computed(() =>
  store.activeFilterCount > 0 ? 'Reset Filter' : 'Muat Ulang',
)
</script>

<template>
  <div>
    <section class="relative overflow-hidden pb-12 pt-28 sm:pb-16 sm:pt-36">
      <div class="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          class="absolute left-1/2 top-[-8rem] h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-crimson-600/20 blur-[130px]"
        />
        <div
          class="absolute left-[8%] top-40 h-44 w-44 animate-float rounded-full bg-crimson-500/10 blur-3xl"
        />
        <div
          class="absolute right-[8%] top-28 h-56 w-56 animate-float-slow rounded-full bg-fuchsia-700/10 blur-3xl"
        />
      </div>

      <div class="container-wide relative">
        <div class="mx-auto max-w-3xl text-center">
          <span v-reveal class="eyebrow">
            <Sparkles :size="13" />
            Showroom Mobil Premium
          </span>

          <h1
            v-reveal="90"
            class="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Temukan Mobil Impian,
            <br class="hidden sm:block" />
            <span class="text-gradient-crimson">Tanpa Kompromi.</span>
          </h1>

          <p
            v-reveal="170"
            class="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg"
          >
            Koleksi mobil terkurasi dari brand terpercaya, lengkap dengan spesifikasi transparan
            dan harga bersaing. Pilih unit terbaikmu dalam hitungan detik.
          </p>

          <form
            v-reveal="250"
            class="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-2xl border border-white/10 bg-ink-850/85 p-2 shadow-[0_24px_60px_-30px_rgba(225,29,72,0.55)] backdrop-blur-xl transition focus-within:border-crimson-500/50"
            role="search"
            @submit.prevent="scrollToCollection"
          >
            <Search :size="19" class="ml-3 shrink-0 text-zinc-500" />
            <input
              type="search"
              class="min-w-0 flex-1 bg-transparent px-2 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none"
              placeholder="Cari Avanza, Innova, Honda..."
              aria-label="Cari mobil di katalog"
              :value="store.filters.search"
              @input="store.setFilter('search', $event.target.value)"
            />
            <button type="submit" class="btn-primary shrink-0 px-4 py-2.5 text-xs">
              <Search :size="15" />
              <span class="hidden sm:inline">Cari</span>
            </button>
          </form>

          <div
            v-reveal="330"
            class="mx-auto mt-10 grid max-w-2xl grid-cols-3 gap-3 sm:gap-4"
          >
            <div class="card px-3 py-4 sm:px-5">
              <p class="font-display text-2xl font-bold text-white sm:text-3xl">
                {{ store.stats.total }}
              </p>
              <p class="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500 sm:text-[11px]">
                Total Unit
              </p>
            </div>
            <div class="card px-3 py-4 sm:px-5">
              <p class="font-display text-2xl font-bold text-emerald-400 sm:text-3xl">
                {{ store.stats.tersedia }}
              </p>
              <p class="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500 sm:text-[11px]">
                Tersedia
              </p>
            </div>
            <div class="card px-3 py-4 sm:px-5">
              <p class="font-display text-2xl font-bold text-white sm:text-3xl">
                {{ store.stats.brandCount }}
              </p>
              <p class="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500 sm:text-[11px]">
                Brand
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="koleksi" ref="collectionEl" class="container-wide scroll-mt-24 pb-10">
      <div class="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div v-reveal>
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
        </div>
      </div>

      <div v-reveal="80">
        <FilterBar />
      </div>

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

    <MobilDetailModal :mobil="selected" @close="selected = null" />
  </div>
</template>
