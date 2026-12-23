<script setup>
import PageHeading from '../components/PageHeading.vue'
import ProductCard from '../components/ProductCard.vue'
import { products } from '../data/products'
const featured = products.filter(p => p.featured)
</script>
<template><section class="section-wrap"><PageHeading eyebrow="EDITOR'S SELECTION" title="Featured Products" description="" /><div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><ProductCard v-for="p in featured" :key="p.id" :product="p" /></div></section></template>