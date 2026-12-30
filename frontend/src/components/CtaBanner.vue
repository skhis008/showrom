<script setup lang="ts">
import { motion } from 'motion-v'
import { ArrowRight, MessageCircle } from 'lucide-vue-next'

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

const waLink =
  'https://wa.me/6281234567890?text=' +
  encodeURIComponent('Halo AutoPrime Showroom, saya ingin konsultasi mencari mobil.')
</script>

<template>
  <section class="container-wide py-8 sm:py-12">
    <motion.div
      class="relative overflow-hidden rounded-3xl border border-crimson-500/25 bg-gradient-to-br from-crimson-700/40 via-ink-900 to-ink-900 p-8 sm:p-12"
      :initial="{ opacity: 0, y: 32, scale: 0.98 }"
      :while-in-view="{ opacity: 1, y: 0, scale: 1 }"
      :viewport="{ once: true, amount: 0.35 }"
      :transition="{ duration: 0.7, ease }"
    >
      <motion.div
        class="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-crimson-600/30 blur-3xl"
        :animate="{ opacity: [0.5, 0.9, 0.5], scale: [1, 1.15, 1] }"
        :transition="{ duration: 6, repeat: Infinity, ease: 'easeInOut' }"
      />
      <motion.div
        class="pointer-events-none absolute -bottom-24 left-1/4 h-56 w-56 rounded-full bg-crimson-800/30 blur-3xl"
        :animate="{ opacity: [0.4, 0.8, 0.4], x: [0, 24, 0] }"
        :transition="{ duration: 8, repeat: Infinity, ease: 'easeInOut' }"
      />

      <div
        class="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center"
      >
        <motion.div
          class="max-w-2xl"
          :initial="{ opacity: 0, x: -20 }"
          :while-in-view="{ opacity: 1, x: 0 }"
          :viewport="{ once: true, amount: 0.4 }"
          :transition="{ duration: 0.6, delay: 0.12, ease }"
        >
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
        </motion.div>

        <motion.div
          class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          :initial="{ opacity: 0, x: 20 }"
          :while-in-view="{ opacity: 1, x: 0 }"
          :viewport="{ once: true, amount: 0.4 }"
          :transition="{ duration: 0.6, delay: 0.22, ease }"
        >
          <motion.a
            href="#koleksi"
            class="btn-primary"
            :while-hover="{ scale: 1.05, y: -2 }"
            :while-tap="{ scale: 0.96 }"
            :transition="{ type: 'spring', stiffness: 400, damping: 22 }"
          >
            Jelajahi Katalog
            <ArrowRight :size="16" />
          </motion.a>
          <motion.a
            :href="waLink"
            target="_blank"
            rel="noopener"
            class="btn-ghost"
            :while-hover="{ scale: 1.05, y: -2 }"
            :while-tap="{ scale: 0.96 }"
            :transition="{ type: 'spring', stiffness: 400, damping: 22 }"
          >
            <MessageCircle :size="16" />
            Hubungi Sales
          </motion.a>
        </motion.div>
      </div>
    </motion.div>
  </section>
</template>
