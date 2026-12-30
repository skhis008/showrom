<script setup lang="ts">
import { motion } from 'motion-v'
import { BadgeCheck, Calculator, RefreshCcw, ShieldCheck } from 'lucide-vue-next'

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

const features = [
  {
    icon: ShieldCheck,
    title: 'Inspeksi 150 Titik',
    desc: 'Setiap unit melewati pemeriksaan menyeluruh sebelum masuk ke katalog kami.',
  },
  {
    icon: BadgeCheck,
    title: 'Garansi Mesin 1 Tahun',
    desc: 'Tenang berkendara dengan jaminan mesin serta dokumen yang lengkap dan legal.',
  },
  {
    icon: RefreshCcw,
    title: 'Tukar Tambah Mudah',
    desc: 'Tukar mobil lama Anda dengan penilaian harga yang jujur dan transparan.',
  },
  {
    icon: Calculator,
    title: 'Simulasi Kredit',
    desc: 'Tim kami membantu menghitung cicilan yang paling sesuai dengan budget Anda.',
  },
]
</script>

<template>
  <section class="container-wide py-16 sm:py-20">
    <motion.div
      class="mx-auto max-w-2xl text-center"
      :initial="{ opacity: 0, y: 26 }"
      :while-in-view="{ opacity: 1, y: 0 }"
      :viewport="{ once: true, amount: 0.5 }"
      :transition="{ duration: 0.65, ease }"
    >
      <span class="eyebrow">Keunggulan</span>
      <h2 class="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
        Kenapa memilih AutoPrime?
      </h2>
      <p class="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
        Kami menghadirkan pengalaman membeli mobil yang aman, transparan, dan bebas ribet dari awal
        hingga serah terima.
      </p>
    </motion.div>

    <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <motion.div
        v-for="(feature, index) in features"
        :key="feature.title"
        class="card group relative overflow-hidden p-6 transition-colors duration-500 hover:border-crimson-500/30"
        :initial="{ opacity: 0, y: 30, scale: 0.97 }"
        :while-in-view="{ opacity: 1, y: 0, scale: 1 }"
        :viewport="{ once: true, amount: 0.35 }"
        :transition="{ duration: 0.6, delay: index * 0.09, ease }"
        :while-hover="{ y: -8 }"
      >
        <div
          class="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-crimson-600/10 blur-2xl transition-all duration-500 group-hover:bg-crimson-600/25"
        />
        <motion.span
          class="relative flex h-12 w-12 items-center justify-center rounded-xl border border-crimson-500/25 bg-crimson-600/10 text-crimson-300"
          :while-hover="{ scale: 1.12, rotate: -6 }"
          :transition="{ type: 'spring', stiffness: 320, damping: 16 }"
        >
          <component :is="feature.icon" :size="22" />
        </motion.span>
        <h3 class="relative mt-5 font-display text-base font-semibold text-white">
          {{ feature.title }}
        </h3>
        <p class="relative mt-2 text-sm leading-relaxed text-zinc-400">{{ feature.desc }}</p>
      </motion.div>
    </div>
  </section>
</template>
