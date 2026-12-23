<script setup>
import { RouterLink, useRouter } from 'vue-router';
import { Star, ArrowUpRight, ShoppingBag } from 'lucide-vue-next';
defineProps({ product: { type: Object, required: true } });
const router = useRouter();
function openDemoFlow(product) {
  router.push({ name: 'demo-checkout', params: { id: product.id } });
}
</script>
<template>
  <article class="product-card group">
    <RouterLink :to="`/products/${product.id}`" class="block">
      <div class="relative overflow-hidden bg-[#eee5df]">
        <img
          :src="product.image"
          :alt="product.name"
          class="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span
          v-if="product.isNew"
          class="absolute left-3 top-3 rounded-full bg-[#8d1f35] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white"
          >New</span
        >
        <span
          v-else-if="product.featured"
          class="absolute left-3 top-3 rounded-full bg-[#d7b36d] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#35151e]"
          >Featured</span
        >
      </div>
      <div class="px-4 pt-4">
        <p
          class="text-[11px] font-semibold uppercase tracking-widest text-[#9b6a4c]"
        >
          {{ product.category }}
        </p>
        <div class="mt-1 flex items-center justify-between gap-2">
          <h3 class="font-serif text-lg font-bold">{{ product.name }}</h3>
          <ArrowUpRight :size="18" class="shrink-0 text-[#8d1f35]" />
        </div>
        <div class="mt-3 flex items-center justify-between">
          <span class="font-semibold text-[#8d1f35]"
            >${{ product.price.toFixed(2) }}</span
          ><span class="flex items-center gap-1 text-xs text-[#8c7778]"
            ><Star :size="13" class="fill-[#d7b36d] text-[#d7b36d]" />
            {{ product.rating }}</span
          >
        </div>
      </div>
    </RouterLink>
    <div class="px-4 pb-4 pt-3">
      <button
        @click="openDemoFlow(product)"
        class="flex w-full items-center justify-center gap-2 rounded-lg bg-[#64192a] px-3 py-2.5 text-xs font-bold text-white transition hover:bg-[#84253a]"
      >
        <ShoppingBag :size="15" /> Try Checkout Demo
      </button>
    
    </div>
  </article>
</template>
