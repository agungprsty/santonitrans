<script setup lang="ts">
import { onMounted } from 'vue'
import { useSettingStore } from '~/stores/useSettingStore'

const settingStore = useSettingStore()

onMounted(() => {
  if (!settingStore.website.title) {
    settingStore.fetchAll()
  }
})
</script>

<template>
  <!-- Topbar -->
  <div class="hidden md:block bg-emerald-600 text-slate-100 text-sm">
    <div
      class="max-w-7xl mx-auto container-px flex items-center justify-between py-2"
    >
      <!-- Kontak Info -->
      <div
        class="flex items-center gap-6 flex-wrap justify-end text-xs md:text-sm"
      >
        <span
          v-if="settingStore.contactInfo.address"
          class="flex items-center gap-2"
        >
          <i class="fas fa-map-marker-alt"></i>
          {{ settingStore.contactInfo.address }}
        </span>

        <a
          v-if="settingStore.contactInfo.phone"
          :href="`https://wa.me/${settingStore.contactInfo.phone}`"
          target="_blank"
          class="flex items-center gap-2 hover:underline"
        >
          <i class="fab fa-whatsapp"></i>
          0{{ settingStore.contactInfo.phone }}
        </a>

        <a
          v-if="settingStore.contactInfo.email"
          :href="`mailto:${settingStore.contactInfo.email}`"
          class="flex items-center gap-2 hover:underline"
        >
          <i class="fas fa-envelope"></i>
          {{ settingStore.contactInfo.email }}
        </a>
      </div>

      <!-- Sosial Media -->
      <div class="flex items-center gap-4">
        <a
          v-if="settingStore.contactInfo.facebook"
          :href="settingStore.contactInfo.facebook"
          target="_blank"
          class="hover:text-emerald-400"
        >
          <i class="fab fa-facebook-f"></i>
        </a>
        <a
          v-if="settingStore.contactInfo.instagram"
          :href="settingStore.contactInfo.instagram"
          target="_blank"
          class="hover:text-emerald-400"
        >
          <i class="fab fa-instagram"></i>
        </a>
        <a
          v-if="settingStore.contactInfo.tiktok"
          :href="settingStore.contactInfo.tiktok"
          target="_blank"
          class="hover:text-emerald-400"
        >
          <i class="fab fa-tiktok"></i>
        </a>
        <a
          v-if="settingStore.contactInfo.youtube"
          :href="settingStore.contactInfo.youtube"
          target="_blank"
          class="hover:text-emerald-400"
        >
          <i class="fab fa-youtube"></i>
        </a>
      </div>
    </div>
  </div>
</template>
