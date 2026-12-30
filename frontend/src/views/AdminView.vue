<script setup lang="ts">
import { computed, ref } from 'vue'
import { motion } from 'motion-v'
import {
  AlertTriangle,
  CarFront,
  ChevronDown,
  CircleCheck,
  CircleX,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Trash2,
  Wallet,
  X,
} from 'lucide-vue-next'
import { useMobilStore } from '../stores/mobil'
import { useToastStore } from '../stores/toast'
import type { Mobil } from '../types/mobil'
import { formatCompactRupiah, formatKm, formatRupiah } from '../utils/format'
import StatCard from '../components/StatCard.vue'
import StatusBadge from '../components/StatusBadge.vue'
import Pagination from '../components/Pagination.vue'
import EmptyState from '../components/EmptyState.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'
import MobilFormModal from '../components/MobilFormModal.vue'

const store = useMobilStore()
const toast = useToastStore()

store.fetchMobils()

const formOpen = ref(false)
const editing = ref<Mobil | null>(null)
const confirmOpen = ref(false)
const deleteTarget = ref<Mobil | null>(null)
const deleting = ref(false)
const tableEl = ref<HTMLElement | null>(null)
const failedImages = ref<Record<number, boolean>>({})

const markImageFailed = (id: number): void => {
  failedImages.value = { ...failedImages.value, [id]: true }
}

const openCreate = () => {
  editing.value = null
  formOpen.value = true
}

const openEdit = (mobil: Mobil): void => {
  editing.value = mobil
  formOpen.value = true
}

const closeForm = () => {
  formOpen.value = false
  editing.value = null
}

const askDelete = (mobil: Mobil): void => {
  deleteTarget.value = mobil
  confirmOpen.value = true
}

const cancelDelete = () => {
  if (deleting.value) return
  confirmOpen.value = false
  deleteTarget.value = null
}

const confirmDelete = async () => {
  if (!deleteTarget.value) return
  deleting.value = true
  try {
    const nama = deleteTarget.value.nama
    await store.deleteMobil(deleteTarget.value.id)
    toast.success(`Unit ${nama} berhasil dihapus permanen.`)
    confirmOpen.value = false
    deleteTarget.value = null
  } catch (err) {
    toast.error(err instanceof Error ? err.message : 'Gagal menghapus data mobil.')
  } finally {
    deleting.value = false
  }
}

const hasAdminFilter = computed(() =>
  Boolean(store.adminSearch.trim() || store.adminStatus),
)

const adminEmptyTitle = computed(() =>
  hasAdminFilter.value ? 'Tidak ada unit yang cocok' : 'Belum ada data mobil',
)

const adminEmptyDescription = computed(() =>
  hasAdminFilter.value
    ? 'Coba ubah kata kunci pencarian atau filter status untuk menemukan unit yang dimaksud.'
    : 'Mulai kelola showroom dengan menambahkan unit mobil pertama Anda ke katalog.',
)

const adminEmptyActionLabel = computed(() =>
  hasAdminFilter.value ? 'Reset Pencarian' : 'Tambah Mobil',
)

const onAdminSearchInput = (event: Event): void => {
  store.setAdminSearch((event.target as HTMLInputElement).value)
}

const onAdminStatusChange = (event: Event): void => {
  store.setAdminStatus((event.target as HTMLSelectElement).value)
}

const resetAdminFilters = (): void => {
  store.setAdminSearch('')
  store.setAdminStatus('')
}

const adminEmptyAction = () => {
  if (hasAdminFilter.value) resetAdminFilters()
  else openCreate()
}

