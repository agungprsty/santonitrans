<template>
  <div>
    <h2 class="text-2xl font-bold mb-6">Kontak</h2>

    <form
      @submit.prevent="handleSubmit"
      class="bg-white border rounded-xl p-6 space-y-4 max-w-2xl shadow-sm"
    >
      <!-- Address -->
      <div class="mb-4">
        <label class="block text-sm font-medium mb-1">Alamat</label>
        <textarea
          v-model="form.address"
          rows="2"
          class="w-full border rounded-lg px-3 py-2"
        />
        <p v-if="errors.address" class="text-red-500 text-sm mt-1">{{ errors.address }}</p>
      </div>

      <!-- gmaps -->
      <div class="mb-4">
        <label class="block text-sm font-medium mb-1">Gmaps</label>
        <textarea
          v-model="form.gmaps"
          rows="2"
          class="w-full border rounded-lg px-3 py-2"
        />
        <p v-if="errors.gmaps" class="text-red-500 text-sm mt-1">{{ errors.gmaps }}</p>
      </div>

      <!-- Phone -->
      <div class="mb-4">
        <label class="block text-sm font-medium mb-1">Telepon</label>
        <div class="flex">
          <span class="inline-flex items-center px-3 rounded-l-lg border border-r-0 bg-slate-100 text-slate-600">62</span>
          <input
            v-model="form.phone"
            type="number"
            placeholder="81234567890"
            class="w-full border rounded-r-lg px-3 py-2"
          />
        </div>
        <p v-if="errors.phone" class="text-red-500 text-sm mt-1">{{ errors.phone }}</p>
      </div>

      <!-- Email -->
      <div class="mb-4">
        <label class="block text-sm font-medium mb-1">Email</label>
        <input
          v-model="form.email"
          type="email"
          class="w-full border rounded-lg px-3 py-2"
        />
        <p v-if="errors.email" class="text-red-500 text-sm mt-1">{{ errors.email }}</p>
      </div>

      <!-- Instagram -->
      <div class="mb-4">
        <label class="block text-sm font-medium mb-1">Instagram</label>
        <input
          v-model="form.instagram"
          type="text"
          class="w-full border rounded-lg px-3 py-2"
        />
      </div>

      <!-- Facebook -->
      <div class="mb-4">
        <label class="block text-sm font-medium mb-1">Facebook</label>
        <input
          v-model="form.facebook"
          type="text"
          class="w-full border rounded-lg px-3 py-2"
        />
      </div>

      <!-- TikTok -->
      <div class="mb-4">
        <label class="block text-sm font-medium mb-1">TikTok</label>
        <input
          v-model="form.tiktok"
          type="text"
          class="w-full border rounded-lg px-3 py-2"
        />
      </div>

      <!-- Youtube -->
      <div class="mb-4">
        <label class="block text-sm font-medium mb-1">Youtube</label>
        <input
          v-model="form.youtube"
          type="text"
          class="w-full border rounded-lg px-3 py-2"
        />
      </div>

      <div class="flex justify-end gap-2">
        <button
          type="submit"
          class="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg"
        >
          Simpan
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import { useSettingStore } from '~/stores/useSettingStore'

definePageMeta({ layout: 'admin' })

const form = ref({
  address: '',
  gmaps: '',
  phone: '',
  email: '',
  instagram: '',
  facebook: '',
  tiktok: '',
  youtube: ''
})

const errors = ref<{ [key: string]: string }>({})
const loading = ref(false)

const validate = () => {
  errors.value = {}

  if (!form.value.address || form.value.address.length < 1) {
    errors.value.address = 'Alamat wajib diisi.'
  } else if (form.value.address.length > 100) {
    errors.value.address = 'Alamat maksimal 100 karakter.'
  }

  const phoneRegex = /^[0-9]{9,11}$/ // karena sudah ada prefix "62" → total 12–13 digit
  if (!phoneRegex.test(form.value.phone)) {
    errors.value.phone = 'Nomor telepon harus 12–13 digit setelah 62.'
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(form.value.email)) {
    errors.value.email = 'Format email tidak valid.'
  }

  return Object.keys(errors.value).length === 0
}

const loadData = async () => {
  const { $db } = useNuxtApp()
  const snap = await getDoc(doc($db, 'settings', 'contactInfo'))
  if (snap.exists()) {
    form.value = { ...form.value, ...snap.data() }
  }
}

const handleSubmit = async () => {
  if (!validate()) return

  const { $db } = useNuxtApp()
  loading.value = true
  const refDoc = doc($db, 'settings', 'contactInfo')
  const snap = await getDoc(refDoc)

  if (snap.exists()) {
    await updateDoc(refDoc, form.value)
  } else {
    await setDoc(refDoc, form.value)
  }

  // ✅ sinkronisasi ke Pinia localStorage
  const settingStore = useSettingStore()
  settingStore['contactInfo'] = form.value['contactInfo']

  loading.value = false
  alert('Kontak berhasil disimpan!')
}

onMounted(() => loadData())
</script>
