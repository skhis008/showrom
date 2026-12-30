<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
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

const linkClass = (active) =>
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
    <div class="container-wide flex h-[72px] items-center justify-between gap-4">
      <BrandLogo />

      <nav class="hidden items-center gap-1 md:flex" aria-label="Navigasi utama">
        <RouterLink to="/" :class="linkClass(route.path === '/')">
          Katalog
          <span
            v-if="route.path === '/'"
            class="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-gradient-to-r from-crimson-500 to-crimson-700"
          />
        </RouterLink>
        <RouterLink to="/admin" :class="linkClass(route.path.startsWith('/admin'))">
          Admin
          <span
            v-if="route.path.startsWith('/admin')"
            class="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-gradient-to-r from-crimson-500 to-crimson-700"
          />
        </RouterLink>
      </nav>

      <div class="hidden items-center gap-2 md:flex">
        <RouterLink to="/admin" class="btn-primary px-4 py-2.5 text-xs">
          <LayoutDashboard :size="15" />
          Kelola Unit
        </RouterLink>
      </div>

      <button
        type="button"
        class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200 transition hover:bg-white/[0.08] md:hidden"
        :aria-expanded="mobileOpen"
        aria-label="Buka menu"
        @click="mobileOpen = !mobileOpen"
      >
        <component :is="mobileOpen ? X : Menu" :size="20" />
      </button>
    </div>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="opacity-0 -translate-y-2"
    >
      <div
        v-if="mobileOpen"
        class="border-t border-white/[0.07] bg-ink-950/95 backdrop-blur-xl md:hidden"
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
      </div>
    </Transition>
  </header>
</template>
