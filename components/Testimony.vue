<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useTestimoniStore } from '~/stores/useTestimoniStore'

const scroll = ref<HTMLElement | null>(null)
const testimoniStore = useTestimoniStore()
const loading = ref(true)

const scrollLeft = () => {
  scroll.value?.scrollBy({ left: -320, behavior: 'smooth' })
}
const scrollRight = () => {
  scroll.value?.scrollBy({ left: 320, behavior: 'smooth' })
}

onMounted(async () => {
  await testimoniStore.fetchAll()
  loading.value = false
})
</script>

<template>
  <section id="testimoni" class="py-16 md:py-24 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4">
      <h2 class="text-2xl md:text-3xl font-bold mb-10 text-center">
        Apa Kata Pelanggan
      </h2>

      <div class="relative">
        <!-- Left -->
        <button
          v-if="testimoniStore.items.length > 0"
          @click="scrollLeft"
          class="absolute left-0 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow hover:bg-slate-100 transition"
        >
          ‹
        </button>

        <!-- Testimonials -->
        <div
          ref="scroll"
          class="flex gap-6 overflow-x-auto pb-4 scroll-smooth no-scrollbar"
        >
          <figure
            v-for="t in testimoniStore.items"
            :key="t.id"
            class="min-w-[280px] max-w-xs rounded-2xl bg-white shadow-md ring-1 ring-slate-200 p-6 flex-shrink-0 hover:shadow-lg transition"
          >
            <!-- Rating -->
            <div class="flex text-yellow-400 mb-3">
              <i
                v-for="star in 5"
                :key="star"
                class="fas fa-star text-sm"
                :class="{ 'opacity-30': star > t.rate }"
              ></i>
            </div>

            <!-- Quote -->
            <blockquote class="text-slate-700 italic leading-relaxed">
              “{{ t.description }}”
            </blockquote>

            <!-- Author -->
            <figcaption class="mt-6 flex items-center gap-3">
              <img
                :src="`https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=random&color=fff&size=64`"
                alt="avatar"
                class="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p class="text-sm font-semibold text-slate-800">{{ t.name }}</p>
                <p class="text-xs text-slate-500">{{ t.city }}</p>
              </div>
            </figcaption>
          </figure>
        </div>

        <!-- Right -->
        <button
          v-if="testimoniStore.items.length > 0"
          @click="scrollRight"
          class="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow hover:bg-slate-100 transition"
        >
          ›
        </button>
      </div>

      <!-- Empty State -->
      <p v-if="!loading && testimoniStore.items.length === 0" class="text-center text-slate-500 mt-8">
        Belum ada testimoni.
      </p>
      <p v-if="loading" class="text-center text-slate-500 mt-8">Memuat testimoni...</p>
    </div>
  </section>
</template>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
