<script setup>
import { RouterView } from 'vue-router';
import Navbar from '@/components/Navbar.vue';
</script>

<template>
  <div id="app-container">
    <!-- Navbar global -->
    <Navbar />
    <main class="main-content">
      <!-- Konten dari route aktif -->
      <RouterView />
    </main>
  </div>
</template>

<style>
#app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
}
</style>
