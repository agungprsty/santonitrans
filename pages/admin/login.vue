<template>
  <div>
    <div class="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div class="w-full max-w-sm bg-white rounded-xl shadow p-6">
        <!-- Branding -->
        <div class="flex items-center gap-2 justify-center mb-6">
          <span class="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-emerald-500 text-white font-bold">T</span>
          <span class="font-semibold text-lg">Santoni Trans</span>
        </div>
  
        <h1 class="text-center text-xl font-bold mb-4">Admin Login</h1>
  
        <!-- Form -->
        <form @submit.prevent="handleLogin" class="space-y-3">
          <input v-model="email" type="email" placeholder="Email" required
                class="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          <input v-model="password" type="password" placeholder="Password" required
                class="w-full rounded-lg border border-slate-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500" />
          <button type="submit"
                  class="w-full bg-emerald-500 text-white py-2 rounded-lg font-medium hover:bg-emerald-600 transition">
            Login
          </button>
        </form>
  
        <!-- Error -->
        <p v-if="error" class="mt-3 text-red-500 text-sm text-center">{{ error }}</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'

definePageMeta({ layout: false })

const email = ref('')
const password = ref('')
const error = ref('')

const auth = getAuth()

const handleLogin = async () => {
  error.value = ''
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    await navigateTo('/admin')
  } catch (err: any) {
    error.value = 'Login gagal. Periksa email & password.'
  }
}
</script>
