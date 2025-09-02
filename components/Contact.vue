<script setup lang="ts">
import { onMounted } from 'vue'
import { useSettingStore } from '~/stores/useSettingStore'

const settingStore = useSettingStore()

onMounted(() => {
  if (!settingStore.contactInfo.address) {
    settingStore.fetchAll()
  }
})
</script>

<template>
  <section id="kontak" class="py-16 md:py-24 bg-slate-50">
    <div class="max-w-7xl mx-auto container-px">
      <div class="grid md:grid-cols-2 gap-8">
        <!-- Kontak Info -->
        <div>
          <h2 class="text-2xl md:text-3xl font-bold">Kontak & Lokasi</h2>
          <p class="mt-2 text-slate-600">
            Hubungi kami untuk informasi lebih lanjut atau kerja sama.
          </p>

          <div class="mt-6 space-y-3 text-slate-700">
            <p v-if="settingStore.contactInfo.address">
              📍 {{ settingStore.contactInfo.address }}
            </p>
            <p v-if="settingStore.contactInfo.phone">
              📞
              <a
                :href="`https://wa.me/${settingStore.contactInfo.phone}`"
                target="_blank"
                class="hover:underline"
              >
                0{{ settingStore.contactInfo.phone }}
              </a>
            </p>
            <p v-if="settingStore.contactInfo.email">
              ✉️
              <a
                :href="`mailto:${settingStore.contactInfo.email}`"
                class="hover:underline"
              >
                {{ settingStore.contactInfo.email }}
              </a>
            </p>

            <!-- Sosial Media -->
            <div class="flex space-x-6 mt-6 text-2xl">
              <a
                v-if="settingStore.contactInfo.facebook"
                :href="settingStore.contactInfo.facebook"
                target="_blank"
                class="hover:text-blue-500"
                aria-label="Facebook"
              >
                <i class="fab fa-facebook"></i>
              </a>
              <a
                v-if="settingStore.contactInfo.instagram"
                :href="settingStore.contactInfo.instagram"
                target="_blank"
                class="hover:text-pink-500"
                aria-label="Instagram"
              >
                <i class="fab fa-instagram"></i>
              </a>
              <a
                v-if="settingStore.contactInfo.tiktok"
                :href="settingStore.contactInfo.tiktok"
                target="_blank"
                class="hover:text-gray-500"
                aria-label="TikTok"
              >
                <i class="fab fa-tiktok"></i>
              </a>
              <a
                v-if="settingStore.contactInfo.youtube"
                :href="settingStore.contactInfo.youtube"
                target="_blank"
                class="hover:text-red-500"
                aria-label="YouTube"
              >
                <i class="fab fa-youtube"></i>
              </a>
            </div>
          </div>
        </div>

        <!-- Map Dinamis -->
        <div
          v-if="settingStore.contactInfo.gmaps"
          class="rounded-2xl overflow-hidden bg-slate-100 ring-1 ring-slate-200"
          v-html="settingStore.contactInfo.gmaps"
        />
      </div>
    </div>
  </section>
</template>
