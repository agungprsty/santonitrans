<template>
  <div>
    <!-- Topbar -->
    <Topbar />

    <!-- Navbar -->
    <Navbar />

    <!-- Main Content -->
    <main>
      <slot />
      <BackToTop />
    </main>

    <!-- Footer -->
    <Footer />
  </div>
</template>

<script setup>
import Topbar from '~/components/Topbar.vue'
import Navbar from '~/components/Navbar.vue'
import BackToTop from '~/components/BackToTop.vue'
import Footer from '~/components/Footer.vue'
</script>
