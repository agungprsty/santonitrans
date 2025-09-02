<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { useStorage } from '~/composables/useStorage'

const gallery = ref<HTMLElement | null>(null)
const images = ref<string[]>([])
const isLoading = ref(false)
const viewerUrl = ref<string | null>(null)
const showControls = ref(false)

const { listFiles } = useStorage()

const fetchImages = async () => {
  isLoading.value = true
  try {
    images.value = await listFiles('galeri')
  } catch (err) {
    console.error('Gagal memuat galeri:', err)
  } finally {
    await nextTick()
    checkOverflow()
    isLoading.value = false
  }
}

const checkOverflow = () => {
  const el = gallery.value
  showControls.value = !!el && el.scrollWidth > el.clientWidth + 8
}

const scrollByAmount = (amount = 300) => {
  gallery.value?.scrollBy({ left: amount, behavior: 'smooth' })
}
const scrollLeft = () => scrollByAmount(-320)
const scrollRight = () => scrollByAmount(320)

const openViewer = (url: string) => {
  viewerUrl.value = url
  document.body.style.overflow = 'hidden'
}
const closeViewer = () => {
  viewerUrl.value = null
  document.body.style.overflow = ''
}

onMounted(() => {
  fetchImages()
  window.addEventListener('resize', checkOverflow)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', checkOverflow)
  document.body.style.overflow = ''
})
</script>

<template>
  <section id="galeri" class="py-16 md:py-24 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4">
      <h2 class="text-2xl md:text-3xl font-bold mb-6 text-center">Galeri Mobil</h2>

      <div class="relative">
        <!-- Left control -->
        <button
          v-if="showControls"
          @click="scrollLeft"
          aria-label="Scroll left"
          class="absolute left-2 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-2 rounded-full shadow"
        >
          <i class="fas fa-chevron-left"></i>
        </button>

        <!-- Gallery track -->
        <div
          ref="gallery"
          class="flex gap-4 overflow-x-auto pb-4 scroll-smooth no-scrollbar focus:outline-none"
          tabindex="0"
          @keydown.left.prevent="scrollLeft"
          @keydown.right.prevent="scrollRight"
        >
          <div
            v-for="(url, i) in images"
            :key="`img-${i}`"
            class="group relative flex-shrink-0 w-[260px] md:w-[320px]"
          >
            <img
              :src="url"
              :alt="`Gallery ${i+1}`"
              class="h-56 w-full object-cover rounded-xl shadow-sm"
              @click="openViewer(url)"
              loading="lazy"
            />

            <!-- Hover overlay with view icon -->
            <button
              @click.stop="openViewer(url)"
              class="absolute inset-0 flex items-center justify-center rounded-xl bg-black/0 group-hover:bg-black/30 opacity-0 group-hover:opacity-100 transition"
              aria-label="Lihat gambar"
            >
              <i class="fas fa-search-plus text-white text-2xl"></i>
            </button>
          </div>

          <!-- Empty state -->
          <div v-if="!isLoading && images.length === 0" class="py-8 text-slate-500">
            Belum ada gambar galeri.
          </div>
        </div>

        <!-- Right control -->
        <button
          v-if="showControls"
          @click="scrollRight"
          aria-label="Scroll right"
          class="absolute right-2 top-1/2 -translate-y-1/2 z-20 bg-white/90 hover:bg-white p-2 rounded-full shadow"
        >
          <i class="fas fa-chevron-right"></i>
        </button>
      </div>

      <!-- Viewer modal -->
      <div
        v-if="viewerUrl"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
        @click.self="closeViewer"
      >
        <img :src="viewerUrl" class="max-h-[90vh] max-w-full rounded-lg shadow-lg" />
        <button
          @click="closeViewer"
          class="absolute top-6 right-6 text-white text-3xl leading-none"
          aria-label="Tutup"
        >
          &times;
        </button>
      </div>

      <!-- Loading -->
      <div v-if="isLoading" class="mt-4 text-sm text-slate-500 text-center">Memuat galeri...</div>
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
