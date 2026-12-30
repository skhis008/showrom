<script setup lang="ts">
import { ref } from 'vue'
import { AnimatePresence, motion } from 'motion-v'
import { Plus } from 'lucide-vue-next'

const faqs = [
  {
    q: 'Bagaimana cara memastikan kondisi mobil benar-benar bagus?',
    a: 'Setiap unit melewati inspeksi 150 titik yang mencakup mesin, kaki-kaki, interior, kelistrikan, hingga kelengkapan dokumen. Anda juga dapat meminta jadwal test drive dan melihat unit langsung di showroom sebelum memutuskan.',
  },
  {
    q: 'Apakah harga yang tertera bisa dinegosiasikan?',
    a: 'Harga di katalog merupakan harga acuan terbaik kami. Untuk penawaran khusus, tukar tambah, atau pembelian beberapa unit, silakan konsultasikan langsung dengan tim sales melalui WhatsApp.',
  },
  {
    q: 'Apakah tersedia simulasi kredit dan tukar tambah?',
    a: 'Tentu. Tim kami membantu simulasi kredit dengan berbagai tenor dan DP, serta memberikan penilaian tukar tambah yang jujur dan transparan untuk mobil lama Anda.',
  },
  {
    q: 'Berapa lama proses serah terima setelah pembelian?',
    a: 'Setelah dokumen dan pembayaran lengkap, proses serah terima biasanya selesai dalam 1–3 hari kerja. Untuk unit ready stock, Anda bisa membawanya pulang lebih cepat setelah verifikasi.',
  },
  {
    q: 'Apakah semua unit memiliki garansi?',
    a: 'Unit tersedia dilengkapi garansi mesin 1 tahun serta jaminan keabsahan dokumen. Detail cakupan garansi akan dijelaskan oleh tim kami sebelum transaksi.',
  },
]

const openIndex = ref(0)

const toggle = (index: number): void => {
  openIndex.value = openIndex.value === index ? -1 : index
}
</script>

<template>
  <section class="border-t border-white/10 py-20 sm:py-28">
    <div class="container-wide grid gap-12 lg:grid-cols-12 lg:gap-16">
      <motion.div
        class="lg:sticky lg:top-28 lg:col-span-5 lg:self-start"
        :initial="{ opacity: 0, y: 28 }"
        :while-in-view="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, amount: 0.4 }"
        :transition="{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }"
      >
        <span class="eyebrow">04 — Tanya Jawab</span>
        <h2 class="mt-5 max-w-md font-display text-4xl leading-[0.95] text-white sm:text-5xl">
          Masih ragu
          <br />
          <em class="italic text-zinc-400">sebelum datang?</em>
        </h2>
        <p class="mt-6 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
          Kami rangkum pertanyaan yang paling sering diajukan calon pembeli. Butuh jawaban lebih
          spesifik? Tim AutoPrime siap membantu.
        </p>
        <div
          class="mt-10 flex max-w-xs items-center gap-3 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400"
        >
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
            <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Rata-rata dibalas dalam 5 menit
        </div>
      </motion.div>

      <div class="border-t border-white/10 lg:col-span-7">
        <motion.div
          v-for="(item, index) in faqs"
          :key="item.q"
          :initial="{ opacity: 0, y: 20 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :viewport="{ once: true, amount: 0.3 }"
          :transition="{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }"
          class="border-b border-white/10"
        >
          <button
            type="button"
            class="group flex w-full items-start justify-between gap-6 py-6 text-left"
            :aria-expanded="openIndex === index"
            @click="toggle(index)"
          >
            <span class="flex min-w-0 gap-4 sm:gap-6">
              <span class="pt-1.5 font-mono text-[10px] tracking-[0.18em] text-zinc-600">
                {{ String(index + 1).padStart(2, '0') }}
              </span>
              <span
                class="font-display text-xl leading-snug text-white transition-colors duration-300 group-hover:text-crimson-300 sm:text-2xl"
              >
                {{ item.q }}
              </span>
            </span>
            <span
              class="mt-1 flex h-7 w-7 shrink-0 items-center justify-center border border-white/15 text-zinc-400"
            >
              <motion.span
                class="inline-flex"
                :animate="{ rotate: openIndex === index ? 45 : 0 }"
                :transition="{ type: 'spring', stiffness: 300, damping: 24 }"
              >
                <Plus :size="15" />
              </motion.span>
            </span>
          </button>
          <AnimatePresence :initial="false">
            <motion.div
              v-if="openIndex === index"
              :initial="{ height: 0, opacity: 0 }"
              :animate="{ height: 'auto', opacity: 1 }"
              :exit="{ height: 0, opacity: 0 }"
              :transition="{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }"
              class="overflow-hidden"
            >
              <p class="max-w-xl pb-7 text-sm leading-relaxed text-zinc-400 sm:pl-[3.25rem]">
                {{ item.a }}
              </p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  </section>
</template>
