<script setup lang="ts">
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
import { AnimatePresence, motion } from 'motion-v'
import { ChevronDown, Save, X } from 'lucide-vue-next'
import { useMobilStore } from '../stores/mobil'
import { useToastStore } from '../stores/toast'
import type { ApiError, Mobil, MobilPayload } from '../types/mobil'

const props = withDefaults(defineProps<{ open?: boolean; mobil?: Mobil | null }>(), {
  open: false,
  mobil: null,
})

const emit = defineEmits(['close', 'saved'])

const overlayVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
}

const panelVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1 },
}

const store = useMobilStore()
const toast = useToastStore()

interface MobilFormState {
  nama: string
  brand: string
  harga: string | number
  tahun: string | number
  transmisi: string
  bahan_bakar: string
  status: string
  foto: string
  warna: string
  kilometer: string | number
  plat_nomor: string
  deskripsi: string
}

const form = reactive<MobilFormState>({
  nama: '',
  brand: '',
  harga: '',
  tahun: '',
  transmisi: 'Manual',
  bahan_bakar: 'Bensin',
  status: 'tersedia',
  foto: '',
  warna: '',
  kilometer: '',
  plat_nomor: '',
  deskripsi: '',
})

const errors = reactive<Record<string, string>>({})
const saving = ref(false)
const previewError = ref(false)

const isEdit = computed(() => Boolean(props.mobil?.id))

const previewUrl = computed(() => {
  const value = form.foto.trim()
  if (!value) return ''
  if (previewError.value) return ''
  return /^https?:\/\//i.test(value) ? value : ''
})

const clearErrors = (): void => {
  Object.keys(errors).forEach((key) => delete errors[key])
}

const clearError = (key: string): void => {
  if (errors[key]) delete errors[key]
}

const resetForm = (): void => {
  const m = props.mobil
  form.nama = m?.nama ?? ''
  form.brand = m?.brand ?? ''
  form.harga = m?.harga ?? ''
  form.tahun = m?.tahun ?? ''
  form.transmisi = m?.transmisi ?? 'Manual'
  form.bahan_bakar = m?.bahan_bakar ?? 'Bensin'
  form.status = m?.status ?? 'tersedia'
  form.foto = m?.foto ?? ''
  form.warna = m?.warna ?? ''
  form.kilometer = m?.kilometer ?? ''
  form.plat_nomor = m?.plat_nomor ?? ''
  form.deskripsi = m?.deskripsi ?? ''
  clearErrors()
  previewError.value = false
}

watch(
  () => props.open,
  (open) => {
    if (open) resetForm()
  },
)

watch(
  () => form.foto,
  () => {
    previewError.value = false
  },
)

const validate = (): boolean => {
  clearErrors()
  const maxYear = new Date().getFullYear() + 1

  if (!form.nama.trim()) errors.nama = 'Nama mobil wajib diisi.'
  else if (form.nama.trim().length > 150) errors.nama = 'Nama mobil maksimal 150 karakter.'

  if (!form.brand.trim()) errors.brand = 'Brand wajib diisi.'
  else if (form.brand.trim().length > 100) errors.brand = 'Brand maksimal 100 karakter.'

  if (form.harga === '' || form.harga === null) errors.harga = 'Harga wajib diisi.'
  else if (!Number.isFinite(Number(form.harga)) || Number(form.harga) < 0)
    errors.harga = 'Harga harus berupa angka minimal 0.'

  if (form.tahun === '' || form.tahun === null) errors.tahun = 'Tahun wajib diisi.'
  else {
    const year = Number(form.tahun)
    if (!Number.isInteger(year) || year < 1900 || year > maxYear)
      errors.tahun = `Tahun harus 4 digit antara 1900 dan ${maxYear}.`
  }

  if (form.kilometer !== '' && form.kilometer !== null) {
    const km = Number(form.kilometer)
    if (!Number.isFinite(km) || km < 0) errors.kilometer = 'Kilometer harus angka minimal 0.'
  }

  if (form.foto.trim()) {
    try {
      const url = new URL(form.foto.trim())
      if (!['http:', 'https:'].includes(url.protocol)) errors.foto = 'URL foto harus http/https.'
    } catch {
      errors.foto = 'URL foto tidak valid.'
    }
  }

  if (form.warna.length > 50) errors.warna = 'Warna maksimal 50 karakter.'
  if (form.plat_nomor.length > 12) errors.plat_nomor = 'Plat nomor maksimal 12 karakter.'
  if (form.deskripsi.length > 2000) errors.deskripsi = 'Deskripsi maksimal 2000 karakter.'

  return Object.keys(errors).length === 0
}

