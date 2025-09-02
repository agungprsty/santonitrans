<script setup>
import { ref, onMounted } from 'vue'
import { useSettingStore } from '~/stores/useSettingStore'

const settingStore = useSettingStore()

onMounted(() => {
  if (!settingStore.website.title) {
    settingStore.fetchAll()
  }
})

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
          <div>
            <img
              v-if="settingStore.website.logo"
              :src="settingStore.website.logo"
              alt="Logo"
              class="w-10 h-10 rounded-2xl object-cover"
            />
            <span
              v-else
              class="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-emerald-500 text-white font-bold"
            >
              {{ settingStore.website.title ? settingStore.website.title.charAt(0) : 'T' }}
            </span>
          </div>

          <!-- Title -->
          <span class="font-semibold text-lg">
            {{ settingStore.website.title || 'Santoni Trans' }}
          </span>
        </a>
        <nav class="hidden md:flex items-center gap-6 font-medium">
          <NuxtLink to="/#tentang" class="hover:text-emerald-600">Tentang Kami</NuxtLink>
          <NuxtLink to="/#mengapa" class="hover:text-emerald-600">Mengapa Kami?</NuxtLink>
          <NuxtLink to="/tos" class="hover:text-emerald-600">Syarat Ketentuan</NuxtLink>
          <NuxtLink to="/#armada" class="hover:text-emerald-600">Unit</NuxtLink>
          <NuxtLink to="/#galeri" class="hover:text-emerald-600">Galeri</NuxtLink>
          <NuxtLink to="/#testimoni" class="hover:text-emerald-600">Testimoni</NuxtLink>
          <NuxtLink to="/#kontak" class="hover:text-emerald-600">Kontak</NuxtLink>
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
          <NuxtLink to="/#tentang" class="py-2 border-b">Tentang Kami</NuxtLink>
          <NuxtLink to="/#mengapa" class="py-2 border-b">Mengapa Kami?</NuxtLink>
          <NuxtLink to="/tos" class="py-2 border-b">Syarat Ketentuan</NuxtLink>
          <NuxtLink to="/#armada" class="py-2 border-b">Unit</NuxtLink>
          <NuxtLink to="/#galeri" class="py-2 border-b">Galeri</NuxtLink>
          <NuxtLink to="/#testimoni" class="py-2 border-b">Testimoni</NuxtLink>
          <NuxtLink to="/#kontak" class="py-2 border-b">Kontak</NuxtLink>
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
