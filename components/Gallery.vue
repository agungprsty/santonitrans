<template>
  <section id="galeri" class="py-16 md:py-24 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4">
      <h2 class="text-2xl md:text-3xl font-bold mb-6 text-center">Galeri Mobil</h2>
      <div class="relative">
        <!-- Left -->
        <button @click="scrollLeft" class="absolute left-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow">
          ‹
        </button>
        <!-- Gallery -->
        <div ref="gallery" class="flex gap-4 overflow-x-auto pb-4 scroll-smooth no-scrollbar">
          <img v-for="(img, i) in images" :key="i" :src="img" class="h-56 rounded-xl object-cover flex-shrink-0">
        </div>
        <!-- Right -->
        <button @click="scrollRight" class="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-2 rounded-full shadow">
          ›
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
const gallery = ref(null)

const images = [
  "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1493238792000-8113da705763?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1542362567-b07e54358753?q=80&w=1200&auto=format&fit=crop",
]

const scrollLeft = () => {
  gallery.value.scrollBy({ left: -300, behavior: "smooth" })
}
const scrollRight = () => {
  gallery.value.scrollBy({ left: 300, behavior: "smooth" })
}
</script>

<style>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
