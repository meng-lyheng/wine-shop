<script setup>
import { RouterLink } from 'vue-router'
import PageHeading from '../components/PageHeading.vue'
import { categories, products } from '../data/products'
</script>
<template>
  <section class="section-wrap">
    <PageHeading title="Wine Categories" description="" />
    <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      <RouterLink v-for="category in categories" :key="category.name" :to="{ name:'products', query:{ category:category.slug } }" class="category-tile">
        <img :src="category.image" :alt="category.name" />
        <div><h2>{{ category.name }}</h2><span>{{ products.filter(p => p.category === category.name).length }} sample items · Browse →</span></div>
      </RouterLink>
    </div>
  </section>
</template>