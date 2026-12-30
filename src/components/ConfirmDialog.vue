<script setup>
import { watch } from 'vue'
import { AlertTriangle } from 'lucide-vue-next'

const props = defineProps({
  open: { type: Boolean, default: false },
  title: { type: String, default: 'Konfirmasi' },
  message: { type: String, default: '' },
  confirmLabel: { type: String, default: 'Hapus' },
  cancelLabel: { type: String, default: 'Batal' },
  loading: { type: Boolean, default: false },
})

const emit = defineEmits(['confirm', 'cancel'])

const onKeydown = (event) => {
  if (event.key === 'Escape' && props.open && !props.loading) emit('cancel')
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
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div
        v-if="open"
        class="fixed inset-0 z-[60] flex items-center justify-center p-4"
        role="alertdialog"
        aria-modal="true"
      >
        <div class="absolute inset-0 bg-black/70 backdrop-blur-md" @click="!loading && emit('cancel')" />
        <div class="modal-panel card relative z-10 w-full max-w-md bg-ink-900/95 p-6 shadow-2xl">
          <div class="flex items-start gap-4">
            <span
              class="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-red-500/25 bg-red-500/10 text-red-400"
            >
              <AlertTriangle :size="20" />
            </span>
            <div class="min-w-0">
              <h3 class="font-display text-lg font-semibold text-white">{{ title }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-zinc-400">{{ message }}</p>
            </div>
          </div>

          <div class="mt-7 flex justify-end gap-3">
            <button type="button" class="btn-ghost" :disabled="loading" @click="emit('cancel')">
              {{ cancelLabel }}
            </button>
            <button type="button" class="btn-danger" :disabled="loading" @click="emit('confirm')">
              <span
                v-if="loading"
                class="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white"
              />
              {{ loading ? 'Memproses...' : confirmLabel }}
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
