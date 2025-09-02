<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useArmadaStore } from '~/stores/useArmadaStore'

const armadaStore = useArmadaStore()
const openModal = ref<string | null>(null)

const ketentuan = [
  'Harga khusus dalam kota Surabaya',
  'Untuk luar kota call admin',
  'Waktu pemakaian jam 06.00 - 23.00 WIB',
  'Overtime 10% dari harga',
  'Harga include BBM, jasa driver',
  'Harga belum termasuk tol, parkir, ferry, konsumsi & inap driver (jika luar kota)',
]

onMounted(() => {
  if (!armadaStore.items.length) {
    armadaStore.fetchAll()
  }
})
</script>

<template>
  <section id="armada" class="py-16 md:py-24">
    <div class="max-w-7xl mx-auto container-px">
      <h2 class="text-2xl md:text-3xl font-bold">Pilihan Armada & Harga</h2>

      <div class="mt-10 grid md:grid-cols-3 gap-6">
        <div
          v-for="armada in armadaStore.items"
          :key="armada.id"
          class="relative rounded-2xl overflow-hidden bg-white shadow-sm ring-1 ring-slate-200"
        >
          <span
            v-if="armada.isBestSeller"
            class="absolute top-3 left-3 bg-green-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md"
          >
            Best Seller
          </span>

          <img :src="armada.image" :alt="armada.title" class="h-48 w-full object-cover" />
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
                :href="`https://wa.me/6281234567890`"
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
      <div class="bg-white rounded-xl p-4 md:p-6 w-full max-w-sm md:max-w-md shadow-lg relative overflow-y-auto max-h-[90vh]">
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
              {{ armadaStore.items.find(a => a.id === openModal)?.specs.kapasitas }}
            </li>
            <li>
              <span class="font-semibold">Transmisi:</span>
              {{ armadaStore.items.find(a => a.id === openModal)?.specs.transmisi }}
            </li>
            <li>
              <span class="font-semibold">Tahun:</span>
              {{ armadaStore.items.find(a => a.id === openModal)?.specs.tahun }}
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
