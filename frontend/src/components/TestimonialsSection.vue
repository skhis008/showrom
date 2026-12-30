<script setup lang="ts">
import { motion } from 'motion-v'
import { Quote, Star } from 'lucide-vue-next'

const ease: [number, number, number, number] = [0.16, 1, 0.3, 1]

const testimonials = [
  {
    name: 'Rizky Pratama',
    role: 'Pembeli Avanza',
    city: 'Jakarta',
    text: 'Prosesnya cepat dan transparan. Unit sesuai deskripsi, dokumen lengkap, pengiriman tepat waktu.',
  },
  {
    name: 'Dewi Anggraini',
    role: 'Pembeli HR-V',
    city: 'Bandung',
    text: 'Salesnya ramah dan tidak memaksa. Simulasi kredit dibantu sampai cicilan cocok dengan budget.',
  },
  {
    name: 'Bagas Saputra',
    role: 'Pembeli Xpander',
    city: 'Surabaya',
    text: 'Inspeksinya benar-benar detail. Saya mendapat laporan kondisi mobil sebelum memutuskan membeli.',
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
      <span class="eyebrow">Testimoni</span>
      <h2 class="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
        Dipercaya banyak pemilik mobil
      </h2>
      <p class="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
        Cerita nyata dari pelanggan yang sudah menemukan mobil impiannya di AutoPrime.
      </p>
    </motion.div>

    <div class="mt-10 grid gap-4 md:grid-cols-3">
      <motion.figure
        v-for="(testimonial, index) in testimonials"
        :key="testimonial.name"
        class="card group flex flex-col p-6 transition-colors duration-500 hover:border-crimson-500/25"
        :initial="{ opacity: 0, y: 32 }"
        :while-in-view="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, amount: 0.35 }"
        :transition="{ duration: 0.6, delay: index * 0.1, ease }"
        :while-hover="{ y: -8 }"
      >
        <div class="flex items-center justify-between">
          <Quote
            :size="26"
            class="text-crimson-500/40 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110"
          />
          <div class="flex gap-1">
            <Star v-for="n in 5" :key="n" :size="14" class="fill-amber-400 text-amber-400" />
          </div>
        </div>
        <blockquote class="mt-4 flex-1 text-sm leading-relaxed text-zinc-300">
          &ldquo;{{ testimonial.text }}&rdquo;
        </blockquote>
        <figcaption class="mt-5 flex items-center gap-3 border-t border-white/[0.07] pt-4">
          <span
            class="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-crimson-500 to-crimson-700 font-display text-sm font-bold text-white"
          >
            {{ testimonial.name.charAt(0) }}
          </span>
          <div>
            <p class="text-sm font-semibold text-white">{{ testimonial.name }}</p>
            <p class="text-xs text-zinc-500">{{ testimonial.role }} · {{ testimonial.city }}</p>
          </div>
        </figcaption>
      </motion.figure>
    </div>
  </section>
</template>
