<script setup lang="ts">
import { CarFront, Github, Instagram, Mail } from 'lucide-vue-next'
import BrandLogo from './BrandLogo.vue'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="relative mt-24 border-t border-white/[0.07] bg-ink-950/60">
    <div class="container-wide py-12">
      <div class="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <BrandLogo />
          <p class="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
            AutoPrime Showroom menghadirkan koleksi mobil berkualitas dengan pengalaman
            pemilihan yang transparan, cepat, dan modern.
          </p>
          <div class="mt-5 flex items-center gap-2">
            <a
              href="#"
              class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-crimson-500/40 hover:text-crimson-300"
              aria-label="Instagram"
            >
              <Instagram :size="16" />
            </a>
            <a
              href="#"
              class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-crimson-500/40 hover:text-crimson-300"
              aria-label="GitHub"
            >
              <Github :size="16" />
            </a>
            <a
              href="mailto:hello@autoprime.showroom"
              class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-400 transition hover:border-crimson-500/40 hover:text-crimson-300"
              aria-label="Email"
            >
              <Mail :size="16" />
            </a>
          </div>
        </div>

        <div>
          <h4 class="font-display text-sm font-semibold text-white">Navigasi</h4>
          <ul class="mt-4 space-y-2.5 text-sm text-zinc-400">
            <li>
              <RouterLink to="/" class="transition hover:text-crimson-300">Katalog Mobil</RouterLink>
            </li>
            <li>
              <RouterLink to="/admin" class="transition hover:text-crimson-300"
                >Dashboard Admin</RouterLink
              >
            </li>
            <li>
              <RouterLink to="/admin" class="transition hover:text-crimson-300"
                >Kelola Unit</RouterLink
              >
            </li>
          </ul>
        </div>

        <div>
          <h4 class="font-display text-sm font-semibold text-white">Layanan</h4>
          <ul class="mt-4 space-y-2.5 text-sm text-zinc-400">
            <li>Inspeksi 150 titik</li>
            <li>Garansi mesin 1 tahun</li>
            <li>Tukar tambah</li>
            <li>Simulasi kredit</li>
          </ul>
        </div>
      </div>

      <div
        class="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-zinc-500 sm:flex-row"
      >
        <p>&copy; {{ year }} AutoPrime Showroom. Seluruh hak cipta dilindungi.</p>
        <p class="inline-flex items-center gap-1.5">
          <CarFront :size="13" class="text-crimson-500" />
          Dibangun dengan Vue 3 &amp; Laravel
        </p>
      </div>
    </div>
  </footer>
</template>
