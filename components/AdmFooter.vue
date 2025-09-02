<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useSettingStore } from '~/stores/useSettingStore'

const settingStore = useSettingStore()
const year = ref(new Date().getFullYear())

onMounted(() => {
  if (!settingStore.website.title) {
    settingStore.fetchAll()
  }
})
</script>

<template>
  <footer>
    <div class="max-w-7xl mx-auto container-px py-10">
      <div class="mt-8 pt-6 border-t text-sm text-slate-500 flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
        <p>© <span id="year">{{ year }}</span> {{ settingStore.website.title || 'Santoni Trans' }}. All rights reserved.</p>
        <p>Dibuat dengan ❤ oleh 
          <a href="https://agungprsty.github.io/" class="text-emerald-500">farghani.dev</a>
        </p>
      </div>
    </div>
  </footer>
</template>
