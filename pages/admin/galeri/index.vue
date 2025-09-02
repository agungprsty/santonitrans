<template>
  <div>
    <h2 class="text-2xl font-bold mb-6">Galeri</h2>

    <div class="grid md:grid-cols-3 gap-6">
      <!-- Upload Form -->
      <form
        @submit.prevent="handleUpload"
        class="bg-white border rounded-xl p-4 space-y-4 shadow-sm"
      >
        <h3 class="text-lg font-semibold">Tambah Galeri</h3>
        <input
          type="file"
          ref="fileInput"
          @change="onFileChange"
          class="block w-full text-sm text-slate-600
                file:mr-4 file:py-2 file:px-4
                file:rounded-full file:border-0
                file:text-sm file:font-semibold
                file:bg-emerald-50 file:text-emerald-700
                hover:file:bg-emerald-100"
        />
        <p v-if="error" class="text-rose-600 text-sm mt-2">{{ error }}</p>
        <button
          class="mt-2 w-full px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700"
        >
          Upload
        </button>
      </form>

      <!-- Gallery List -->
      <div class="md:col-span-2">
        <h3 class="text-lg font-semibold mb-4 text-emerald-600">Daftar Galeri</h3>
        <div
          v-if="images.length === 0"
          class="text-slate-500 text-sm border rounded-lg p-6 text-center"
        >
          Belum ada gambar galeri.
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div
            v-for="img in images"
            :key="img"
            class="relative border rounded-lg overflow-hidden group"
          >
            <img :src="img" class="w-full h-40 object-cover" />

            <!-- Overlay action -->
            <div
              class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-3 transition"
            >
              <!-- View -->
              <button
                @click="viewImage(img)"
                class="p-2 rounded-full bg-white text-slate-700 hover:bg-emerald-500 hover:text-white transition"
              >
                <i class="fas fa-eye"></i>
              </button>

              <!-- Delete -->
              <button
                @click="confirmDelete(img)"
                class="p-2 rounded-full bg-white text-slate-700 hover:bg-rose-500 hover:text-white transition"
              >
                <i class="fas fa-trash"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal View -->
    <div
      v-if="selectedImage"
      class="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
    >
      <div class="relative max-w-3xl w-full">
        <img :src="selectedImage" class="rounded-lg shadow-lg max-h-[80vh] mx-auto" />
        <button
          @click="selectedImage = null"
          class="absolute top-2 right-2 bg-white rounded-full p-2 text-slate-700 hover:bg-rose-500 hover:text-white"
        >
          <i class="fas fa-times"></i>
        </button>
      </div>
    </div>

    <!-- Modal Konfirmasi Delete -->
    <div
      v-if="confirmImage"
      class="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
    >
      <div class="bg-white rounded-lg p-6 shadow-lg max-w-sm w-full">
        <h3 class="text-lg font-semibold mb-4">Hapus Gambar?</h3>
        <p class="text-sm text-slate-600 mb-6">
          Apakah Anda yakin ingin menghapus gambar ini?
        </p>
        <div class="flex justify-end gap-2">
          <button
            @click="confirmImage = null"
            class="px-4 py-2 rounded border"
          >
            Batal
          </button>
          <button
            @click="deleteConfirmed"
            class="px-4 py-2 rounded bg-rose-600 text-red hover:bg-rose-700"
          >
            Hapus
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
definePageMeta({ layout: 'admin' })
import { useStorage } from '~/composables/useStorage'

const { uploadFile, deleteFile, listFiles } = useStorage()
const file = ref<File | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)
const images = ref<string[]>([])
const error = ref<string>('')

const selectedImage = ref<string | null>(null)
const confirmImage = ref<string | null>(null)

onMounted(async () => {
  images.value = await listFiles('galeri')
})

const onFileChange = (e: Event) => {
  error.value = ''
  const target = e.target as HTMLInputElement
  if (target.files && target.files[0]) {
    const selectedFile = target.files[0]
    if (!selectedFile.type.startsWith('image/')) {
      error.value = 'File harus berupa gambar.'
      target.value = ''
      return
    }
    if (selectedFile.size > 2 * 1024 * 1024) {
      error.value = 'Ukuran file maksimal 2MB.'
      target.value = ''
      return
    }
    file.value = selectedFile
  }
}

const handleUpload = async () => {
  if (!file.value) {
    error.value = 'Silakan pilih file gambar.'
    return
  }
  try {
    const url = await uploadFile(file.value, 'galeri')
    images.value.unshift(url)
    file.value = null
    if (fileInput.value) fileInput.value.value = ''
  } catch {
    error.value = 'Gagal upload.'
  }
}

const viewImage = (url: string) => {
  selectedImage.value = url
}

const confirmDelete = (url: string) => {
  confirmImage.value = url
}

const deleteConfirmed = async () => {
  if (!confirmImage.value) return
  await deleteFile(confirmImage.value)
  images.value = images.value.filter((img) => img !== confirmImage.value)
  confirmImage.value = null
}
</script>
