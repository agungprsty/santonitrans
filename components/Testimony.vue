<template>
  <section id="testimoni" class="py-16 md:py-24 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4">
      <h2 class="text-2xl md:text-3xl font-bold mb-10 text-center">
        Apa Kata Pelanggan
      </h2>

      <div class="relative">
        <!-- Left -->
        <button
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
            v-for="(t, i) in testimoni"
            :key="i"
            class="min-w-[280px] max-w-xs rounded-2xl bg-white shadow-md ring-1 ring-slate-200 p-6 flex-shrink-0 hover:shadow-lg transition"
          >
            <!-- Rating -->
            <div class="flex text-yellow-400 mb-3">
              <i v-for="star in 5" :key="star" class="fas fa-star text-sm"></i>
            </div>

            <!-- Quote -->
            <blockquote class="text-slate-700 italic leading-relaxed">
              “{{ t.quote }}”
            </blockquote>

            <!-- Author -->
            <figcaption class="mt-6 flex items-center gap-3">
              <img
                :src="t.avatar"
                alt="avatar"
                class="w-10 h-10 rounded-full object-cover"
              />
              <div>
                <p class="text-sm font-semibold text-slate-800">{{ t.author }}</p>
                <p class="text-xs text-slate-500">{{ t.location }}</p>
              </div>
            </figcaption>
          </figure>
        </div>

        <!-- Right -->
        <button
          @click="scrollRight"
          class="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-3 rounded-full shadow hover:bg-slate-100 transition"
        >
          ›
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from "vue"
const scroll = ref(null)

const testimoni = [
  {
    quote: "Mobil bersih, supir ramah, perjalanan lancar. Recommended!",
    author: "Rina",
    location: "Malang",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    quote: "Tepat waktu jemput di bandara, harga jelas dari awal.",
    author: "Dimas",
    location: "Surabaya",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
  },
  {
    quote: "Roadtrip keluarga nyaman pakai Hiace, mantap!",
    author: "Sari",
    location: "Sidoarjo",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    quote: "Pelayanan ramah, harga sesuai. Akan pesan lagi!",
    author: "Andi",
    location: "Blitar",
    avatar: "https://randomuser.me/api/portraits/men/28.jpg",
  },
  {
    quote: "Sopir sangat profesional, perjalanan jadi tenang.",
    author: "Maya",
    location: "Kediri",
    avatar: "https://randomuser.me/api/portraits/women/30.jpg",
  },
]

const scrollLeft = () => {
  scroll.value.scrollBy({ left: -320, behavior: "smooth" })
}
const scrollRight = () => {
  scroll.value.scrollBy({ left: 320, behavior: "smooth" })
}
</script>

<style scoped>
.no-scrollbar::-webkit-scrollbar {
  display: none;
}
.no-scrollbar {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