const buildPayload = (): MobilPayload => ({
  nama: form.nama.trim(),
  brand: form.brand.trim(),
  harga: Number(form.harga),
  tahun: Number(form.tahun),
  transmisi: form.transmisi,
  bahan_bakar: form.bahan_bakar,
  status: form.status,
  foto: form.foto.trim() || null,
  warna: form.warna.trim() || null,
  kilometer: form.kilometer === '' || form.kilometer === null ? null : Number(form.kilometer),
  plat_nomor: form.plat_nomor.trim() || null,
  deskripsi: form.deskripsi.trim() || null,
})

const submit = async (): Promise<void> => {
  if (saving.value) return
  if (!validate()) {
    toast.error('Periksa kembali isian formulir yang ditandai.')
    return
  }

  saving.value = true
  try {
    const payload = buildPayload()
    if (isEdit.value && props.mobil) {
      await store.updateMobil(props.mobil.id, payload)
      toast.success(`Data ${payload.nama} berhasil diperbarui.`)
    } else {
      await store.createMobil(payload)
      toast.success(`${payload.nama} berhasil ditambahkan ke katalog.`)
    }
    emit('saved')
    emit('close')
  } catch (err) {
    const apiError = err as ApiError
    if (apiError.errors && Object.keys(apiError.errors).length) {
      Object.entries(apiError.errors).forEach(([key, messages]) => {
        errors[key] = Array.isArray(messages) ? (messages[0] ?? '') : String(messages)
      })
    }
    toast.error(apiError.message || 'Gagal menyimpan data mobil.')
  } finally {
    saving.value = false
  }
}

const onKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'Escape' && !saving.value) emit('close')
}

