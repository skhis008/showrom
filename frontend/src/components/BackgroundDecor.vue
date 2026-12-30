<template>
  <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950">
    <div class="absolute inset-0 bg-grid opacity-60 mask-fade-b" />
    <div
      class="absolute -left-40 -top-48 h-[40rem] w-[40rem] animate-float-slow rounded-full bg-crimson-600/20 blur-[140px]"
    />
    <div
      class="absolute -right-48 top-[22rem] h-[36rem] w-[36rem] animate-float rounded-full bg-crimson-800/20 blur-[140px]"
    />
    <div
      class="absolute bottom-[-8rem] left-1/3 h-[30rem] w-[30rem] rounded-full bg-fuchsia-900/10 blur-[150px]"
    />
    <div class="absolute inset-0 bg-noise opacity-[0.035] mix-blend-soft-light" />
    <div
      class="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-crimson-500/40 to-transparent"
    />
  </div>
</template>
