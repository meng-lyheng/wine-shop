<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import PageHeading from '../components/PageHeading.vue'
import ProductCard from '../components/ProductCard.vue'
import { products, categories } from '../data/products'
const route = useRoute()
const router = useRouter()
const selected = computed(() => route.query.category || 'All')
const visibleProducts = computed(() => selected.value === 'All' ? products : products.filter(p => p.category === selected.value))
function changeCategory(event) {
  const value = event.target.value
  router.push({ name: 'products', query: value === 'All' ? {} : { category: value } })
}
</script>
<template>
  <section class="section-wrap">
    <div class="flex flex-wrap items-end justify-between gap-4">
      <PageHeading title="Our Products" description="" />
      <label class="mb-8 flex items-center gap-2 text-sm font-medium">Category
        <select :value="selected" @change="changeCategory" class="rounded-lg border border-[#e5d8d1] bg-white px-3 py-2 outline-none focus:border-[#8d1f35]">
          <option>All</option><option v-for="c in categories" :key="c.name">{{ c.name }}</option>
        </select>
      </label>
    </div>
    <div v-if="visibleProducts.length" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><ProductCard v-for="product in visibleProducts" :key="product.id" :product="product" /></div>
    <div v-else class="empty-state">No sample products found in this category.</div>
  </section>
</template>