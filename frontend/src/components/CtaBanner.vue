<script setup lang="ts">
import { motion } from 'motion-v'
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

const waLink =
  'https://wa.me/6281234567890?text=' +
  encodeURIComponent('Halo AutoPrime Showroom, saya ingin konsultasi mencari mobil.')
</script>

<template>
  <section class="py-8 sm:py-12">
    <div class="container-wide">
      <motion.div
        class="section-ink relative overflow-hidden border border-white/15 bg-ink-950 px-6 py-16 shadow-[6px_6px_0_rgba(244,239,230,0.14)] sm:px-12 sm:py-20 lg:px-16"
        :initial="{ opacity: 0, y: 32 }"
        :while-in-view="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, amount: 0.35 }"
        :transition="{ duration: 0.75, ease }"
      >
        <div class="bg-grid pointer-events-none absolute inset-0 opacity-60" />
        <div class="pointer-events-none absolute inset-x-0 top-0 h-px bg-crimson-500" />

        <div class="relative grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            class="lg:col-span-8"
            :initial="{ opacity: 0, x: -20 }"
            :while-in-view="{ opacity: 1, x: 0 }"
            :viewport="{ once: true, amount: 0.4 }"
            :transition="{ duration: 0.65, delay: 0.1, ease }"
          >
            <span class="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">
              05 — Mulai
            </span>
            <h2
              class="mt-5 font-display text-5xl leading-[0.9] text-white sm:text-6xl lg:text-7xl"
            >
              Mobil berikutnya
              <br />
              <em class="italic text-crimson-400">ada di garasi kami.</em>
            </h2>
          </motion.div>

          <motion.div
            class="lg:col-span-4"
            :initial="{ opacity: 0, x: 20 }"
            :while-in-view="{ opacity: 1, x: 0 }"
            :viewport="{ once: true, amount: 0.4 }"
            :transition="{ duration: 0.65, delay: 0.2, ease }"
          >
            <p class="text-sm leading-relaxed text-zinc-400">
              Jelajahi ratusan unit terkurasi atau konsultasikan kebutuhan Anda dengan tim
              AutoPrime. Gratis, tanpa komitmen.
            </p>
            <div class="mt-7 flex flex-col gap-3">
              <motion.a
                href="#koleksi"
                class="btn-primary w-full"
                :while-hover="{ x: 4 }"
                :while-tap="{ scale: 0.98 }"
                :transition="{ type: 'spring', stiffness: 400, damping: 24 }"
              >
                Jelajahi Katalog
                <ArrowRight :size="15" />
              </motion.a>
              <motion.a
                :href="waLink"
                target="_blank"
                rel="noopener"
                class="btn-ghost w-full"
                :while-hover="{ x: 4 }"
                :while-tap="{ scale: 0.98 }"
                :transition="{ type: 'spring', stiffness: 400, damping: 24 }"
              >
                Hubungi Sales
                <ArrowUpRight :size="15" />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  </section>
</template>
