<script setup>
definePageMeta({ layout: 'admin' })
import { doc, getDoc } from 'firebase/firestore'
import { ref, onMounted } from 'vue'
import ToggleSwitch from '~/components/ToggleSwitch.vue'
import { useArmadaStore } from '~/stores/useArmadaStore'

const route = useRoute()
const { $db } = useNuxtApp()
const s = useArmadaStore()
const loading = ref(true)

const form = ref({
  title: '',
  price: '',
  image: '',
  isBestSeller: false,
  specs: { kapasitas: '', transmisi: '', tahun: '' }
})

onMounted(async () => {
  const snap = await getDoc(doc($db, 'armada', route.params.id))
  if (snap.exists()) {
    const data = snap.data()
    form.value.title = data.title
    form.value.price = data.price
    form.value.image = data.image
    form.value.isBestSeller = data.isBestSeller || false
    form.value.specs = {
      kapasitas: data.specs?.kapasitas || '',
      transmisi: data.specs?.transmisi || '',
      tahun: data.specs?.tahun || ''
    }
  }
  loading.value = false
})

const save = async () => {
  await s.update(route.params.id, form.value)
  navigateTo('/admin/armada')
}
</script>

<template>
  <div>
    <h2 class="text-2xl font-bold mb-6">Edit Armada</h2>
    <div v-if="loading" class="text-sm text-slate-500">Memuat...</div>

    <form v-else @submit.prevent="save" class="max-w-xl bg-white border rounded-xl p-4 space-y-3">
      <input v-model="form.title" placeholder="Nama Armada" class="w-full border rounded-lg px-3 py-2" />
      <input v-model="form.price" placeholder="Harga" class="w-full border rounded-lg px-3 py-2" />

      <div class="grid grid-cols-3 gap-2">
        <input v-model="form.specs.kapasitas" placeholder="Kapasitas" class="border rounded-lg px-3 py-2" />
        <input v-model="form.specs.transmisi" placeholder="Transmisi" class="border rounded-lg px-3 py-2" />
        <input v-model="form.specs.tahun" placeholder="Tahun" class="border rounded-lg px-3 py-2" />
      </div>

      <input v-model="form.image" placeholder="URL Gambar" class="w-full border rounded-lg px-3 py-2" />

      <!-- Toggle Best Seller -->
      <div class="flex items-center gap-3">
        <ToggleSwitch v-model="form.isBestSeller" aria-label="Best Seller" />
        <span class="text-sm text-slate-700">Tandai sebagai Best Seller</span>
      </div>

      <div class="flex gap-2">
        <button
          type="submit"
          class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          Simpan
        </button>
        <NuxtLink to="/admin/armada" class="px-4 py-2 rounded-lg border">Batal</NuxtLink>
      </div>
    </form>
  </div>
</template>
