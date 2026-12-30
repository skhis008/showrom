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
  <nav v-if="totalPages > 1" class="flex items-center justify-center gap-1.5" aria-label="Paginasi">
    <button
      type="button"
      class="inline-flex h-9 w-9 items-center justify-center rounded-none border border-white/15 text-zinc-400 transition hover:border-white hover:text-white disabled:pointer-events-none disabled:opacity-30"
      :disabled="page <= 1"
      aria-label="Halaman sebelumnya"
      @click="go(page - 1)"
    >
      <ChevronLeft :size="16" />
    </button>

    <template v-for="(item, index) in items" :key="`${item}-${index}`">
      <span v-if="item === '...'" class="px-1 font-mono text-[11px] text-zinc-600">…</span>
      <button
        v-else
        type="button"
        class="inline-flex h-9 min-w-9 items-center justify-center rounded-none border px-2.5 font-mono text-[11px] transition"
        :class="
          item === page
            ? 'border-white bg-white text-ink-950'
            : 'border-white/15 text-zinc-400 hover:border-white hover:text-white'
        "
        :aria-current="item === page ? 'page' : undefined"
        @click="go(item)"
      >
        {{ item }}
      </button>
    </template>

    <button
      type="button"
      class="inline-flex h-9 w-9 items-center justify-center rounded-none border border-white/15 text-zinc-400 transition hover:border-white hover:text-white disabled:pointer-events-none disabled:opacity-30"
      :disabled="page >= totalPages"
      aria-label="Halaman berikutnya"
      @click="go(page + 1)"
    >
      <ChevronRight :size="16" />
    </button>
  </nav>
</template>
