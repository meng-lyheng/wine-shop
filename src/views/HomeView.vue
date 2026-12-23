<script setup>
import { RouterLink } from 'vue-router';
import {
  ArrowRight,
  Truck,
  ShieldCheck,
  Headphones,
  Gift,
} from 'lucide-vue-next';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard.vue';
const featured = products.filter((p) => p.featured).slice(0, 4);
</script>
<template>
  <section class="hero-shell">
    <div
      class="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 lg:grid-cols-[1fr_1fr] lg:px-8 lg:py-28"
    >
      <div class="relative z-10">
        <p
          class="mb-4 text-xs font-bold uppercase tracking-[.3em] text-[#e8c27a]"
        >
          The WineShop Experience
        </p>
        <h1
          class="max-w-xl font-serif text-5xl font-bold leading-[1.08] text-white sm:text-6xl"
        >
          A world of wine.<br /><span class="text-[#e8c27a]"
            >A story in every bottle.</span
          >
        </h1>
        <p class="mt-6 max-w-lg leading-7 text-white/75">
          Explore this fictional product catalogue and discover how a modern
          online shop can be organised.
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <RouterLink to="/products" class="gold-button"
            >Explore catalogue <ArrowRight :size="17"
          /></RouterLink>
          <RouterLink to="/about" class="outline-button">Our story</RouterLink>
        </div>
      </div>
      <div class="hero-photo"></div>
    </div>
  </section>

  <section
    class="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-7 md:grid-cols-4 lg:px-8"
  >
    <div
      v-for="item in [
        { icon: Truck, title: 'Catalogue browsing', sub: 'Easy navigation' },
        { icon: ShieldCheck, title: 'Demo interface', sub: 'No transactions' },
        { icon: Headphones, title: 'Contact page', sub: 'Clear information' },
        { icon: Gift, title: 'Curated sections', sub: 'Featured collections' },
      ]"
      :key="item.title"
      class="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm"
    >
      <component :is="item.icon" class="shrink-0 text-[#8d1f35]" :size="24" />
      <div>
        <p class="text-sm font-bold">{{ item.title }}</p>
        <p class="text-xs text-[#8c7778]">{{ item.sub }}</p>
      </div>
    </div>
  </section>

  <section class="section-wrap">
    <div class="mb-7 flex items-end justify-between gap-4">
      <div>
        <p class="eyebrow">HAND-PICKED COLLECTION</p>
        <h2 class="section-title">Featured products</h2>
      </div>
      <RouterLink
        to="/featured"
        class="text-sm font-semibold text-[#8d1f35] hover:underline"
        >View all →</RouterLink
      >
    </div>
    <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <ProductCard
        v-for="product in featured"
        :key="product.id"
        :product="product"
      />
    </div>
  </section>

  <section class="bg-[#f0e7e1] py-16">
    <div class="section-wrap">
      <div class="mb-8 text-center">
        <p class="eyebrow">BROWSE BY TYPE</p>
        <h2 class="section-title">Explore categories</h2>
      </div>
      <div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <RouterLink
          v-for="category in categories"
          :key="category.name"
          :to="{ name: 'products', query: { category: category.slug } }"
          class="category-tile"
        >
          <img :src="category.image" :alt="category.name" />
          <div>
            <h3>{{ category.name }}</h3>
            <span>Explore category →</span>
          </div>
        </RouterLink>
      </div>
    </div>
  </section>
</template>
