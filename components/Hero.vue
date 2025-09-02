<script setup lang="ts">
import { onMounted } from 'vue'
import { useSettingStore } from '~/stores/useSettingStore'

const settingStore = useSettingStore()

onMounted(() => {
  if (!settingStore.contactInfo.address) {
    settingStore.fetchAll()
  }
})

const waLink = computed(() => {
  const phone = settingStore.contactInfo.phone
  return `https://wa.me/${phone}?text=Halo%20Santoni%20Trans%2C%20Saya%20Ingin%20Memesan`
})
</script>

<template>
  <section class="relative">
    <div class="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center"></div>
    <div class="absolute inset-0 -z-10 bg-black/50"></div>
    <div class="max-w-7xl mx-auto container-px">
      <div class="py-24 md:py-36 text-white">
        <div class="max-w-3xl">
          <h1 class="text-3xl md:text-5xl font-bold leading-tight">{{ settingStore.website.tagline || 'Sewa Mobil & Travel Harian • Nyaman, Aman, Tepat Waktu' }}</h1>
          <p class="mt-4 text-lg md:text-xl text-white/90">{{ settingStore.website.subtagline || 'Carter drop, antar-jemput bandara, dan paket wisata. Armada bersih, sopir ramah, harga transparan.' }}</p>
          <div class="mt-8 flex flex-wrap gap-3">
            <a
              :href="waLink"
              target="_blank"
              class="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 transition"
            >
              Pesan Sekarang
            </a>
          </div>
          <div class="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 text-white/90">
            <div class="p-4 rounded-xl bg-white/10 ring-1 ring-white/20"><p class="text-2xl font-bold">24/7</p><p>Layanan</p></div>
            <div class="p-4 rounded-xl bg-white/10 ring-1 ring-white/20"><p class="text-2xl font-bold">1000+</p><p>Pelangan Puas</p></div>
            <div class="p-4 rounded-xl bg-white/10 ring-1 ring-white/20"><p class="text-2xl font-bold">30+</p><p>Armada</p></div>
            <div class="p-4 rounded-xl bg-white/10 ring-1 ring-white/20"><p class="text-2xl font-bold">95%</p><p>Tepat Waktu</p></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
