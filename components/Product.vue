<script setup>
import { ref } from 'vue'

const openModal = ref(null) // null | 'mpv' | 'innova' | 'hiace'

const armadas = [
  {
    id: 'mpv',
    title: 'MPV (Avanza, Xenia, Ertiga)',
    price: 'Rp 450K /12 jam',
    image:
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2070&auto=format&fit=crop',
    specs: {
      kapasitas: '7 Penumpang',
      transmisi: 'Automatic',
      tahun: '2021',
    },
    badge: true,
  },
  {
    id: 'innova',
    title: 'Premium (Innova Reborn/Zenix)',
    price: 'Rp 600K /trip',
    image:
      'https://images.unsplash.com/photo-1549923746-c502d488b3ea?q=80&w=2069&auto=format&fit=crop',
    specs: {
      kapasitas: '6 Penumpang',
      transmisi: 'Automatic',
      tahun: '2021',
    },
    badge: false,
  },
  {
    id: 'hiace',
    title: 'Van/Hiace',
    price: 'Rp 1.200K /hari',
    image:
      'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2048&auto=format&fit=crop',
    specs: {
      kapasitas: '10–15 Penumpang',
      transmisi: 'Automatic',
      tahun: '2021',
    },
    badge: false,
  },
]

const ketentuan = [
  'Harga khusus dalam kota Surabaya',
  'Untuk luar kota call admin',
  'Waktu pemakaian jam 06.00 - 23.00 WIB',
  'Overtime 10% dari harga',
  'Harga include BBM, jasa driver',
  'Harga belum termasuk tol, parkir, ferry, konsumsi & inap driver (jika luar kota)',
]
</script>

<template>
  <!-- Armada & Harga -->
  <section id="armada" class="py-16 md:py-24">
    <div class="max-w-7xl mx-auto container-px">
      <h2 class="text-2xl md:text-3xl font-bold">Pilihan Armada & Harga</h2>

      <div class="mt-10 grid md:grid-cols-3 gap-6">
        <div
          v-for="armada in armadas"
          :key="armada.id"
          class="relative rounded-2xl overflow-hidden bg-white shadow-sm ring-1 ring-slate-200"
        >
          <!-- Badge -->
          <span
            v-if="armada.badge"
            class="absolute top-3 left-3 bg-yellow-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md"
          >
            Best Seller
          </span>

          <img
            :src="armada.image"
            :alt="armada.title"
            class="h-48 w-full object-cover"
          />
          <div class="p-5">
            <h3 class="font-semibold">{{ armada.title }}</h3>
            <p class="mt-2 text-2xl font-bold">{{ armada.price }}</p>
            <ul class="mt-3 text-sm text-slate-600 space-y-1">
              <li><span class="font-semibold">Kapasitas:</span> {{ armada.specs.kapasitas }}</li>
              <li><span class="font-semibold">Transmisi:</span> {{ armada.specs.transmisi }}</li>
              <li><span class="font-semibold">Tahun:</span> {{ armada.specs.tahun }}</li>
            </ul>

            <div class="mt-4 flex gap-2">
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                class="px-3 py-2 text-sm rounded-lg bg-emerald-500 hover:bg-emerald-600 text-white"
              >
                Pesan Sekarang
              </a>
              <button
                @click="openModal = armada.id"
                class="px-3 py-2 text-sm rounded-lg bg-slate-100 hover:bg-slate-200"
              >
                Detail
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div
      v-if="openModal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      @click.self="openModal = null"
    >
      <div
        class="bg-white rounded-xl p-4 md:p-6 w-full max-w-sm md:max-w-md shadow-lg relative overflow-y-auto max-h-[90vh]"
      >
        <button
          @click="openModal = null"
          class="absolute top-3 right-3 text-slate-500 hover:text-slate-700 text-2xl"
        >
          &times;
        </button>

        <div v-if="openModal" class="mb-4">
          <h4 class="text-lg font-medium mb-2">Spesifikasi Mobil</h4>
          <ul class="space-y-1 text-sm text-slate-600">
            <li>
              <span class="font-semibold">Kapasitas:</span>
              {{ armadas.find(a => a.id === openModal).specs.kapasitas }}
            </li>
            <li>
              <span class="font-semibold">Transmisi:</span>
              {{ armadas.find(a => a.id === openModal).specs.transmisi }}
            </li>
            <li>
              <span class="font-semibold">Tahun:</span>
              {{ armadas.find(a => a.id === openModal).specs.tahun }}
            </li>
          </ul>
        </div>

        <h3 class="text-xl font-semibold mb-4">Ketentuan Sewa</h3>
        <ul class="list-disc pl-5 text-sm text-slate-600 space-y-2">
          <li v-for="(item, i) in ketentuan" :key="i">{{ item }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>
