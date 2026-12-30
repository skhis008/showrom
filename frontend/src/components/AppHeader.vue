<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { AnimatePresence, motion } from 'motion-v'
import { LayoutDashboard, Menu, X } from 'lucide-vue-next'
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
    'relative inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200',
    active ? 'text-white' : 'text-zinc-400 hover:text-white',
  ].join(' ')
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-40 transition-all duration-300"
    :class="
      scrolled || mobileOpen
        ? 'border-b border-white/[0.07] bg-ink-950/75 backdrop-blur-xl'
        : 'border-b border-transparent bg-transparent'
    "
  >
    <div
      class="container-wide flex items-center justify-between gap-4 transition-all duration-300"
      :class="scrolled ? 'h-16' : 'h-[72px]'"
    >
      <BrandLogo />

      <nav class="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
        <RouterLink to="/" :class="linkClass(route.path === '/')">
          Katalog
          <motion.span
            v-if="route.path === '/'"
            layout-id="nav-underline"
            class="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-gradient-to-r from-crimson-500 to-crimson-700"
          />
        </RouterLink>
        <RouterLink to="/admin" :class="linkClass(route.path.startsWith('/admin'))">
          Admin
          <motion.span
            v-if="route.path.startsWith('/admin')"
            layout-id="nav-underline"
            class="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-gradient-to-r from-crimson-500 to-crimson-700"
          />
        </RouterLink>
      </nav>

      <div class="hidden items-center gap-2 md:flex">
        <motion.div :while-hover="{ scale: 1.04 }" :while-tap="{ scale: 0.97 }">
          <RouterLink to="/admin" class="btn-primary px-4 py-2.5 text-xs">
            <LayoutDashboard :size="15" />
            Kelola Unit
          </RouterLink>
        </motion.div>
      </div>

      <motion.button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200 transition hover:bg-white/[0.08] md:hidden"
        :aria-expanded="mobileOpen"
        aria-label="Buka menu"
        :while-tap="{ scale: 0.92 }"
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
            <component :is="mobileOpen ? X : Menu" :size="20" />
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
        class="overflow-hidden border-t border-white/[0.07] bg-ink-950/95 backdrop-blur-xl md:hidden"
      >
        <nav class="container-wide flex flex-col gap-1 py-4">
          <RouterLink
            to="/"
            class="rounded-xl px-4 py-3 text-sm font-medium transition"
            :class="
              route.path === '/'
                ? 'bg-crimson-600/15 text-crimson-300'
                : 'text-zinc-300 hover:bg-white/5'
            "
          >
            Katalog Mobil
          </RouterLink>
          <RouterLink
            to="/admin"
            class="rounded-xl px-4 py-3 text-sm font-medium transition"
            :class="
              route.path.startsWith('/admin')
                ? 'bg-crimson-600/15 text-crimson-300'
                : 'text-zinc-300 hover:bg-white/5'
            "
          >
            Dashboard Admin
          </RouterLink>
          <RouterLink to="/admin" class="btn-primary mt-2 w-full">
            <LayoutDashboard :size="16" />
            Kelola Unit
          </RouterLink>
        </nav>
      </motion.div>
    </AnimatePresence>
  </header>
</template>
