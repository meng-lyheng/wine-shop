<script setup>
import PageHeading from '../components/PageHeading.vue'
import ProductCard from '../components/ProductCard.vue'
import { products } from '../data/products'
const arrivals = products.filter(p => p.isNew)
</script>
<template><section class="section-wrap"><PageHeading eyebrow="JUST ADDED" title="New Arrivals" description="" /><div class="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><ProductCard v-for="p in arrivals" :key="p.id" :product="p" /></div></section></template>