<script setup>
definePageMeta({ layout: 'admin' })
</script>

<template>
  <div>
    <h2 class="text-2xl font-bold mb-6">Dashboard</h2>
    <div class="grid md:grid-cols-3 gap-4">
      <NuxtLink to="/admin/armada" class="block rounded-xl border bg-white p-5 hover:shadow">
        <h3 class="font-semibold mb-2">Armada</h3>
        <p class="text-sm text-slate-500">Kelola unit & harga</p>
      </NuxtLink>
      <NuxtLink to="/admin/testimoni" class="block rounded-xl border bg-white p-5 hover:shadow">
        <h3 class="font-semibold mb-2">Testimoni</h3>
        <p class="text-sm text-slate-500">Kelola testimoni pelanggan</p>
      </NuxtLink>
      <NuxtLink to="/admin/galeri" class="block rounded-xl border bg-white p-5 hover:shadow">
        <h3 class="font-semibold mb-2">Galeri</h3>
        <p class="text-sm text-slate-500">Kelola foto armada</p>
      </NuxtLink>
      <NuxtLink to="/admin/kontak" class="block rounded-xl border bg-white p-5 hover:shadow">
        <h3 class="font-semibold mb-2">Kontak</h3>
        <p class="text-sm text-slate-500">Kelola kontak website</p>
      </NuxtLink>
      <NuxtLink to="/admin/settings" class="block rounded-xl border bg-white p-5 hover:shadow">
        <h3 class="font-semibold mb-2">Setting</h3>
        <p class="text-sm text-slate-500">Kelola website anda</p>
      </NuxtLink>
    </div>
  </div>
</template>