const onAdminPageChange = (page: number): void => {
  store.setAdminPage(page)
  tableEl.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <div class="container-wide pb-10 pt-28 sm:pt-32">
    <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <motion.div
        :initial="{ opacity: 0, y: 20 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }"
      >
        <span class="eyebrow">Panel Admin</span>
        <h1 class="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Dashboard Admin
        </h1>
        <p class="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
          Kelola seluruh unit mobil AutoPrime Showroom — tambah, perbarui, dan hapus data dengan
          cepat.
        </p>
      </motion.div>

      <motion.div
        class="flex flex-wrap items-center gap-3"
        :initial="{ opacity: 0, y: 20 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.55, delay: 0.1, ease: [0.16, 1, 0.3, 1] }"
      >
        <motion.button
          type="button"
          class="btn-ghost"
          :disabled="store.loading"
          :while-hover="{ scale: 1.04 }"
          :while-tap="{ scale: 0.96 }"
          @click="store.fetchMobils(true)"
        >
          <RefreshCw :size="16" :class="store.loading ? 'animate-spin' : ''" />
          Muat Ulang
        </motion.button>
        <motion.button
          type="button"
          class="btn-primary"
          :while-hover="{ scale: 1.05, y: -2 }"
          :while-tap="{ scale: 0.96 }"
          @click="openCreate"
        >
          <Plus :size="17" />
          Tambah Mobil
        </motion.button>
      </motion.div>
    </div>

    <div class="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <motion.div
        :initial="{ opacity: 0, y: 24, scale: 0.97 }"
        :while-in-view="{ opacity: 1, y: 0, scale: 1 }"
        :viewport="{ once: true, amount: 0.4 }"
        :transition="{ duration: 0.5, delay: 0.05, ease: [0.16, 1, 0.3, 1] }"
      >
        <StatCard
          label="Total Unit"
          :value="store.stats.total"
          :hint="`${store.stats.brandCount} brand terdaftar`"
          :icon="CarFront"
          tone="crimson"
        />
      </motion.div>
      <motion.div
        :initial="{ opacity: 0, y: 24, scale: 0.97 }"
        :while-in-view="{ opacity: 1, y: 0, scale: 1 }"
        :viewport="{ once: true, amount: 0.4 }"
        :transition="{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }"
      >
        <StatCard
          label="Tersedia"
          :value="store.stats.tersedia"
          hint="Siap dijual"
          :icon="CircleCheck"
          tone="emerald"
        />
      </motion.div>
      <motion.div
        :initial="{ opacity: 0, y: 24, scale: 0.97 }"
        :while-in-view="{ opacity: 1, y: 0, scale: 1 }"
        :viewport="{ once: true, amount: 0.4 }"
        :transition="{ duration: 0.5, delay: 0.19, ease: [0.16, 1, 0.3, 1] }"
      >
        <StatCard
          label="Terjual"
          :value="store.stats.sold"
          hint="Sudah terjual"
          :icon="CircleX"
          tone="red"
        />
      </motion.div>
      <motion.div
        :initial="{ opacity: 0, y: 24, scale: 0.97 }"
        :while-in-view="{ opacity: 1, y: 0, scale: 1 }"
        :viewport="{ once: true, amount: 0.4 }"
        :transition="{ duration: 0.5, delay: 0.26, ease: [0.16, 1, 0.3, 1] }"
      >
        <StatCard
          label="Nilai Inventaris"
          :value="formatCompactRupiah(store.stats.nilaiInventaris)"
          hint="Total nilai seluruh unit"
          :icon="Wallet"
          tone="amber"
        />
      </motion.div>
    </div>

    <motion.div
      ref="tableEl"
      class="card mt-6 scroll-mt-24 overflow-hidden"
      :initial="{ opacity: 0, y: 26 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :viewport="{ once: true, amount: 0.2 }"
      :transition="{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }"
    >
      <div
        class="flex flex-col gap-3 border-b border-white/[0.07] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5"
      >
        <div class="relative w-full sm:max-w-xs">
          <Search
            :size="16"
            class="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
          />
          <input
            type="search"
            class="input-field py-2.5 pl-10 pr-9 text-sm"
            placeholder="Cari nama, brand, plat..."
            aria-label="Cari mobil di tabel admin"
            :value="store.adminSearch"
            @input="onAdminSearchInput"
          />
          <button
            v-if="store.adminSearch"
            type="button"
            class="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-zinc-500 transition hover:text-white"
            aria-label="Hapus pencarian admin"
            @click="store.setAdminSearch('')"
          >
            <X :size="14" />
          </button>
        </div>

        <div class="flex items-center gap-3">
          <div class="relative w-full sm:w-44">
            <select
              class="select-field py-2.5 text-sm"
              aria-label="Filter status di tabel admin"
              :value="store.adminStatus"
              @change="onAdminStatusChange"
            >
              <option value="">Semua Status</option>
              <option value="tersedia">Tersedia</option>
              <option value="sold">Terjual</option>
            </select>
            <ChevronDown
              :size="14"
              class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
            />
          </div>
          <span class="hidden whitespace-nowrap text-xs text-zinc-500 lg:inline">
            {{ store.adminFiltered.length }} unit
          </span>
        </div>
      </div>

      <div v-if="store.loading" class="divide-y divide-white/[0.05]">
        <div v-for="n in 5" :key="n" class="flex items-center gap-4 px-5 py-4">
          <div class="shimmer h-11 w-16 shrink-0 rounded-lg" />
          <div class="flex-1 space-y-2">
            <div class="shimmer h-4 w-1/3 rounded-md" />
            <div class="shimmer h-3 w-1/4 rounded-md" />
          </div>
          <div class="shimmer hidden h-4 w-24 rounded-md sm:block" />
          <div class="shimmer h-6 w-20 rounded-full" />
        </div>
      </div>

      <div
        v-else-if="store.error"
        class="flex flex-col items-center justify-center px-6 py-16 text-center"
      >
        <span
          class="flex h-14 w-14 items-center justify-center rounded-2xl border border-red-500/25 bg-red-500/10 text-red-400"
        >
          <AlertTriangle :size="24" />
        </span>
        <h3 class="mt-4 font-display text-lg font-semibold text-white">Gagal Memuat Data</h3>
        <p class="mt-2 max-w-md text-sm text-zinc-400">{{ store.error }}</p>
        <button type="button" class="btn-primary mt-5" @click="store.fetchMobils(true)">
          <RefreshCw :size="16" />
          Coba Lagi
        </button>
      </div>

      <div v-else-if="store.adminFiltered.length" class="overflow-x-auto">
        <table class="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead>
            <tr
              class="border-b border-white/[0.07] bg-white/[0.02] text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500"
            >
              <th class="px-5 py-3.5">Mobil</th>
              <th class="hidden px-4 py-3.5 md:table-cell">Harga</th>
              <th class="hidden px-4 py-3.5 lg:table-cell">Tahun</th>
              <th class="hidden px-4 py-3.5 xl:table-cell">Transmisi</th>
              <th class="hidden px-4 py-3.5 xl:table-cell">Bahan Bakar</th>
              <th class="px-4 py-3.5">Status</th>
              <th class="px-5 py-3.5 text-right">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.05]">
            <motion.tr
              v-for="(mobil, index) in store.adminPaged"
              :key="mobil.id"
              class="transition-colors duration-200 hover:bg-white/[0.025]"
              :initial="{ opacity: 0, y: 10 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ duration: 0.35, delay: Math.min(index, 12) * 0.025, ease: [0.16, 1, 0.3, 1] }"
            >
              <td class="px-5 py-3.5">
                <div class="flex items-center gap-3">
                  <div
                    class="h-11 w-16 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-ink-800"
                  >
                    <img
                      v-if="mobil.foto && !failedImages[mobil.id]"
                      :src="mobil.foto"
                      :alt="mobil.nama"
                      loading="lazy"
                      class="h-full w-full object-cover"
                      @error="markImageFailed(mobil.id)"
                    />
                    <div
                      v-else
                      class="flex h-full w-full items-center justify-center text-zinc-600"
                    >
                      <CarFront :size="18" />
                    </div>
                  </div>
                  <div class="min-w-0">
                    <p class="line-clamp-1 font-medium text-zinc-100">{{ mobil.nama }}</p>
                    <p class="mt-0.5 text-xs text-zinc-500">
                      {{ mobil.brand }}
                      <span v-if="mobil.plat_nomor">· {{ mobil.plat_nomor }}</span>
                    </p>
                  </div>
                </div>
              </td>
              <td class="hidden whitespace-nowrap px-4 py-3.5 md:table-cell">
                <p class="font-display text-sm font-semibold text-white">
                  {{ formatRupiah(mobil.harga) }}
                </p>
                <p class="mt-0.5 text-[11px] text-zinc-500">{{ formatKm(mobil.kilometer) }}</p>
              </td>
              <td class="hidden whitespace-nowrap px-4 py-3.5 text-zinc-400 lg:table-cell">
                {{ mobil.tahun }}
              </td>
              <td class="hidden whitespace-nowrap px-4 py-3.5 text-zinc-400 xl:table-cell">
                {{ mobil.transmisi }}
              </td>
              <td class="hidden whitespace-nowrap px-4 py-3.5 text-zinc-400 xl:table-cell">
                {{ mobil.bahan_bakar }}
              </td>
              <td class="whitespace-nowrap px-4 py-3.5">
                <StatusBadge :status="mobil.status" />
              </td>
              <td class="whitespace-nowrap px-5 py-3.5">
                <div class="flex items-center justify-end gap-1.5">
                  <button
                    type="button"
                    class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-crimson-500/40 hover:bg-crimson-600/10 hover:text-crimson-300"
                    title="Edit unit"
                    :aria-label="`Edit ${mobil.nama}`"
                    @click="openEdit(mobil)"
                  >
                    <Pencil :size="15" />
                  </button>
                  <button
                    type="button"
                    class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-300"
                    title="Hapus unit"
                    :aria-label="`Hapus ${mobil.nama}`"
                    @click="askDelete(mobil)"
                  >
                    <Trash2 :size="15" />
                  </button>
                </div>
              </td>
            </motion.tr>
          </tbody>
        </table>
      </div>

      <div
        v-if="!store.loading && !store.error && store.adminFiltered.length"
        class="flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] p-4 sm:flex-row sm:p-5"
      >
        <p class="text-xs text-zinc-500">
          Halaman {{ Math.min(store.adminPage, store.adminTotalPages) }} dari
          {{ store.adminTotalPages }} · {{ store.adminFiltered.length }} unit
        </p>
        <Pagination
          :page="Math.min(store.adminPage, store.adminTotalPages)"
          :total-pages="store.adminTotalPages"
          @update:page="onAdminPageChange"
        />
      </div>
    </motion.div>

    <EmptyState
      v-if="!store.loading && !store.error && !store.adminFiltered.length"
      class="mt-6"
      :title="adminEmptyTitle"
      :description="adminEmptyDescription"
      :action-label="adminEmptyActionLabel"
      @action="adminEmptyAction"
    />

    <MobilFormModal
      :open="formOpen"
      :mobil="editing"
      @close="closeForm"
      @saved="closeForm"
    />

    <ConfirmDialog
      :open="confirmOpen"
      title="Hapus Unit Mobil?"
      :message="`Unit ${deleteTarget?.nama || ''} akan dihapus permanen dari database dan tidak dapat dikembalikan.`"
      confirm-label="Ya, Hapus"
      :loading="deleting"
      @confirm="confirmDelete"
      @cancel="cancelDelete"
    />
  </div>
</template>
