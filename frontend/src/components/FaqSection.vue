<script setup lang="ts">
import { ref } from 'vue'
import { AnimatePresence, motion } from 'motion-v'
import { ChevronDown, HelpCircle } from 'lucide-vue-next'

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
  <section class="container-wide py-16 sm:py-20">
    <div class="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <motion.div
        :initial="{ opacity: 0, y: 28 }"
        :while-in-view="{ opacity: 1, y: 0 }"
        :viewport="{ once: true, amount: 0.4 }"
        :transition="{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }"
        class="lg:sticky lg:top-28 lg:self-start"
      >
        <span class="eyebrow">
          <HelpCircle :size="13" />
          Tanya Jawab
        </span>
        <h2 class="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Masih ragu sebelum datang ke showroom?
        </h2>
        <p class="mt-3 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
          Kami rangkum pertanyaan yang paling sering diajukan calon pembeli. Butuh jawaban lebih
          spesifik? Tim AutoPrime siap membantu.
        </p>
        <div
          class="mt-6 inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-zinc-400"
        >
          <span class="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          Rata-rata dibalas dalam 5 menit
        </div>
      </motion.div>

      <div class="flex flex-col gap-3">
        <motion.div
          v-for="(item, index) in faqs"
          :key="item.q"
          :initial="{ opacity: 0, y: 22 }"
          :while-in-view="{ opacity: 1, y: 0 }"
          :viewport="{ once: true, amount: 0.3 }"
          :transition="{ duration: 0.55, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }"
          class="card overflow-hidden"
          :class="openIndex === index ? 'border-crimson-500/30' : ''"
        >
          <button
            type="button"
            class="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
            :aria-expanded="openIndex === index"
            @click="toggle(index)"
          >
            <span class="font-display text-sm font-semibold text-white sm:text-base">
              {{ item.q }}
            </span>
            <motion.span
              class="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300"
              :animate="{ rotate: openIndex === index ? 180 : 0 }"
              :transition="{ type: 'spring', stiffness: 300, damping: 24 }"
            >
              <ChevronDown :size="16" />
            </motion.span>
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
              <p class="px-5 pb-5 text-sm leading-relaxed text-zinc-400 sm:px-6">{{ item.a }}</p>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  </section>
</template>
