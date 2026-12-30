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
  <div class="container-wide pb-16 pt-32 sm:pt-36">
    <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
      <motion.div
        :initial="{ opacity: 0, y: 20 }"
        :animate="{ opacity: 1, y: 0 }"
        :transition="{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }"
      >
        <span class="eyebrow">Panel Admin</span>
        <h1 class="mt-5 font-display text-4xl leading-none text-white sm:text-5xl">
          Dashboard
        </h1>
        <p class="mt-3 max-w-xl text-sm leading-relaxed text-zinc-400">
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
          :while-tap="{ scale: 0.98 }"
          @click="store.fetchMobils(true)"
        >
          <RefreshCw :size="15" :class="store.loading ? 'animate-spin' : ''" />
          Muat Ulang
        </motion.button>
        <motion.button
          type="button"
          class="btn-primary"
          :while-hover="{ x: 4 }"
          :while-tap="{ scale: 0.98 }"
          :transition="{ type: 'spring', stiffness: 360, damping: 24 }"
          @click="openCreate"
        >
          <Plus :size="16" />
          Tambah Mobil
        </motion.button>
      </motion.div>
    </div>

    <div class="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      <motion.div
        :initial="{ opacity: 0, y: 24 }"
        :while-in-view="{ opacity: 1, y: 0 }"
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
        :initial="{ opacity: 0, y: 24 }"
        :while-in-view="{ opacity: 1, y: 0 }"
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
        :initial="{ opacity: 0, y: 24 }"
        :while-in-view="{ opacity: 1, y: 0 }"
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
        :initial="{ opacity: 0, y: 24 }"
        :while-in-view="{ opacity: 1, y: 0 }"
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
      class="card mt-10 scroll-mt-24 overflow-hidden"
      :initial="{ opacity: 0, y: 26 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :viewport="{ once: true, amount: 0.1 }"
      :transition="{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }"
    >
      <div
        class="flex flex-col gap-5 border-b border-white/10 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-6"
      >
        <div class="relative w-full sm:max-w-xs">
          <span class="label">Cari Unit</span>
          <div class="relative">
            <Search
              :size="15"
              class="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-zinc-500"
            />
            <input
              type="search"
              class="input-field py-2.5 pl-6 pr-8 text-sm"
              placeholder="Nama, brand, plat…"
              aria-label="Cari mobil di tabel admin"
              :value="store.adminSearch"
              @input="onAdminSearchInput"
            />
            <button
              v-if="store.adminSearch"
              type="button"
              class="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-zinc-500 transition hover:text-white"
              aria-label="Hapus pencarian admin"
              @click="store.setAdminSearch('')"
            >
              <X :size="14" />
            </button>
          </div>
        </div>

        <div class="flex items-end gap-6">
          <div class="relative w-full sm:w-44">
            <span class="label">Status</span>
            <select
              class="select-field py-2.5 pr-6 text-sm"
              aria-label="Filter status di tabel admin"
              :value="store.adminStatus"
              @change="onAdminStatusChange"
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
          <span
            class="hidden whitespace-nowrap pb-2.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 lg:inline"
          >
            {{ store.adminFiltered.length }} unit
          </span>
        </div>
      </div>

      <div v-if="store.loading" class="divide-y divide-white/[0.06]">
        <div v-for="n in 5" :key="n" class="flex items-center gap-4 px-5 py-4">
          <div class="shimmer h-12 w-16 shrink-0" />
          <div class="flex-1 space-y-2">
            <div class="shimmer h-3.5 w-1/3" />
            <div class="shimmer h-3 w-1/4" />
          </div>
          <div class="shimmer hidden h-3.5 w-24 sm:block" />
          <div class="shimmer h-4 w-16" />
        </div>
      </div>

      <div
        v-else-if="store.error"
        class="flex flex-col items-center justify-center px-6 py-20 text-center"
      >
        <span class="flex h-14 w-14 items-center justify-center border border-red-500/30 text-red-400">
          <AlertTriangle :size="24" />
        </span>
        <h3 class="mt-5 font-display text-2xl text-white">Gagal memuat data</h3>
        <p class="mt-2 max-w-md text-sm text-zinc-400">{{ store.error }}</p>
        <button type="button" class="btn-primary mt-6" @click="store.fetchMobils(true)">
          <RefreshCw :size="15" />
          Coba Lagi
        </button>
      </div>

      <div v-else-if="store.adminFiltered.length" class="overflow-x-auto">
        <table class="w-full min-w-[620px] border-collapse text-left text-sm">
          <thead>
            <tr
              class="border-b border-white/10 font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-zinc-500"
            >
              <th class="px-5 py-4 sm:px-6">Mobil</th>
              <th class="hidden px-4 py-4 md:table-cell">Harga</th>
              <th class="hidden px-4 py-4 lg:table-cell">Tahun</th>
              <th class="hidden px-4 py-4 xl:table-cell">Transmisi</th>
              <th class="hidden px-4 py-4 xl:table-cell">Bahan Bakar</th>
              <th class="px-4 py-4">Status</th>
              <th class="px-5 py-4 text-right sm:px-6">Aksi</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-white/[0.06]">
            <motion.tr
              v-for="(mobil, index) in store.adminPaged"
              :key="mobil.id"
              class="transition-colors duration-200 hover:bg-white/[0.025]"
              :initial="{ opacity: 0, y: 10 }"
              :animate="{ opacity: 1, y: 0 }"
              :transition="{ duration: 0.35, delay: Math.min(index, 12) * 0.025, ease: [0.16, 1, 0.3, 1] }"
            >
              <td class="px-5 py-4 sm:px-6">
                <div class="flex items-center gap-4">
                  <div
                    class="h-12 w-16 shrink-0 overflow-hidden border border-white/10 bg-ink-800"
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
                    <p class="mt-1 font-mono text-[9px] uppercase tracking-[0.14em] text-zinc-500">
                      {{ mobil.brand }}
                      <span v-if="mobil.plat_nomor">· {{ mobil.plat_nomor }}</span>
                    </p>
                  </div>
                </div>
              </td>
              <td class="hidden whitespace-nowrap px-4 py-4 md:table-cell">
                <p class="font-mono text-[11px] text-zinc-100">
                  {{ formatRupiah(mobil.harga) }}
                </p>
                <p class="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-zinc-500">
                  {{ formatKm(mobil.kilometer) }}
                </p>
              </td>
              <td class="hidden whitespace-nowrap px-4 py-4 font-mono text-[11px] text-zinc-400 lg:table-cell">
                {{ mobil.tahun }}
              </td>
              <td class="hidden whitespace-nowrap px-4 py-4 text-xs text-zinc-400 xl:table-cell">
                {{ mobil.transmisi }}
              </td>
              <td class="hidden whitespace-nowrap px-4 py-4 text-xs text-zinc-400 xl:table-cell">
                {{ mobil.bahan_bakar }}
              </td>
              <td class="whitespace-nowrap px-4 py-4">
                <StatusBadge :status="mobil.status" />
              </td>
              <td class="whitespace-nowrap px-5 py-4 sm:px-6">
                <div class="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    class="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-zinc-300 transition hover:border-white hover:bg-white hover:text-ink-950"
                    title="Edit unit"
                    :aria-label="`Edit ${mobil.nama}`"
                    @click="openEdit(mobil)"
                  >
                    <Pencil :size="14" />
                  </button>
                  <button
                    type="button"
                    class="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-zinc-300 transition hover:border-red-500/60 hover:bg-red-500/10 hover:text-red-300"
                    title="Hapus unit"
                    :aria-label="`Hapus ${mobil.nama}`"
                    @click="askDelete(mobil)"
                  >
                    <Trash2 :size="14" />
                  </button>
                </div>
              </td>
            </motion.tr>
          </tbody>
        </table>
      </div>

      <div
        v-if="!store.loading && !store.error && store.adminFiltered.length"
        class="flex flex-col items-center justify-between gap-4 border-t border-white/10 p-5 sm:flex-row sm:p-6"
      >
        <p class="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
          Halaman {{ Math.min(store.adminPage, store.adminTotalPages) }} /
          {{ store.adminTotalPages }} — {{ store.adminFiltered.length }} unit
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
      class="mt-10"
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
