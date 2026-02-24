<script setup lang="ts">
import { RouterView } from 'vue-router'
import Header from '@/components/layout/Header.vue'
import Footer from '@/components/layout/Footer.vue'
</script>

<template>
  <div class="font-['Inter'] min-h-screen bg-black text-white flex flex-col">
    <Header />
    <RouterView />
    <Footer />
  </div>
</template>

<style>
/* Remove scoped styles if any, manage them globally */
</style>
