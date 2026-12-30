<script setup lang="ts">
import { computed } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const props = defineProps({
  page: { type: Number, required: true },
  totalPages: { type: Number, required: true },
})

const emit = defineEmits<{ (e: 'update:page', page: number): void }>()

const items = computed<(number | string)[]>(() => {
  const total = props.totalPages
  const current = props.page
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)

  const result: (number | string)[] = [1]
  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)

  if (start > 2) result.push('...')
  for (let i = start; i <= end; i++) result.push(i)
  if (end < total - 1) result.push('...')
  result.push(total)
  return result
})

const go = (p: number | string): void => {
  if (typeof p !== 'number' || p < 1 || p > props.totalPages || p === props.page) return
  emit('update:page', p)
}
</script>

<template>
  <nav v-if="totalPages > 1" class="flex items-center justify-center gap-2" aria-label="Paginasi">
    <button
      type="button"
      class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.08] disabled:pointer-events-none disabled:opacity-40"
      :disabled="page <= 1"
      aria-label="Halaman sebelumnya"
      @click="go(page - 1)"
    >
      <ChevronLeft :size="17" />
    </button>

    <template v-for="(item, index) in items" :key="`${item}-${index}`">
      <span v-if="item === '...'" class="px-1 text-sm text-zinc-500">…</span>
      <button
        v-else
        type="button"
        class="inline-flex h-10 min-w-10 items-center justify-center rounded-xl border px-3 text-sm font-semibold transition"
        :class="
          item === page
            ? 'border-crimson-500 bg-crimson-600 text-white shadow-[0_10px_26px_-10px_rgba(225,29,72,0.9)]'
            : 'border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/20 hover:bg-white/[0.08]'
        "
        :aria-current="item === page ? 'page' : undefined"
        @click="go(item)"
      >
        {{ item }}
      </button>
    </template>

    <button
      type="button"
      class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-white/20 hover:bg-white/[0.08] disabled:pointer-events-none disabled:opacity-40"
      :disabled="page >= totalPages"
      aria-label="Halaman berikutnya"
      @click="go(page + 1)"
    >
      <ChevronRight :size="17" />
    </button>
  </nav>
</template>
