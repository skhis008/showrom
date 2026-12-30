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
  <section class="section-ink border-t border-white/10 py-20 sm:py-28">
    <div class="container-wide grid gap-12 lg:grid-cols-12 lg:gap-16">
      <motion.div
        class="lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
        :initial="{ opacity: 0, y: 28 }"
        :while-in-view="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, amount: 0.4 }"
        :transition="{ duration: 0.7, ease }"
      >
        <span class="eyebrow">02 — Keunggulan</span>
        <h2 class="mt-5 font-display text-4xl leading-[0.95] text-white sm:text-5xl">
          Standar showroom,
          <br />
          <em class="italic text-zinc-400">bukan sekadar jualan.</em>
        </h2>
        <p class="mt-6 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
          Kami menghadirkan pengalaman membeli mobil yang aman, transparan, dan bebas ribet dari
          awal hingga serah terima.
        </p>
        <div class="mt-10 flex items-center gap-4 font-mono text-[10px] uppercase tracking-[0.22em] text-zinc-500">
          <span class="h-px w-10 bg-white/20" />
          Sejak 2012
        </div>
      </motion.div>

      <div class="border-y border-white/10 lg:col-span-7">
        <motion.div
          v-for="(feature, index) in features"
          :key="feature.title"
          class="group grid grid-cols-[auto_1fr_auto] items-start gap-5 border-b border-white/10 py-7 last:border-b-0 sm:gap-8"
          :initial="{ opacity: 0, y: 24 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :viewport="{ once: true, amount: 0.3 }"
          :transition="{ duration: 0.6, delay: index * 0.08, ease }"
          :while-hover="{ x: 8 }"
        >
          <span class="pt-1.5 font-mono text-[10px] tracking-[0.18em] text-zinc-500">
            {{ String(index + 1).padStart(2, '0') }}
          </span>
          <div>
            <h3 class="font-display text-2xl leading-tight text-white sm:text-[28px]">
              {{ feature.title }}
            </h3>
            <p class="mt-2 max-w-lg text-sm leading-relaxed text-zinc-400">{{ feature.desc }}</p>
          </div>
          <span
            class="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 text-zinc-500 transition-colors duration-300 group-hover:border-crimson-500/50 group-hover:text-crimson-400"
          >
            <component :is="feature.icon" :size="17" />
          </span>
        </motion.div>
      </div>
    </div>
  </section>
</template>
