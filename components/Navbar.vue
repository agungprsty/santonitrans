<script setup>
import { ref } from 'vue'

const isOpen = ref(false)
const toggleMenu = () => {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <!-- Navbar -->
  <header class="sticky top-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
    <div class="max-w-7xl mx-auto container-px">
      <div class="flex items-center justify-between py-3">
        <a href="#" class="flex items-center gap-2">
          <span class="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-emerald-500 text-white font-bold">T</span>
          <span class="font-semibold text-lg">Santoni Trans</span>
        </a>
        <nav class="hidden md:flex items-center gap-6 font-medium">
          <a href="#tentang" class="hover:text-emerald-600">Tentang Kami</a>
          <a href="#mengapa" class="hover:text-emerald-600">Mengapa Kami?</a>
          <a href="#tos" class="hover:text-emerald-600">Syarat Ketentuan</a>
          <a href="#armada" class="hover:text-emerald-600">Unit</a>
          <a href="#galeri" class="hover:text-emerald-600">Galeri</a>
          <a href="#testimoni" class="hover:text-emerald-600">Testimoni</a>
          <a href="#kontak" class="hover:text-emerald-600">Kontak</a>
        </nav>
        <button
          @click="toggleMenu"
          class="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-slate-200"
        >
          <span class="sr-only">Menu</span>
          <span v-if="!isOpen">☰</span>
          <span v-else>✕</span>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div v-show="isOpen" class="md:hidden pb-3 animate-fade">
        <nav class="flex flex-col gap-2 font-medium">
          <a href="#tentang" class="py-2 border-b">Tentang Kami</a>
          <a href="#mengapa" class="py-2 border-b">Mengapa Kami?</a>
          <a href="#tos" class="py-2 border-b">Syarat Ketentuan</a>
          <a href="#armada" class="py-2 border-b">Unit</a>
          <a href="#galeri" class="py-2 border-b">Galeri</a>
          <a href="#testimoni" class="py-2 border-b">Testimoni</a>
          <a href="#kontak" class="py-2">Kontak</a>
        </nav>
      </div>
    </div>
  </header>
</template>

<style>
.animate-fade {
  animation: fadeIn 0.3s ease-in-out;
}
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
