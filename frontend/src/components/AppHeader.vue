<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { AnimatePresence, motion } from 'motion-v'
import { ArrowUpRight, Menu, X } from 'lucide-vue-next'
import BrandLogo from './BrandLogo.vue'

const route = useRoute()
const scrolled = ref(false)
const mobileOpen = ref(false)

const onScroll = () => {
  scrolled.value = window.scrollY > 12
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  },
)

const linkClass = (active: boolean): string =>
  [
    'relative inline-flex items-center px-1 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.22em] transition-colors duration-200',
    active ? 'text-white' : 'text-zinc-500 hover:text-white',
  ].join(' ')
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 transition-colors duration-300"
    :class="
      scrolled || mobileOpen
        ? 'border-b border-white/10 bg-ink-950/90 backdrop-blur-md'
        : 'border-b border-white/[0.06] bg-transparent'
    "
  >
    <div
      v-if="!scrolled"
      class="hidden bg-crimson-500 px-6 py-1.5 text-center font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#faf7ee] sm:block"
    >
      Katalog Edisi 2026 — 100 Unit Terkurasi — Jakarta
    </div>
    <div
      class="container-wide flex items-center justify-between gap-6 transition-all duration-300"
      :class="scrolled ? 'h-16' : 'h-[76px]'"
    >
      <BrandLogo />

      <nav class="hidden items-center gap-8 md:flex" aria-label="Navigasi utama">
        <RouterLink to="/" :class="linkClass(route.path === '/')">
          Katalog
          <motion.span
            v-if="route.path === '/'"
            layout-id="nav-underline"
            class="absolute inset-x-0 bottom-0 h-px bg-crimson-500"
          />
        </RouterLink>
        <RouterLink to="/admin" :class="linkClass(route.path.startsWith('/admin'))">
          Admin
          <motion.span
            v-if="route.path.startsWith('/admin')"
            layout-id="nav-underline"
            class="absolute inset-x-0 bottom-0 h-px bg-crimson-500"
          />
        </RouterLink>
      </nav>

      <div class="hidden items-center gap-5 md:flex">
        <span class="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-600 lg:inline">
          Jakarta — 06°12′S
        </span>
        <RouterLink to="/admin" class="btn-primary px-4 py-2.5 text-[10px]">
          Kelola Unit
          <ArrowUpRight :size="13" />
        </RouterLink>
      </div>

      <motion.button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-none border border-white/15 text-zinc-200 transition hover:border-white hover:text-white md:hidden"
        :aria-expanded="mobileOpen"
        aria-label="Buka menu"
        :while-tap="{ scale: 0.94 }"
        @click="mobileOpen = !mobileOpen"
      >
        <AnimatePresence mode="wait" :initial="false">
          <motion.span
            :key="mobileOpen ? 'close' : 'open'"
            :initial="{ rotate: -90, opacity: 0 }"
            :animate="{ rotate: 0, opacity: 1 }"
            :exit="{ rotate: 90, opacity: 0 }"
            :transition="{ duration: 0.18 }"
            class="inline-flex"
          >
            <component :is="mobileOpen ? X : Menu" :size="19" />
          </motion.span>
        </AnimatePresence>
      </motion.button>
    </div>

    <AnimatePresence :initial="false">
      <motion.div
        v-if="mobileOpen"
        :initial="{ height: 0, opacity: 0 }"
        :animate="{ height: 'auto', opacity: 1 }"
        :exit="{ height: 0, opacity: 0 }"
        :transition="{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }"
        class="overflow-hidden border-t border-white/10 bg-ink-950 md:hidden"
      >
        <nav class="container-wide flex flex-col divide-y divide-white/10 py-2">
          <RouterLink
            to="/"
            class="py-4 font-mono text-[11px] uppercase tracking-[0.22em] transition"
            :class="route.path === '/' ? 'text-white' : 'text-zinc-400 hover:text-white'"
          >
            Katalog Mobil
          </RouterLink>
          <RouterLink
            to="/admin"
            class="py-4 font-mono text-[11px] uppercase tracking-[0.22em] transition"
            :class="route.path.startsWith('/admin') ? 'text-white' : 'text-zinc-400 hover:text-white'"
          >
            Dashboard Admin
          </RouterLink>
          <RouterLink to="/admin" class="btn-primary my-4 w-full">
            Kelola Unit
            <ArrowUpRight :size="14" />
          </RouterLink>
        </nav>
      </motion.div>
    </AnimatePresence>
  </header>
</template>
