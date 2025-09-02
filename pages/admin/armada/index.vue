<script setup lang="ts">
definePageMeta({ layout: 'admin' })

import { ref, onMounted } from 'vue'
import { useArmadaStore } from '~/stores/useArmadaStore'
import { useStorage } from '~/composables/useStorage' // composable Supabase Storage

const s = useArmadaStore()
const { uploadFile } = useStorage()  // ambil helper upload

const isModalOpen = ref(false)

const form = ref({
  title: '',
  price: '',
  kapasitas: '',
  transmisi: '',
  tahun: '',
  image: '', // akan berisi public URL setelah upload
  isBestSeller: false
})

onMounted(() => s.fetchAll())

// Upload handler
const handleFileUpload = async (e: Event) => {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]
  if (!file) return

  // Reset dulu
  form.value.image = ''

  // Validasi type
  if (!file.type.startsWith('image/')) {
    alert('File harus berupa gambar (jpg, png, dll)')
    target.value = '' // reset input
    form.value.image = ''
    return
  }

  // Validasi size (max 2MB)
  if (file.size > 2 * 1024 * 1024) {
    alert('Ukuran file maksimal 2MB')
    target.value = '' // reset input
    form.value.image = ''
    return
  }

  try {
    const url = await uploadFile(file, 'armada')
    form.value.image = url
  } catch (err) {
    console.error('Upload gagal:', err)
    alert('Gagal upload gambar')
    target.value = '' // reset input
    form.value.image = ''
  }
}

const submit = async () => {
  await s.create({
    title: form.value.title,
    price: form.value.price,
    specs: {
      kapasitas: form.value.kapasitas,
      transmisi: form.value.transmisi,
      tahun: form.value.tahun,
    },
    image: form.value.image, // sudah URL hasil upload
    isBestSeller: form.value.isBestSeller
  })

  // reset form
  form.value = {
    title: '',
    price: '',
    kapasitas: '',
    transmisi: '',
    tahun: '',
    image: '',
    isBestSeller: false
  }

  isModalOpen.value = false
}
</script>

<template>
  <div>
    <!-- Header -->
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-bold">Armada</h2>
      <button
        @click="isModalOpen = true"
        class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white"
      >
        + Add New
      </button>
    </div>

    <!-- Table List -->
    <div class="bg-white border rounded-xl shadow-sm overflow-x-auto">
      <table class="w-full text-sm">
        <thead class="bg-slate-100 text-slate-700">
          <tr>
            <th class="px-4 py-2">Nama Armada</th>
            <th class="px-4 py-2">Harga</th>
            <th class="px-4 py-2">Spesifikasi</th>
            <th class="px-4 py-2">Image</th>
            <th class="px-4 py-2">Best Seller</th>
            <th class="px-4 py-2 text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in s.items" :key="item.id" class="border-t">
            <td class="px-4 py-2 font-semibold">{{ item.title }}</td>
            <td class="px-4 py-2">{{ item.price }}</td>
            <td class="px-4 py-2 text-xs text-slate-500">
              {{ item.specs?.kapasitas }} Penumpang •
              {{ item.specs?.transmisi }} •
              {{ item.specs?.tahun }}
            </td>
            <td class="px-4 py-2">
              <img :src="item.image" class="w-12 h-14 object-cover rounded" />
            </td>
            <td class="px-4 py-2">
              <span
                v-if="item.isBestSeller"
                class="px-2 py-0.5 text-xs rounded-full bg-emerald-100 text-emerald-700"
              >
                Best Seller
              </span>
            </td>
            <td class="px-4 py-2 text-right space-x-2">
              <NuxtLink
                :to="`/admin/armada/${item.id}`"
                class="px-3 py-1 rounded bg-slate-100 hover:bg-slate-200"
              >
                Edit
              </NuxtLink>
              <button
                @click="s.remove(item.id)"
                class="px-3 py-1 rounded bg-rose-500 hover:bg-rose-600 text-white"
              >
                Hapus
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      <div v-if="s.loading" class="p-4 text-center text-slate-500 text-sm">
        Memuat data...
      </div>
    </div>

    <!-- Modal -->
    <div
      v-if="isModalOpen"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
    >
      <div
        class="bg-white rounded-xl p-6 shadow-lg relative overflow-y-auto max-h-[90vh]"
      >
        <!-- Close -->
        <button
          @click="isModalOpen = false"
          class="absolute top-3 right-3 text-slate-500 hover:text-slate-700 text-xl"
        >
          &times;
        </button>

        <h3 class="text-lg font-semibold mb-4">Tambah Armada</h3>

        <form @submit.prevent="submit" class="space-y-3">
          <input
            v-model="form.title"
            placeholder="Nama Armada"
            class="w-full border rounded-lg px-3 py-2"
          />
          <input
            v-model="form.price"
            placeholder="Harga (contoh: Rp 450K /12 jam)"
            class="w-full border rounded-lg px-3 py-2"
          />
          <div class="grid grid-cols-3 gap-2">
            <input
              v-model="form.kapasitas"
              placeholder="Kapasitas"
              class="border rounded-lg px-3 py-2"
            />
            <input
              v-model="form.transmisi"
              placeholder="Transmisi"
              class="border rounded-lg px-3 py-2"
            />
            <input
              v-model="form.tahun"
              placeholder="Tahun"
              class="border rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <input
              type="file"
              accept="image/*"
              @change="handleFileUpload"
              class="w-full border rounded-lg px-3 py-2"
            />
            <div v-if="form.image" class="mt-2">
              <img :src="form.image" class="w-12 h-20 object-cover rounded" />
            </div>
          </div>
          <label class="flex items-center gap-2 text-sm">
            <ToggleSwitch v-model="form.isBestSeller" aria-label="Best Seller" />
            <span class="text-sm text-slate-700">Tandai sebagai Best Seller</span>
          </label>

          <button
            type="submit"
            class="w-full py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            Simpan
          </button>
        </form>
      </div>
    </div>
  </div>
</template>
