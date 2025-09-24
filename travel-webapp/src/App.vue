<script setup>
import SiteNavbar from './components/SiteNavbar.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <div class="app-container">
    <SiteNavbar />
    <main class="page">
      <router-view />
    </main>
    <SiteFooter />
  </div>













</template>

<style scoped>
.app-container {
  display: flex;
  min-height: 100vh;
  flex-direction: column;
  background: #ffffff;
}

.page {
  flex: 1 1 auto;
  padding-top: 0;
}
</style>
