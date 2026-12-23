<script setup>
import PageHeading from '../components/PageHeading.vue'
</script>
<template>
  <section class="section-wrap">
    <div class="grid items-center gap-10 lg:grid-cols-2">
      <div><PageHeading eyebrow="WHO WE ARE" title="About Our WineShop" description="A clean and elegant demonstration website built to practise Vue Router navigation and reusable Vue components." />
        <h2 class="mb-3 font-serif text-2xl font-bold">Our Story</h2>
        <p class="leading-8 text-[#75666a]">WineShop is a fictional brand for an academic web development project. The interface demonstrates how a product catalogue, category navigation, search page and profile page can work together in a single-page application.</p>
        <p class="mt-4 leading-8 text-[#75666a]">The project focuses on component structure, route organisation, responsive layouts and readable user experiences.</p>
      </div>
      <img class="h-[420px] w-full rounded-2xl object-cover shadow-xl" src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1200&q=85" alt="Decorative vineyard and bottle display" />
    </div>
  </section>
</template>