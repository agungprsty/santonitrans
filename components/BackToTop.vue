<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const show = ref(false)

const toggleVisibility = () => {
  show.value = window.scrollY > window.innerHeight * 1.5
}

onMounted(() => {
  window.addEventListener('scroll', toggleVisibility)
})
onUnmounted(() => {
  window.removeEventListener('scroll', toggleVisibility)
})

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <button
    v-show="show"
    @click="scrollToTop"
    class="fixed bottom-6 right-6 md:bottom-8 md:right-8 
          w-12 h-12 flex items-center justify-center rounded-full 
          shadow-lg bg-emerald-600 text-white hover:bg-emerald-700 
          transition duration-300"
  >
    <i class="fas fa-arrow-up text-lg"></i>
  </button>
</template>
