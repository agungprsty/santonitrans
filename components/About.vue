<script setup lang="ts">
import { onMounted } from 'vue'
import { useSettingStore } from '~/stores/useSettingStore'

const settingStore = useSettingStore()

onMounted(() => {
  if (!settingStore.about) {
    settingStore.fetchAll()
  }
})
</script>

<template>
  <section id="tentang" class="py-16 md:py-24">
    <div class="max-w-7xl mx-auto container-px grid md:grid-cols-2 gap-10 items-center">
      <img
        v-if="settingStore.about.about_logo"
        :src="settingStore.about.about_logo"
        alt="Tentang Kami"
        class="rounded-2xl object-cover"
      />
      <div>
        <h2 class="text-2xl md:text-3xl font-bold">Tentang Kami</h2>
        <div class="ql-snow mt-4">
          <div class="ql-editor" style="padding: 0;" v-html="settingStore.about.description"></div>
        </div>
      </div>
    </div>
  </section>
</template>
