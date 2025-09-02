
<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { getAuth, signOut } from 'firebase/auth'
import AdmFooter from '~/components/AdmFooter.vue'
import { useSettingStore } from '~/stores/useSettingStore'

const auth = getAuth()
const isOpen = ref(false)
const route = useRoute()
const settingStore = useSettingStore()

onMounted(() => {
  if (!settingStore.website.title) {
    settingStore.fetchAll()
  }
})

const closeMenu = () => { isOpen.value = false }

watch(
  () => route.fullPath,
  () => {
    isOpen.value = false
  }
)

const logout = async () => {
  await signOut(auth)
  closeMenu()
  await navigateTo('/admin/login')
}
</script>

<template>
  <div class="flex flex-col min-h-screen bg-slate-50">
    <!-- Header -->
    <header class="bg-white border-b sticky top-0 z-50">
      <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-2" @click="closeMenu">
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

          <!-- Title -->
          <span class="font-semibold text-lg">
            {{ settingStore.website.title || 'Santoni Trans' }}
          </span>
        </NuxtLink>

        <!-- Desktop Menu -->
        <nav class="hidden md:flex items-center gap-3">
          <NuxtLink to="/admin" class="px-3 py-1 rounded hover:bg-slate-100">Dashboard</NuxtLink>
          <NuxtLink to="/admin/armada" class="px-3 py-1 rounded hover:bg-slate-100">Armada</NuxtLink>
          <NuxtLink to="/admin/galeri" class="px-3 py-1 rounded hover:bg-slate-100">Galeri</NuxtLink>
          <NuxtLink to="/admin/testimoni" class="px-3 py-1 rounded hover:bg-slate-100">Testimoni</NuxtLink>
          <NuxtLink to="/admin/kontak" class="px-3 py-1 rounded hover:bg-slate-100">Kontak</NuxtLink>
          <NuxtLink to="/admin/settings" class="px-3 py-1 rounded hover:bg-slate-100">Settings</NuxtLink>
          <button @click="logout" class="px-3 py-1 rounded bg-rose-500 hover:bg-rose-600 text-white">Logout</button>
        </nav>

        <!-- Mobile Hamburger -->
        <button
          @click="isOpen = !isOpen"
          class="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200"
        >
          <span class="sr-only">Menu</span>
          <svg v-if="!isOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
          <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <div v-if="isOpen" class="md:hidden border-t bg-white px-4 py-3 space-y-2">
        <NuxtLink to="/admin" class="block px-3 py-2 rounded hover:bg-slate-100" @click="closeMenu">Dashboard</NuxtLink>
        <NuxtLink to="/admin/armada" class="block px-3 py-2 rounded hover:bg-slate-100" @click="closeMenu">Armada</NuxtLink>
        <NuxtLink to="/admin/galeri" class="block px-3 py-2 rounded hover:bg-slate-100" @click="closeMenu">Galeri</NuxtLink>
        <NuxtLink to="/admin/testimoni" class="block px-3 py-2 rounded hover:bg-slate-100" @click="closeMenu">Testimoni</NuxtLink>
        <NuxtLink to="/admin/kontak" class="block px-3 py-2 rounded hover:bg-slate-100" @click="closeMenu">Kontak</NuxtLink>
        <NuxtLink to="/admin/settings" class="block px-3 py-2 rounded hover:bg-slate-100" @click="closeMenu">Settings</NuxtLink>
        <button @click="logout" class="block w-full text-left px-3 py-2 rounded bg-rose-500 hover:bg-rose-600 text-white">Logout</button>
      </div>
    </header>

    <!-- Main Content -->
    <main class="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
      <slot />
    </main>

    <!-- Footer -->
    <AdmFooter />
  </div>
</template>