watch(
  () => props.open,
  (open) => {
    if (open) {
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

const fieldClass = (key: string): string =>
  errors[key] ? 'border-red-500/60 focus:border-red-500 focus:ring-red-500/10' : ''
</script>

<template>
  <Teleport to="body">
    <AnimatePresence>
      <motion.div
        v-if="open"
        key="form-modal"
        class="fixed inset-0 z-[55] flex items-center justify-center p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        :aria-label="isEdit ? 'Edit mobil' : 'Tambah mobil'"
        :variants="overlayVariants"
        initial="hidden"
        animate="visible"
        exit="hidden"
        :transition="{ duration: 0.25 }"
      >
        <div class="absolute inset-0 bg-black/75 backdrop-blur-md" @click="!saving && emit('close')" />

        <motion.div
          class="modal-panel relative z-10 flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-900/95 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]"
          :variants="panelVariants"
          :transition="{ type: 'spring', stiffness: 280, damping: 26 }"
        >
          <div
            class="flex items-center justify-between gap-4 border-b border-white/[0.07] bg-ink-900/95 px-6 py-4"
          >
            <div>
              <h2 class="font-display text-lg font-semibold text-white">
                {{ isEdit ? 'Edit Data Mobil' : 'Tambah Mobil Baru' }}
              </h2>
              <p class="mt-0.5 text-xs text-zinc-500">
                {{
                  isEdit
                    ? 'Perbarui informasi unit lalu simpan perubahan.'
                    : 'Lengkapi data unit untuk menambahkannya ke katalog.'
                }}
              </p>
            </div>
            <button
              type="button"
              class="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Tutup formulir"
              :disabled="saving"
              @click="emit('close')"
            >
              <X :size="17" />
            </button>
          </div>

          <form class="flex-1 overflow-y-auto px-6 py-5" novalidate @submit.prevent="submit">
            <div class="grid gap-4 sm:grid-cols-2">
              <div class="sm:col-span-2">
                <label class="label" for="f-nama">Nama Mobil <span class="text-crimson-400">*</span></label>
                <input
                  id="f-nama"
                  v-model="form.nama"
                  type="text"
                  maxlength="150"
                  class="input-field"
                  :class="fieldClass('nama')"
                  placeholder="Contoh: Avanza 1.5 G CVT"
                  @input="clearError('nama')"
                />
                <p v-if="errors.nama" class="mt-1.5 text-xs text-red-400">{{ errors.nama }}</p>
              </div>

              <div>
                <label class="label" for="f-brand">Brand <span class="text-crimson-400">*</span></label>
                <input
                  id="f-brand"
                  v-model="form.brand"
                  type="text"
                  maxlength="100"
                  list="brand-options"
                  class="input-field"
                  :class="fieldClass('brand')"
                  placeholder="Contoh: Toyota"
                  @input="clearError('brand')"
                />
                <datalist id="brand-options">
                  <option v-for="brand in store.brands" :key="brand" :value="brand" />
                </datalist>
                <p v-if="errors.brand" class="mt-1.5 text-xs text-red-400">{{ errors.brand }}</p>
              </div>

              <div>
                <label class="label" for="f-tahun">Tahun <span class="text-crimson-400">*</span></label>
                <input
                  id="f-tahun"
                  v-model="form.tahun"
                  type="number"
                  inputmode="numeric"
                  min="1900"
                  :max="new Date().getFullYear() + 1"
                  class="input-field"
                  :class="fieldClass('tahun')"
                  placeholder="2024"
                  @input="clearError('tahun')"
                />
                <p v-if="errors.tahun" class="mt-1.5 text-xs text-red-400">{{ errors.tahun }}</p>
              </div>

              <div>
                <label class="label" for="f-harga">Harga (Rupiah) <span class="text-crimson-400">*</span></label>
                <input
                  id="f-harga"
                  v-model="form.harga"
                  type="number"
                  inputmode="numeric"
                  min="0"
                  step="1000000"
                  class="input-field"
                  :class="fieldClass('harga')"
                  placeholder="275000000"
                  @input="clearError('harga')"
                />
                <p v-if="errors.harga" class="mt-1.5 text-xs text-red-400">{{ errors.harga }}</p>
              </div>

              <div>
                <label class="label" for="f-transmisi">Transmisi <span class="text-crimson-400">*</span></label>
                <div class="relative">
                  <select
                    id="f-transmisi"
                    v-model="form.transmisi"
                    class="select-field"
                    :class="fieldClass('transmisi')"
                  >
                    <option value="Manual">Manual</option>
                    <option value="Matic">Matic</option>
                    <option value="CVT">CVT</option>
                  </select>
                  <ChevronDown
                    :size="15"
                    class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
                  />
                </div>
                <p v-if="errors.transmisi" class="mt-1.5 text-xs text-red-400">{{ errors.transmisi }}</p>
              </div>

              <div>
                <label class="label" for="f-bahan">Bahan Bakar <span class="text-crimson-400">*</span></label>
                <div class="relative">
                  <select
                    id="f-bahan"
                    v-model="form.bahan_bakar"
                    class="select-field"
                    :class="fieldClass('bahan_bakar')"
                  >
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
                <p v-if="errors.bahan_bakar" class="mt-1.5 text-xs text-red-400">
                  {{ errors.bahan_bakar }}
                </p>
              </div>

              <div>
                <label class="label" for="f-status">Status <span class="text-crimson-400">*</span></label>
                <div class="relative">
                  <select
                    id="f-status"
                    v-model="form.status"
                    class="select-field"
                    :class="fieldClass('status')"
                  >
                    <option value="tersedia">Tersedia</option>
                    <option value="sold">Terjual</option>
                  </select>
                  <ChevronDown
                    :size="15"
                    class="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-500"
                  />
                </div>
                <p v-if="errors.status" class="mt-1.5 text-xs text-red-400">{{ errors.status }}</p>
              </div>

              <div>
                <label class="label" for="f-warna">Warna</label>
                <input
                  id="f-warna"
                  v-model="form.warna"
                  type="text"
                  maxlength="50"
                  class="input-field"
                  :class="fieldClass('warna')"
                  placeholder="Contoh: Putih Polar"
                  @input="clearError('warna')"
                />
                <p v-if="errors.warna" class="mt-1.5 text-xs text-red-400">{{ errors.warna }}</p>
              </div>

              <div>
                <label class="label" for="f-km">Kilometer</label>
                <input
                  id="f-km"
                  v-model="form.kilometer"
                  type="number"
                  inputmode="numeric"
                  min="0"
                  class="input-field"
                  :class="fieldClass('kilometer')"
                  placeholder="0"
                  @input="clearError('kilometer')"
                />
                <p v-if="errors.kilometer" class="mt-1.5 text-xs text-red-400">
                  {{ errors.kilometer }}
                </p>
              </div>

              <div>
                <label class="label" for="f-plat">Plat Nomor</label>
                <input
                  id="f-plat"
                  v-model="form.plat_nomor"
                  type="text"
                  maxlength="12"
                  class="input-field uppercase"
                  :class="fieldClass('plat_nomor')"
                  placeholder="B 1234 ABC"
                  @input="clearError('plat_nomor')"
                />
                <p v-if="errors.plat_nomor" class="mt-1.5 text-xs text-red-400">
                  {{ errors.plat_nomor }}
                </p>
              </div>

              <div class="sm:col-span-2">
                <label class="label" for="f-foto">URL Foto</label>
                <input
                  id="f-foto"
                  v-model="form.foto"
                  type="url"
                  maxlength="500"
                  class="input-field"
                  :class="fieldClass('foto')"
                  placeholder="https://images.unsplash.com/..."
                  @input="clearError('foto')"
                />
                <p v-if="errors.foto" class="mt-1.5 text-xs text-red-400">{{ errors.foto }}</p>

                <div
                  v-if="previewUrl"
                  class="mt-3 overflow-hidden rounded-xl border border-white/10 bg-ink-950"
                >
                  <img
                    :src="previewUrl"
                    alt="Pratinjau foto mobil"
                    class="aspect-video w-full object-cover"
                    @error="previewError = true"
                  />
                </div>
              </div>

              <div class="sm:col-span-2">
                <label class="label" for="f-deskripsi">Deskripsi</label>
                <textarea
                  id="f-deskripsi"
                  v-model="form.deskripsi"
                  rows="3"
                  maxlength="2000"
                  class="input-field resize-y"
                  :class="fieldClass('deskripsi')"
                  placeholder="Deskripsi singkat mengenai kondisi dan keunggulan unit..."
                  @input="clearError('deskripsi')"
                />
                <div class="mt-1 flex items-center justify-between">
                  <p v-if="errors.deskripsi" class="text-xs text-red-400">{{ errors.deskripsi }}</p>
                  <span class="ml-auto text-[11px] text-zinc-600">{{ form.deskripsi.length }}/2000</span>
                </div>
              </div>
            </div>
          </form>

          <div
            class="flex flex-col-reverse gap-3 border-t border-white/[0.07] bg-ink-950/40 px-6 py-4 sm:flex-row sm:justify-end"
          >
            <button type="button" class="btn-ghost" :disabled="saving" @click="emit('close')">
              Batal
            </button>
            <button type="button" class="btn-primary" :disabled="saving" @click="submit">
              <span
                v-if="saving"
                class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
              />
              <Save v-else :size="16" />
              {{ saving ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Tambah Mobil' }}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  </Teleport>
</template>
