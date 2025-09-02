<template>
  <section id="tos" class="py-12 md:py-24">
    <div class="max-w-7xl mx-auto container-px">
      <h1 class="text-3xl font-bold mb-6">Kebijakan Privasi</h1>

      <div v-if="loading" class="text-slate-500">Memuat...</div>

      <!-- Konten Quill -->
      <div v-else class="ql-snow">
        <div class="ql-editor" style="padding: 0;" v-html="content"></div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { doc, getDoc } from 'firebase/firestore'

// Import style Quill
import 'quill/dist/quill.snow.css'

const { $db } = useNuxtApp()
const content = ref('')
const loading = ref(true)

onMounted(async () => {
  const snap = await getDoc(doc($db, 'settings', 'privacy'))
  if (snap.exists()) {
    content.value = snap.data()?.description || '<p>Belum ada konten Privacy Policy.</p>'
  }
  loading.value = false
})
</script>
