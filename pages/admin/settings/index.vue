<template>
  <div>
    <h2 class="text-2xl font-bold mb-6">Pengaturan Website</h2>

    <!-- Tabs -->
    <div class="flex gap-2 border-b mb-6 overflow-x-auto">
      <button
        v-for="tab in tabs"
        :key="tab.key"
        @click="activeTab = tab.key"
        class="px-4 py-2 -mb-px border-b-2 whitespace-nowrap"
        :class="activeTab === tab.key ? 'border-emerald-600 text-emerald-600 font-medium' : 'border-transparent text-slate-500'"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Website Tab -->
    <form v-if="activeTab === 'website'" @submit.prevent="save('website')" class="space-y-4 bg-white border rounded-xl p-6 shadow-sm">
      <div class="mb-2">
        <label class="block text-sm font-medium mb-1">Title</label>
        <input v-model="form.website.title" type="text" class="w-full border rounded-lg px-3 py-2" />
      </div>

      <div class="mb-2">
        <label class="block text-sm font-medium mb-1">Subtitle</label>
        <input v-model="form.website.subtitle" type="text" class="w-full border rounded-lg px-3 py-2" />
      </div>

      <div class="mb-2">
        <label class="block text-sm font-medium mb-1">Tagline</label>
        <input v-model="form.website.tagline" type="text" class="w-full border rounded-lg px-3 py-2" />
      </div>

      <div class="mb-2">
        <label class="block text-sm font-medium mb-1">Subtagline</label>
        <input v-model="form.website.subtagline" type="text" class="w-full border rounded-lg px-3 py-2" />
      </div>

      <!-- Logo Upload -->
      <div class="mb-2">
        <label class="block text-sm font-medium mb-1">Logo</label>
        <input type="file" accept="image/*" @change="onFileChange($event, 'website')" />
        <div v-if="form.website.logo" class="mt-2">
          <img :src="form.website.logo" class="w-20 h-20 object-contain" />
        </div>
      </div>

      <button class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">Simpan</button>
    </form>

    <!-- About Tab -->
    <form v-if="activeTab === 'about'" @submit.prevent="save('about')" class="space-y-4 bg-white border rounded-xl p-6 shadow-sm">
      <div>
        <label class="block text-sm font-medium mb-1">Logo</label>
        <input type="file" accept="image/*" @change="onFileChange($event, 'about')" />
        <div v-if="form.about.about_logo" class="mt-2">
          <img :src="form.about.about_logo" class="h-16 object-contain" />
        </div>
      </div>
      <div>
        <label class="block text-sm font-medium mb-1">Deskripsi</label>
        <textarea v-model="form.about.description" rows="4" class="w-full border rounded-lg px-3 py-2" />
      </div>
      <button class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">Simpan</button>
    </form>

    <!-- TOS Tab -->
    <form v-if="activeTab === 'tos'" @submit.prevent="save('tos')" class="space-y-4 bg-white border rounded-xl p-6 shadow-sm">
      <div>
        <label class="block text-sm font-medium mb-1">Terms of Service</label>
        <QuillEditor v-model:content="form.tos.description" contentType="html" toolbar="full" class="h-48 bg-white border rounded-lg" />
      </div>
      <button class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">Simpan</button>
    </form>

    <!-- Privacy Tab -->
    <form v-if="activeTab === 'privacy'" @submit.prevent="save('privacy')" class="space-y-4 bg-white border rounded-xl p-6 shadow-sm">
      <div>
        <label class="block text-sm font-medium mb-1">Privacy Policy</label>
        <QuillEditor v-model:content="form.privacy.description" contentType="html" toolbar="full" class="h-48 bg-white border rounded-lg" />
      </div>
      <button class="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700">Simpan</button>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'
import { useStorage } from '~/composables/useStorage'

definePageMeta({ layout: 'admin' })

const { uploadFile } = useStorage()

const tabs = [
  { key: 'website', label: 'Website' },
  { key: 'about', label: 'About' },
  { key: 'tos', label: 'TOS' },
  { key: 'privacy', label: 'Privacy' },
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
  if (target.files && target.files[0]) {
    const url = await uploadFile(target.files[0], 'santonitrans')
    if (type === 'website') form.value.website.logo = url
    if (type === 'about') form.value.about.about_logo = url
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
  alert('Pengaturan berhasil disimpan!')
}

onMounted(() => loadData())
</script>
