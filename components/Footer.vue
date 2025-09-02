<template>
  <footer class="border-t border-slate-200">
    <div class="max-w-7xl mx-auto container-px py-10">
      <div class="grid md:grid-cols-3 gap-4">
        <div>
          <div class="flex items-center gap-2">
            <span class="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-emerald-500 text-white font-bold">T</span>
            <span class="font-semibold text-lg">Santoni Trans</span>
          </div>
          <p class="mt-3 text-sm text-slate-600">Jasa transportasi andalan keluarga dan perusahaan Anda.</p>
        </div>
        <div>
          <h4 class="font-semibold">Layanan</h4>
          <ul class="mt-3 text-sm text-slate-600 space-y-2">
            <li><a href="#layanan">Sewa Harian</a></li>
            <li><a href="#layanan">Carter Drop</a></li>
            <li><a href="#layanan">Bandara</a></li>
            <li><a href="#layanan">Travel</a></li>
          </ul>
        </div>
        <div>
          <h4 class="font-semibold">Informasi</h4>
          <ul class="mt-3 text-sm text-slate-600 space-y-2">
            <li><a href="#harga">Harga</a></li>
            <li><a href="#kontak">Kontak</a></li>
            <li><a href="#">Kebijakan Privasi</a></li>
          </ul>
        </div>
      </div>
      <div class="mt-8 pt-6 border-t text-sm text-slate-500 flex flex-col md:flex-row items-center justify-between gap-2 text-center md:text-left">
        <p>© <span id="year">{{ year }}</span> Santoni Trans. All rights reserved.</p>
        <p>Dibuat dengan ❤ oleh 
          <a href="https://agungprsty.github.io/" class="text-emerald-500">farghani.dev</a>
        </p>
      </div>
    </div>
  </footer>
</template>

<script setup>
const year = new Date().getFullYear()
</script>
