<script setup>
import { BadgeCheck, Calculator, RefreshCcw, ShieldCheck } from 'lucide-vue-next'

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
    <div v-reveal class="mx-auto max-w-2xl text-center">
      <span class="eyebrow">Keunggulan</span>
      <h2 class="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
        Kenapa memilih AutoPrime?
      </h2>
      <p class="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
        Kami menghadirkan pengalaman membeli mobil yang aman, transparan, dan bebas ribet dari awal
        hingga serah terima.
      </p>
    </div>

    <div class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="(feature, index) in features"
        :key="feature.title"
        v-reveal="{ delay: index * 90 }"
        class="card group relative overflow-hidden p-6 transition-all duration-500 hover:-translate-y-1.5 hover:border-crimson-500/30"
      >
        <div
          class="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-crimson-600/10 blur-2xl transition-all duration-500 group-hover:bg-crimson-600/25"
        />
        <span
          class="relative flex h-12 w-12 items-center justify-center rounded-xl border border-crimson-500/25 bg-crimson-600/10 text-crimson-300 transition-transform duration-500 group-hover:scale-110"
        >
          <component :is="feature.icon" :size="22" />
        </span>
        <h3 class="relative mt-5 font-display text-base font-semibold text-white">
          {{ feature.title }}
        </h3>
        <p class="relative mt-2 text-sm leading-relaxed text-zinc-400">{{ feature.desc }}</p>
      </div>
    </div>
  </section>
</template>
