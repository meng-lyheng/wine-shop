<script setup>
import { RouterLink } from 'vue-router'
import { Home } from 'lucide-vue-next'
</script>
<template>
  <section class="flex min-h-[65vh] flex-col items-center justify-center px-4 text-center">
    <p class="font-serif text-[112px] font-bold leading-none text-[#8d1f35] sm:text-[160px]">404</p>
    <h1 class="mt-3 font-serif text-3xl font-bold">Page Not Found</h1>
    <p class="mt-3 text-[#8c7778]">Sorry, the page you are looking for does not exist.</p>
    <RouterLink to="/" class="maroon-button mt-7"><Home :size="17" /> Back to Home</RouterLink>
  </section>
</template>