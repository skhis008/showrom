<script setup lang="ts">
import { motion } from 'motion-v'
import { Star } from 'lucide-vue-next'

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
  <section class="border-t border-white/10 py-20 sm:py-28">
    <div class="container-wide">
      <div class="mb-12 grid items-end gap-6 lg:grid-cols-12">
        <motion.div
          class="lg:col-span-7"
          :initial="{ opacity: 0, y: 28 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :viewport="{ once: true, amount: 0.4 }"
          :transition="{ duration: 0.7, ease }"
        >
          <span class="eyebrow">03 — Testimoni</span>
          <h2 class="mt-5 font-display text-4xl leading-[0.95] text-white sm:text-5xl">
            Cerita dari
            <br />
            <em class="italic text-zinc-400">pemilik mobil.</em>
          </h2>
        </motion.div>
        <motion.p
          class="text-sm leading-relaxed text-zinc-400 lg:col-span-5 lg:justify-self-end lg:text-right"
          :initial="{ opacity: 0, y: 20 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :viewport="{ once: true, amount: 0.4 }"
          :transition="{ duration: 0.7, delay: 0.1, ease }"
        >
          Cerita nyata dari pelanggan yang sudah menemukan mobil impiannya di AutoPrime.
        </motion.p>
      </div>

      <div class="grid border-t border-white/10 md:grid-cols-3">
        <motion.figure
          v-for="(testimonial, index) in testimonials"
          :key="testimonial.name"
          class="flex flex-col border-b border-white/10 pt-8 pb-8 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0 md:[&:not(:first-child)]:border-l"
          :initial="{ opacity: 0, y: 26 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :viewport="{ once: true, amount: 0.35 }"
          :transition="{ duration: 0.6, delay: index * 0.1, ease }"
        >
          <div class="flex items-center justify-between">
            <span class="font-mono text-[10px] tracking-[0.2em] text-zinc-600">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <div class="flex gap-0.5">
              <Star
                v-for="n in 5"
                :key="n"
                :size="11"
                class="fill-crimson-500 text-crimson-500"
              />
            </div>
          </div>

          <blockquote class="mt-5 flex-1 font-display text-[22px] leading-snug text-zinc-100">
            &ldquo;{{ testimonial.text }}&rdquo;
          </blockquote>

          <figcaption class="mt-7">
            <p class="text-sm font-medium text-white">{{ testimonial.name }}</p>
            <p class="mt-1 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500">
              {{ testimonial.role }} · {{ testimonial.city }}
            </p>
          </figcaption>
        </motion.figure>
      </div>
    </div>
  </section>
</template>
