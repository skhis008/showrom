<script setup lang="ts">
import { ChevronDown, RotateCcw, Search, X } from 'lucide-vue-next'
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
  <section class="border-y border-white/10 py-6" aria-label="Filter dan pencarian">
    <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div class="relative w-full max-w-md">
        <span class="label">Pencarian</span>
        <div class="relative">
          <Search
            :size="16"
            class="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-zinc-500"
          />
          <input
            type="search"
            class="input-field pl-7 pr-8"
            placeholder="Nama mobil, brand, warna, atau plat…"
            aria-label="Cari mobil"
            :value="store.filters.search"
            @input="onSearchInput"
          />
          <button
            v-if="store.filters.search"
            type="button"
            class="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-zinc-500 transition hover:text-white"
            aria-label="Hapus pencarian"
            @click="store.setFilter('search', '')"
          >
            <X :size="14" />
          </button>
        </div>
      </div>

      <div class="relative w-full sm:w-64">
        <span class="label">Urutkan</span>
        <select
          class="select-field pr-7"
          aria-label="Urutkan"
          :value="store.sort"
          @change="onSortChange"
        >
          <option v-for="opt in sortOptions" :key="opt.value" :value="opt.value">
            {{ opt.label }}
          </option>
        </select>
        <ChevronDown
          :size="14"
          class="pointer-events-none absolute bottom-3 right-0 text-zinc-500"
        />
      </div>
    </div>

    <div class="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-5">
      <div class="relative">
        <span class="label">Merek</span>
        <select
          class="select-field pr-7"
          aria-label="Filter brand"
          :value="store.filters.brand"
          @change="onBrandChange"
        >
          <option value="">Semua</option>
          <option v-for="brand in store.brands" :key="brand" :value="brand">{{ brand }}</option>
        </select>
        <ChevronDown
          :size="14"
          class="pointer-events-none absolute bottom-3 right-0 text-zinc-500"
        />
      </div>

      <div class="relative">
        <span class="label">Status</span>
        <select
          class="select-field pr-7"
          aria-label="Filter status"
          :value="store.filters.status"
          @change="onStatusChange"
        >
          <option value="">Semua</option>
          <option value="tersedia">Tersedia</option>
          <option value="sold">Terjual</option>
        </select>
        <ChevronDown
          :size="14"
          class="pointer-events-none absolute bottom-3 right-0 text-zinc-500"
        />
      </div>

      <div class="relative">
        <span class="label">Transmisi</span>
        <select
          class="select-field pr-7"
          aria-label="Filter transmisi"
          :value="store.filters.transmisi"
          @change="onTransmisiChange"
        >
          <option value="">Semua</option>
          <option value="Manual">Manual</option>
          <option value="Matic">Matic</option>
          <option value="CVT">CVT</option>
        </select>
        <ChevronDown
          :size="14"
          class="pointer-events-none absolute bottom-3 right-0 text-zinc-500"
        />
      </div>

      <div class="relative">
        <span class="label">Bahan Bakar</span>
        <select
          class="select-field pr-7"
          aria-label="Filter bahan bakar"
          :value="store.filters.bahan_bakar"
          @change="onBahanBakarChange"
        >
          <option value="">Semua</option>
          <option value="Bensin">Bensin</option>
          <option value="Diesel">Diesel</option>
          <option value="Hybrid">Hybrid</option>
          <option value="Listrik">Listrik</option>
        </select>
        <ChevronDown
          :size="14"
          class="pointer-events-none absolute bottom-3 right-0 text-zinc-500"
        />
      </div>

      <div class="flex items-end">
        <button
          type="button"
          class="inline-flex items-center gap-2 pb-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-400 transition hover:text-white disabled:pointer-events-none disabled:opacity-30"
          :disabled="store.activeFilterCount === 0"
          @click="store.resetFilters()"
        >
          <RotateCcw :size="13" />
          Reset
          <span v-if="store.activeFilterCount > 0">({{ store.activeFilterCount }})</span>
        </button>
      </div>
    </div>
  </section>
</template>
