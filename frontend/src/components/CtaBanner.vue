<script setup>
import { ArrowRight, MessageCircle } from 'lucide-vue-next'

const waLink =
  'https://wa.me/6281234567890?text=' +
  encodeURIComponent('Halo AutoPrime Showroom, saya ingin konsultasi mencari mobil.')
</script>

<template>
  <section class="container-wide py-8 sm:py-12">
    <div
      v-reveal
      class="relative overflow-hidden rounded-3xl border border-crimson-500/25 bg-gradient-to-br from-crimson-700/40 via-ink-900 to-ink-900 p-8 sm:p-12"
    >
      <div
        class="pointer-events-none absolute -right-16 -top-20 h-64 w-64 animate-pulse-glow rounded-full bg-crimson-600/30 blur-3xl"
      />
      <div
        class="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-crimson-800/30 blur-3xl"
      />

      <div
        class="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center"
      >
        <div class="max-w-2xl">
          <span class="eyebrow">Siap memulai?</span>
          <h2
            class="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl"
          >
            Mobil berikutnya ada di garasi kami.
          </h2>
          <p class="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Jelajahi ratusan unit terkurasi atau konsultasikan kebutuhan Anda dengan tim AutoPrime.
            Gratis, tanpa komitmen.
          </p>
        </div>

        <div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <a href="#koleksi" class="btn-primary">
            Jelajahi Katalog
            <ArrowRight :size="16" />
          </a>
          <a :href="waLink" target="_blank" rel="noopener" class="btn-ghost">
            <MessageCircle :size="16" />
            Hubungi Sales
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
