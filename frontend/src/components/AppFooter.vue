<script setup lang="ts">
import { Github, Instagram, Mail } from 'lucide-vue-next'
import BrandLogo from './BrandLogo.vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="section-ink relative mt-24 border-t border-white/10 bg-ink-950">
    <div class="container-wide py-14">
      <div class="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <BrandLogo />
          <p class="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
            AutoPrime Showroom menghadirkan koleksi mobil terkurasi dengan proses yang
            transparan, inspeksi menyeluruh, dan pendampingan hingga serah terima.
          </p>
          <div class="mt-6 flex items-center gap-2">
            <a
              href="#"
              class="inline-flex h-9 w-9 items-center justify-center rounded-none border border-white/15 text-zinc-400 transition hover:border-white hover:bg-white hover:text-ink-950"
              aria-label="Instagram"
            >
              <Instagram :size="15" />
            </a>
            <a
              href="#"
              class="inline-flex h-9 w-9 items-center justify-center rounded-none border border-white/15 text-zinc-400 transition hover:border-white hover:bg-white hover:text-ink-950"
              aria-label="GitHub"
            >
              <Github :size="15" />
            </a>
            <a
              href="mailto:hello@autoprime.showroom"
              class="inline-flex h-9 w-9 items-center justify-center rounded-none border border-white/15 text-zinc-400 transition hover:border-white hover:bg-white hover:text-ink-950"
              aria-label="Email"
            >
              <Mail :size="15" />
            </a>
          </div>
        </div>

        <div>
          <h4 class="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-zinc-500">
            Navigasi
          </h4>
          <ul class="mt-5 space-y-3 text-sm text-zinc-300">
            <li>
              <RouterLink to="/" class="transition hover:text-crimson-400">Katalog Mobil</RouterLink>
            </li>
            <li>
              <RouterLink to="/admin" class="transition hover:text-crimson-400"
                >Dashboard Admin</RouterLink
              >
            </li>
            <li>
              <RouterLink to="/admin" class="transition hover:text-crimson-400"
                >Kelola Unit</RouterLink
              >
            </li>
          </ul>
        </div>

        <div>
          <h4 class="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-zinc-500">
            Layanan
          </h4>
          <ul class="mt-5 space-y-3 text-sm text-zinc-300">
            <li>Inspeksi 150 titik</li>
            <li>Garansi mesin 1 tahun</li>
            <li>Tukar tambah</li>
            <li>Simulasi kredit</li>
          </ul>
        </div>
      </div>

      <div
        class="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500 sm:flex-row sm:items-center"
      >
        <p>&copy; {{ year }} AutoPrime Showroom</p>
        <p>Vue 3 — Laravel — Motion</p>
      </div>
    </div>
  </footer>
</template>
