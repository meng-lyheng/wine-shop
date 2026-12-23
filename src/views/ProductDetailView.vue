<script setup>
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { ArrowLeft, Star, ShoppingBag } from 'lucide-vue-next'
import { products } from '../data/products'
const route = useRoute()
const router = useRouter()
const product = computed(() => products.find(p => p.id === Number(route.params.id)))
function startDemoCheckout() {
  if (product.value) router.push({ name: 'demo-checkout', params: { id: product.value.id } })
}
function nextProduct() {
  const next = products.find(p => p.id === Number(route.params.id) + 1) || products[0]
  router.push({ name: 'product-detail', params: { id: next.id } })
}
</script>
<template>
  <section class="section-wrap">
    <RouterLink to="/products" class="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-[#8d1f35]"><ArrowLeft :size="17" /> Back to products</RouterLink>
    <div v-if="product" class="grid gap-10 rounded-3xl bg-white p-5 shadow-sm md:grid-cols-2 md:p-8">
      <img :src="product.image" :alt="product.name" class="h-[420px] w-full rounded-2xl object-cover" />
      <div class="py-3">
        <p class="eyebrow">{{ product.category }}</p>
        <h1 class="mt-2 font-serif text-4xl font-bold">{{ product.name }}</h1>
        <div class="mt-4 flex items-center gap-2 text-sm"><Star class="fill-[#d7b36d] text-[#d7b36d]" :size="18" /> {{ product.rating }} <span class="text-[#8c7778]">(sample rating)</span></div>
        <p class="mt-5 text-3xl font-bold text-[#8d1f35]">${{ product.price.toFixed(2) }}</p>
        <p class="mt-5 leading-8 text-[#75666a]">{{ product.description }}</p>
        <div class="my-7 grid grid-cols-2 gap-4 rounded-xl bg-[#faf7f4] p-4 text-sm">
          <div><span class="block text-xs text-[#8c7778]">Sample year</span><b>{{ product.year }}</b></div>
          <div><span class="block text-xs text-[#8c7778]">Sample origin</span><b>{{ product.origin }}</b></div>
        </div>
        <p class="rounded-xl border border-[#ead9c9] bg-[#fffaf2] p-4 text-sm leading-6 text-[#765b45]">Academic demonstration only: this detail page displays fictional sample data and does not support ordering or payment.</p>
        <div class="mt-6 flex flex-wrap gap-3"><button @click="startDemoCheckout" class="maroon-button"><ShoppingBag :size="17"/> Try Checkout Demo</button><button @click="nextProduct" class="outline-dark-button">View next sample →</button></div><p class="mt-3 text-xs text-[#9a8987]">Checkout is a classroom UI simulation only. No real order or payment is processed.</p>
      </div>
    </div>
    <div v-else class="empty-state"><h2 class="font-serif text-2xl font-bold">Product not found</h2><p class="mt-2">There is no sample product with ID {{ route.params.id }}.</p><RouterLink to="/products" class="mt-4 inline-block font-bold text-[#8d1f35]">Browse products →</RouterLink></div>
  </section>
</template>