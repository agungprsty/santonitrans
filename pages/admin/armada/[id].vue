<script setup>
definePageMeta({ layout: 'admin' })
import { doc, getDoc } from 'firebase/firestore'
import { ref, onMounted } from 'vue'
import ToggleSwitch from '~/components/ToggleSwitch.vue'
import { useArmadaStore } from '~/stores/useArmadaStore'
import { useStorage } from '~/composables/useStorage'

const route = useRoute()
const { $db } = useNuxtApp()
const s = useArmadaStore()
const { uploadFile, deleteFile } = useStorage()

const loading = ref(true)
const uploading = ref(false)
const errorMsg = ref('')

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

const onFileChange = async (e) => {
  const file = e.target.files?.[0]
  if (!file) return

  errorMsg.value = ''

  // validasi type
  if (!file.type.startsWith('image/')) {
    errorMsg.value = 'File harus berupa gambar (jpg, png, dll)'
    return
  }

  // validasi size
  if (file.size > 2 * 1024 * 1024) {
    errorMsg.value = 'Ukuran file maksimal 2MB'
    return
  }

  try {
    uploading.value = true
    // hapus gambar lama jika ada
    if (form.value.image) {
      await deleteFile(form.value.image)
    }
    // upload ke folder armada
    const url = await uploadFile(file, 'armada')
    form.value.image = url
  } catch (err) {
    errorMsg.value = 'Gagal upload file'
    console.error(err)
  } finally {
    uploading.value = false
  }
}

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

      <!-- Upload image -->
      <div>
        <label class="block text-sm font-medium mb-1">Gambar Armada</label>
        <input type="file" accept="image/*" @change="onFileChange" />
        <p v-if="errorMsg" class="text-sm text-rose-500 mt-1">{{ errorMsg }}</p>
        <div v-if="uploading" class="text-sm text-slate-500 mt-1">Uploading...</div>
        <img v-if="form.image" :src="form.image" class="mt-3 w-12 rounded border" />
      </div>

      <!-- Toggle Best Seller -->
      <div class="flex items-center gap-3">
        <ToggleSwitch v-model="form.isBestSeller" aria-label="Best Seller" />
        <span class="text-sm text-slate-700">Tandai sebagai Best Seller</span>
      </div>

      <div class="flex gap-2">
        <button
          type="submit"
          class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white"
          :disabled="uploading"
        >
          Simpan
        </button>
        <NuxtLink to="/admin/armada" class="px-4 py-2 rounded-lg border">Batal</NuxtLink>
      </div>
    </form>
  </div>
</template>
