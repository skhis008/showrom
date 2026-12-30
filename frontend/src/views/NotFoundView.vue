<script setup lang="ts">
import { ArrowLeft, Compass } from 'lucide-vue-next'
</script>

<template>
  <div class="container-wide flex min-h-[80vh] flex-col items-center justify-center py-28 text-center">
    <span class="eyebrow">
      <Compass :size="13" />
      Error 404
    </span>
    <p class="mt-6 font-display text-7xl font-extrabold tracking-tight text-gradient-crimson sm:text-9xl">
      404
    </p>
    <h1 class="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
      Halaman tidak ditemukan
    </h1>
    <p class="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
      Sepertinya Anda tersesat di jalan yang salah. Mari kembali ke katalog dan temukan mobil
      impian Anda.
    </p>
    <RouterLink to="/" class="btn-primary mt-8">
      <ArrowLeft :size="16" />
      Kembali ke Katalog
    </RouterLink>
  </div>
</template>
