<template>
  <div>
    <h2 class="text-2xl font-bold mb-6">Pengaturan</h2>

    <!-- Tabs -->
    <div class="flex gap-2 border-b mb-6">
      <button
        v-for="t in tabs"
        :key="t.key"
        @click="activeTab = t.key"
        :class="[
          'px-4 py-2',
          activeTab === t.key ? 'border-b-2 border-emerald-600 font-semibold' : 'text-slate-500'
        ]"
      >
        {{ t.label }}
      </button>
    </div>

    <!-- Website -->
    <div v-if="activeTab === 'website'" class="space-y-3">
      <input v-model="form.website.title" placeholder="Title" class="input" />
      <input v-model="form.website.subtitle" placeholder="Subtitle" class="input" />
      <input v-model="form.website.tagline" placeholder="Tagline" class="input" />
      <input v-model="form.website.subtagline" placeholder="Subtagline" class="input" />
      <div>
        <label class="block text-sm font-medium mb-1">Logo</label>
        <input type="file" @change="e => onFileChange(e, 'website')" />
        <img v-if="form.website.logo" :src="form.website.logo" class="w-12 h-16 mt-2" />
      </div>
      <button @click="save('website')" class="btn">Simpan</button>
    </div>

    <!-- About -->
    <div v-if="activeTab === 'about'" class="space-y-3">
      <div>
        <label class="block text-sm font-medium mb-1">About Logo</label>
        <input type="file" @change="e => onFileChange(e, 'about')" />
        <img v-if="form.about.about_logo" :src="form.about.about_logo" class="w-12 h-16 mt-2" />
      </div>
      <label class="block text-sm font-medium mb-1">Deskripsi</label>
      <QuillEditor v-model:content="form.about.description" content-type="html" theme="snow" />
      <button @click="save('about')" class="btn mt-3">Simpan</button>
    </div>

    <!-- TOS -->
    <div v-if="activeTab === 'tos'" class="space-y-3">
      <label class="block text-sm font-medium mb-1">Terms of Service</label>
      <QuillEditor v-model:content="form.tos.description" content-type="html" theme="snow" />
      <button @click="save('tos')" class="btn mt-3">Simpan</button>
    </div>

    <!-- Privacy -->
    <div v-if="activeTab === 'privacy'" class="space-y-3">
      <label class="block text-sm font-medium mb-1">Privacy Policy</label>
      <QuillEditor v-model:content="form.privacy.description" content-type="html" theme="snow" />
      <button @click="save('privacy')" class="btn mt-3">Simpan</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import { useStorage } from '~/composables/useStorage'
import { useSettingStore } from '~/stores/useSettingStore'

definePageMeta({ layout: 'admin' })

const { uploadFile } = useStorage()

const tabs = [
  { key: 'website', label: 'Website' },
  { key: 'about', label: 'About' },
  { key: 'tos', label: 'TOS' },
  { key: 'privacy', label: 'Privacy' }
]

const activeTab = ref('website')

const form = ref({
  website: { title: '', subtitle: '', tagline: '', subtagline: '', logo: '' },
  about: { about_logo: '', description: '' },
  tos: { description: '' },
  privacy: { description: '' }
})

const loadData = async () => {
  const { $db } = useNuxtApp()
  for (const t of tabs) {
    const snap = await getDoc(doc($db, 'settings', t.key))
    if (snap.exists()) {
      form.value[t.key] = { ...form.value[t.key], ...snap.data() }
    }
  }
}

const onFileChange = async (e: Event, type: 'website' | 'about') => {
  const target = e.target as HTMLInputElement
  const file = target.files?.[0]

  if (!file) return

  // Validasi type
  if (!file.type.startsWith('image/')) {
    console.error('File harus berupa gambar (jpg, png, dll)')
    target.value = '' // reset input
    if (type === 'website') form.value.website.logo = ''
    if (type === 'about') form.value.about.about_logo = ''
    return
  }

  // Validasi size (max 2MB)
  if (file.size > 2 * 1024 * 1024) {
    console.error('Ukuran file maksimal 2MB')
    target.value = '' // reset input
    if (type === 'website') form.value.website.logo = ''
    if (type === 'about') form.value.about.about_logo = ''
    return
  }

  try {
    const url = await uploadFile(file, 'setting')
    if (type === 'website') form.value.website.logo = url
    if (type === 'about') form.value.about.about_logo = url
  } catch (err) {
    console.error('Upload gagal:', err)
    target.value = '' // reset input
    if (type === 'website') form.value.website.logo = ''
    if (type === 'about') form.value.about.about_logo = ''
  }
}

const save = async (key: string) => {
  const { $db } = useNuxtApp()
  const refDoc = doc($db, 'settings', key)
  const snap = await getDoc(refDoc)

  if (snap.exists()) {
    await updateDoc(refDoc, form.value[key])
  } else {
    await setDoc(refDoc, form.value[key])
  }

  // ✅ sinkronisasi ke Pinia localStorage
  const settingStore = useSettingStore()
  settingStore[key] = form.value[key]

  alert('Pengaturan berhasil disimpan!')
}

onMounted(() => loadData())
</script>

<style scoped>
.input {
  @apply w-full border rounded-lg px-3 py-2;
}
.btn {
  @apply px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white;
}
</style>
