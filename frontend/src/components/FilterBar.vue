<script setup lang="ts">
import { ChevronDown, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-vue-next'
import { useMobilStore } from '../stores/mobil'
import type { SortOption } from '../types/mobil'

const store = useMobilStore()

const inputValue = (event: Event): string => (event.target as HTMLInputElement | HTMLSelectElement).value

const onSearchInput = (event: Event): void => store.setFilter('search', inputValue(event))
const onSortChange = (event: Event): void => store.setSort(inputValue(event) as SortOption)
const onBrandChange = (event: Event): void => store.setFilter('brand', inputValue(event))
const onStatusChange = (event: Event): void => store.setFilter('status', inputValue(event))
const onTransmisiChange = (event: Event): void => store.setFilter('transmisi', inputValue(event))
const onBahanBakarChange = (event: Event): void => store.setFilter('bahan_bakar', inputValue(event))

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'terbaru', label: 'Terbaru' },
  { value: 'harga-asc', label: 'Harga Termurah' },
  { value: 'harga-desc', label: 'Harga Termahal' },
  { value: 'tahun-desc', label: 'Tahun Terbaru' },
  { value: 'km-asc', label: 'Kilometer Terendah' },
]
</script>

<template>
  <section class="card relative p-4 sm:p-5" aria-label="Filter dan pencarian">
    <div class="flex flex-col gap-3 lg:flex-row lg:items-center">
      <div class="relative flex-1">
        <Search
          :size="18"
          class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500"
        />
        <input
          type="search"
          class="input-field pl-11 pr-10"
          placeholder="Cari nama mobil, brand, warna, atau plat nomor..."
          aria-label="Cari mobil"
          :value="store.filters.search"
          @input="onSearchInput"
        />
        <button
          v-if="store.filters.search"
          type="button"
          class="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-500 transition hover:text-white"
          aria-label="Hapus pencarian"
          @click="store.setFilter('search', '')"
        >
          <X :size="15" />
        </button>
      </div>

      <div class="relative w-full lg:w-56">
        <SlidersHorizontal
          :size="15"
          class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
        />
        <select
          class="select-field pl-10"
          aria-label="Urutkan"
          :value="store.sort"
          @change="onSortChange"
        >
          <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">
            {{ opt.label }}
          </option>
        </select>
        <ChevronDown
          :size="15"
          class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
        />
      </div>
    </div>

    <div class="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
      <div class="relative">
        <select
          class="select-field"
          aria-label="Filter brand"
          :value="store.filters.brand"
          @change="onBrandChange"
        >
          <option value="">Semua Brand</option>
          <option v-for="brand in store.brands" :key="brand" :value="brand">{{ brand }}</option>
        </select>
        <ChevronDown
          :size="15"
          class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
        />
      </div>

      <div class="relative">
        <select
          class="select-field"
          aria-label="Filter status"
          :value="store.filters.status"
          @change="onStatusChange"
        >
          <option value="">Semua Status</option>
          <option value="tersedia">Tersedia</option>
          <option value="sold">Terjual</option>
        </select>
        <ChevronDown
          :size="15"
          class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
        />
      </div>

      <div class="relative">
        <select
          class="select-field"
          aria-label="Filter transmisi"
          :value="store.filters.transmisi"
          @change="onTransmisiChange"
        >
          <option value="">Semua Transmisi</option>
          <option value="Manual">Manual</option>
          <option value="Matic">Matic</option>
          <option value="CVT">CVT</option>
        </select>
        <ChevronDown
          :size="15"
          class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
        />
      </div>

      <div class="relative">
        <select
          class="select-field"
          aria-label="Filter bahan bakar"
          :value="store.filters.bahan_bakar"
          @change="onBahanBakarChange"
        >
          <option value="">Semua Bahan Bakar</option>
          <option value="Bensin">Bensin</option>
          <option value="Diesel">Diesel</option>
          <option value="Hybrid">Hybrid</option>
          <option value="Listrik">Listrik</option>
        </select>
        <ChevronDown
          :size="15"
          class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
        />
      </div>

      <button
        type="button"
        class="btn-ghost px-4 py-3 text-xs"
        :disabled="store.activeFilterCount === 0"
        @click="store.resetFilters()"
      >
        <RotateCcw :size="14" />
        Reset Filter
        <span
          v-if="store.activeFilterCount > 0"
          class="ml-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-crimson-600 px-1.5 text-[10px] font-bold text-white"
        >
          {{ store.activeFilterCount }}
        </span>
      </button>
    </div>
  </section>
</template>
