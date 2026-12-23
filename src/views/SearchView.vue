<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { Search } from 'lucide-vue-next'
import PageHeading from '../components/PageHeading.vue'
import ProductCard from '../components/ProductCard.vue'
import { products } from '../data/products'
const route = useRoute()
const router = useRouter()
const keyword = ref(String(route.query.q || ''))
watch(() => route.query.q, value => { keyword.value = String(value || '') })
const results = computed(() => {
  const q = keyword.value.trim().toLowerCase()
  return q ? products.filter(p => `${p.name} ${p.category} ${p.origin}`.toLowerCase().includes(q)) : []
})
function search() { router.push({ name: 'search', query: keyword.value.trim() ? { q: keyword.value.trim() } : {} }) }
</script>
<template>
  <section class="section-wrap">
    <PageHeading title="Search Catalogue" description="Search sample records by product name, category or origin." />
    <form @submit.prevent="search" class="mb-8 flex max-w-2xl overflow-hidden rounded-xl border border-[#e5d8d1] bg-white shadow-sm">
      <Search class="ml-4 self-center text-[#8c7778]" :size="20" />
      <input v-model="keyword" placeholder="Search by name..." class="min-w-0 flex-1 px-4 py-4 outline-none" />
      <button class="bg-[#4b101d] px-6 font-semibold text-white hover:bg-[#741d30]">Search</button>
    </form>
    <p class="mb-5 text-sm text-[#8c7778]">{{ keyword ? `${results.length} result(s) for "${keyword}"` : 'Enter a keyword to search the catalogue.' }}</p>
    <div v-if="results.length" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><ProductCard v-for="p in results" :key="p.id" :product="p" /></div>
    <div v-else-if="keyword" class="empty-state">No matching sample records. Try another keyword.</div>
  </section>
</template>