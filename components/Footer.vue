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
  <footer class="border-t border-slate-200">
    <div class="max-w-7xl mx-auto container-px py-10">
      <div class="grid md:grid-cols-3 gap-4">
        <div>
          <div class="flex items-center gap-2">
            <div>
              <img
                v-if="settingStore.website.logo"
                :src="settingStore.website.logo"
                alt="Logo"
                class="w-10 h-10 rounded-2xl object-cover"
              />
              <span
                v-else
                class="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-emerald-500 text-white font-bold"
              >
                {{ settingStore.website.title ? settingStore.website.title.charAt(0) : 'T' }}
              </span>
            </div>
            <span class="font-semibold text-lg">
              {{ settingStore.website.title || 'Santoni Trans' }}
            </span>
          </div>
          <p class="mt-3 text-sm text-slate-600">
            {{ settingStore.website.tagline || 'Jasa transportasi andalan keluarga dan perusahaan Anda.' }}
          </p>
        </div>

        <div>
          <h4 class="font-semibold">Layanan akan datang</h4>
          <ul class="mt-3 text-sm text-slate-600 space-y-2">
            <li><a href="#">Carter Drop</a></li>
            <li><a href="#">Bandara</a></li>
            <li><a href="#">Travel</a></li>
          </ul>
        </div>

        <div>
          <h4 class="font-semibold">Informasi</h4>
          <ul class="mt-3 text-sm text-slate-600 space-y-2">
            <li><NuxtLink to="/#armada">Harga</NuxtLink></li>
            <li><NuxtLink to="/#kontak">Kontak</NuxtLink></li>
            <li><NuxtLink to="/privacy">Kebijakan Privasi</NuxtLink></li>
          </ul>
        </div>
      </div>

      <div
        class="mt-8 pt-6 border-t text-sm text-slate-500 flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left"
      >
        <p>© {{ year }} {{ settingStore.website.title || 'Santoni Trans' }}. All rights reserved.</p>
        <p>
          Dibuat dengan ❤ oleh
          <a href="https://agungprsty.github.io/" class="text-emerald-500">farghani.dev</a>
        </p>
      </div>
    </div>
  </footer>
</template>
